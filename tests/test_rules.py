import json
from collections import Counter
from pathlib import Path
import sys
import tempfile
import unittest
from urllib.parse import urlsplit

from scripts import render_checks, static_evidence

ROOT = render_checks.ROOT
sys.path.insert(0, str(ROOT/'skills/pawlice-officer/scripts'))
from review import RULES, evaluate, review, unique_keys, PENDING


def verdict(key, **values):
    return evaluate(RULES[key], static_evidence.sample("test record", **values))[0]


class Rules(unittest.TestCase):
    def test_catalog(self):
        self.assertEqual(Counter(c['topic'] for c in RULES.values()),
                         dict(security=20, privacy=15, legal=15, seo=20, performance=15))
        for key in ['title','summary','guide','criteria']:
            self.assertEqual(len({c[key] for c in RULES.values()}),85)
        for rule in RULES.values():
            url = urlsplit(rule['source'])
            self.assertEqual(url.scheme,'https')
            self.assertIn(url.hostname, """developers.google.com support.google.com web.dev
                developer.mozilla.org www.sitemaps.org cheatsheetseries.owasp.org owasp.org www.rfc-editor.org
                eur-lex.europa.eu europa.eu ai-act-service-desk.ec.europa.eu www.ftc.gov
                www.pcisecuritystandards.org www.copyright.gov cy.ico.org.uk oag.ca.gov""".split())
        for file,text in render_checks.outputs().items():
            self.assertEqual(file.read_text(),text,file)

    def test_each_observation(self):
        seen = set()
        for line in (ROOT/'tests/observations.txt').read_text().splitlines():
            if not line or line.startswith('#'):
                continue
            key, failure, *pairs = line.split()
            self.assertNotIn(key,seen)
            seen.add(key)
            good, bad = {}, {}
            for pair in pairs:
                field, a, b = pair.split(':')
                good[field],bad[field] = json.loads(a),json.loads(b)
            with self.subTest(check=key):
                self.assertEqual(verdict(key,**good),'PASS')
                for field in bad:
                    self.assertEqual(verdict(key,**{**good,field:bad[field]}),failure,field)
                    self.assertEqual(verdict(key,**{**good,field:None}),PENDING)
                    self.assertEqual(verdict(key,**{**good,field:'unknown'}),PENDING)
                self.assertEqual(evaluate(RULES[key],dict(applies=False,evidence='Feature absent'))[0],'N/A')
                self.assertEqual(evaluate(RULES[key],dict(applies=False))[0],PENDING)
                self.assertEqual(evaluate(RULES[key],dict(applies=True,observed=good))[0],PENDING)
                self.assertEqual(evaluate(RULES[key],dict(applies=None,evidence='uncertain',observed=good))[0],PENDING)
        self.assertEqual(seen,set(RULES))

    def test_edge_cases(self):
        self.assertEqual(review({})['counts'],{PENDING:85})
        self.assertEqual(verdict('SEO-13',http_status=404),'PASS')
        self.assertEqual(verdict('SEO-14',http_status=301,intended_destination=True),'PASS')
        self.assertEqual(verdict('GAP-09',cls=.3),'WARN')
        self.assertEqual(verdict('GAP-10',meta_noindex=True),'FAIL')
        self.assertEqual(verdict('GAP-10',meta_noindex=False),PENDING)
        for invalid in [-1, True, 1.5, float('inf'), float('nan')]:
            self.assertEqual(verdict('SEO-07',title_characters=invalid),PENDING)
        with self.assertRaises(ValueError):
            review({'BAD-99':{}})
        with self.assertRaises(ValueError):
            json.loads('{"CHK-01":{}, "CHK-01":{}}',object_pairs_hook=unique_keys)

    def test_local_files(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            self.assertFalse(static_evidence.collect(root))
            for title,loc,robots,expected in [('  ','/abc','NOINDEX,follow','FAIL'),
                                              ('Shop','https://example.org/shop','index','PASS')]:
                (root/'index.html').write_text(f'<title>{title}</title><meta name="Googlebot" content="{robots}">')
                (root/'sitemap.xml').write_text(f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{loc}</loc></url></urlset>')
                rows = {r['id']:r['status'] for r in review(static_evidence.collect(root))['checks']}
                self.assertEqual(rows['SEO-07'],expected)
                self.assertEqual(rows['SEO-05'],expected)
                self.assertEqual(rows['SEO-06'],'PASS')
                self.assertEqual(rows['GAP-10'],'FAIL' if expected=='FAIL' else PENDING)

    def test_published_report(self):
        samples = json.loads((ROOT/'tests/site-sample.json').read_text(), object_pairs_hook=unique_keys)
        self.assertEqual(set(samples),set(RULES))
        for key, observation in static_evidence.collect(ROOT).items():
            self.assertEqual(samples[key], observation)
        result = review(samples)
        report = (ROOT/'AUDIT.md').read_text()
        for row in result['checks']:
            self.assertIn(f"| {row['id']} · {row['title']} | {row['status']} |",report)
        for label in ('N/A', 'MANUAL-REVIEW', 'WARN', 'FAIL', 'PASS'):
            self.assertIn(f"**{label}** — {result['counts'].get(label,0)}\n", report)
        self.assertEqual(evaluate(RULES['CHK-10'], samples['CHK-10'])[0],'N/A')
        self.assertEqual(evaluate(RULES['GAP-09'], samples['GAP-09'])[0],PENDING)

    def test_documented_example(self):
        example = (ROOT/'COMMANDS.md').read_text().split('```json\n')[1].split('```')[0]
        self.assertEqual(review(json.loads(example))['counts'],{'FAIL':1,'N/A':1,PENDING:83})
