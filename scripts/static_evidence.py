"""Read a local public homepage and sitemap. Never infer production headers."""
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree


class Home(HTMLParser):
    def __init__(self):
        super().__init__()
        self.titles = []
        self.in_title = False
        self.noindex = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'title':
            self.in_title = True
            self.titles.append('')
        if tag == 'meta' and (attrs.get('name') or '').lower() in ('robots', 'googlebot'):
            rules = (attrs.get('content') or '').lower().replace(',', ' ').split()
            self.noindex |= bool(set(rules) & {'none','noindex'})

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.titles[-1] += data


def sample(location, **fields):
    return dict(applies=True, evidence=location, observed=fields)


def absolute_http(url):
    try:
        parsed = urlsplit(url)
        return parsed.scheme in ('https','http') and bool(parsed.hostname)
    except ValueError:
        return False


def collect(root):
    data = {}
    if (root/'index.html').is_file():
        page = Home()
        page.feed((root/'index.html').read_text())
        data['GAP-10'] = sample('index.html robots tags only', meta_noindex=page.noindex)
        if len(page.titles) <= 1:
            length = len(''.join(page.titles).strip())
            data['SEO-07'] = sample(f'index.html title ({length} characters)', title_characters=length)
    if (root/'sitemap.xml').is_file():
        raw = (root/'sitemap.xml').read_bytes()
        tree = ElementTree.fromstring(raw)
        ns = '{http://www.sitemaps.org/schemas/sitemap/0.9}'
        urls = tree.findall(ns+'url')
        if tree.tag == ns+'urlset' and urls:
            locations = [(item.findtext(ns+'loc') or '').strip() for item in urls]
            relative = sum(not absolute_http(loc) for loc in locations)
            data['SEO-05'] = sample(f'sitemap.xml ({relative} incomplete locations)', relative_locations=relative)
            data['SEO-06'] = sample(f'sitemap.xml (URLs: {len(urls)}, bytes: {len(raw)})',
                                    url_count=len(urls), raw_bytes=len(raw))
    return data


if __name__ == '__main__':
    import sys
    print(json.dumps(collect(Path(sys.argv[1] if len(sys.argv)>1 else '.')), indent=2))
