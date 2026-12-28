# Choose a command

Open a project you control. In Codex, type the command followed by your request. In Claude Code, replace the first `$` with `/`. For example, type `/pawlice-help` to see the list.

| Command | Example request |
| --- | --- |
| `$pawlice-help` | Show me all eight commands and how to use them. |
| `$pawlice-officer` | Run all 85 checks on my website. We sell subscriptions in Germany. |
| `$pawlice-privacy` | What does the site save when someone says no to cookies? |
| `$pawlice-legal` | Do the prices and renewal fees match what shoppers see at checkout? |
| `$pawlice-security` | Check how our site protects people who sign in. |
| `$pawlice-performance` | What makes our images load slowly on phones? |
| `$pawlice-seo` | Can search engines find our public pages? |
| `$pawlice-fix` | Fix only the broken privacy link we reviewed in CHK-01. Check it again. |

A review leaves your files unchanged. A full report covers all 85 checks and explains which ones do not apply. If you choose one topic, the report covers only that topic. It leaves out the overall launch decision.

If the tool lacks information, it tells you what to check yourself. Read the report before asking for a fix. Only a separate request after the review gives the tool permission to edit files.

Read the [review instructions](skills/pawlice-officer/SKILL.md) and [safety tips](SECURITY.md).

## Check saved results

Run these commands in the folder that contains `skills`. Use Python 3.10 or newer. Choose a new filename so you keep any earlier results.

```sh
python3 skills/pawlice-officer/scripts/review.py --template > observations.json
python3 skills/pawlice-officer/scripts/review.py observations.json
```

Between these steps, open the file and add what you found. This made-up example covers one public page. The server returned 500, so the first check fails. The site has no paid checkout, so the fee check does not apply.

```json
{
  "SEO-01": {
    "applies": true,
    "evidence": "Sample home page, saved response after redirects",
    "observed": {"http_status": 500}
  },
  "CHK-10": {
    "applies": false,
    "evidence": "Free download with no checkout"
  }
}
```

Use one sample per check in each file. Use separate files for different pages or devices. The [guide](skills/pawlice-officer/references/checks.md) lists what to measure. Use numbers for measurements and true or false for yes or no. Leave unknown values as null. Include the page, environment and record you checked. Remove private details first.

- **PASS** means the sample meets every listed condition.
- **FAIL** means a measured condition failed.
- **WARN** means a risk or a missed target needs a closer look.
- **N/A** means you confirmed the check does not apply and explained why.
- **MANUAL-REVIEW** means the reviewer needs more information.

The reviewer reads your file only. It cannot verify who collected the evidence or decide whether a law applies. Keep a confirmed problem open even when another sample passes. Repeat the same checks after a change.
