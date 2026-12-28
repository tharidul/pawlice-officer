"""Build the public cards and the offline guide from the same rule catalog."""
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[1]
REF = ROOT / 'skills/pawlice-officer/references'


def outputs():
    rules = json.loads((REF / 'checks.json').read_text())
    pages = ['''# Launch checks

For each ID, confirm that the scope applies. An absent feature with evidence is N/A. An unknown fact needs MANUAL-REVIEW. Read the linked guidance and confirm current local rules before making any legal judgment. Examples use made-up data.

Record where the evidence came from and what you observed. The fields below describe the expected observations for one sample. A slash between values means either value is accepted. Record counts as whole numbers. Check every listed condition. After a fix repeat the same steps with the same sample and compare the results. Never treat a single sample as proof for all pages.
''']
    for topic in ('privacy','legal','security','performance','seo'):
        pages.append('## '+topic+'\n')
        for c in rules:
            if c['topic'] != topic:
                continue
            pages.append("""### {id} • {title}

Scope — {scope}

{summary} {guide}

Example — {bad} → {good}

Expected observations — `{criteria}`. A mismatch gives {on_mismatch}. [Source]({source})
""".format(**c))
    cards = [{k:v for k,v in c.items() if k not in ('criteria','on_mismatch')} for c in rules]
    for card in cards:
        if any(re.search(r'[<>]', v) for v in card.values()) or '"' in card['source']:
            raise ValueError(card['id'])
    return {REF/'checks.md':'\n'.join(pages),
            ROOT/'assets/cases.js':'const cases = '+json.dumps(cards, ensure_ascii=False,indent=2)+';\n'}


if __name__ == '__main__':
    for path, text in outputs().items():
        path.write_text(text)
