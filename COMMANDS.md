# Choose a command

Use the dollar prefix in Codex and the slash prefix in compatible agents. Start with a local project that you control.

| Command | Example request |
| --- | --- |
| `$pawlice-officer` | Review this release against all 32 checks. We sell subscriptions in Germany. |
| `$pawlice-privacy` | Compare consent choices with storage and analytics. |
| `$pawlice-legal` | Compare advertised fees, renewals and checkout totals. |
| `$pawlice-security` | Review session configuration and redacted response headers. |
| `$pawlice-accessibility` | Check CHK-14 for the delivery address label. |
| `$pawlice-performance` | Review our mobile field measurements and image loading. |
| `$pawlice-seo` | Compare production indexing rules with preview settings. |
| `$pawlice-help` | Show all commands and examples. |
| `$pawlice-fix` | Fix only the reviewed CHK-14 delivery label and recheck it. |

Reviews are read-only. A full report accounts for every check, including inapplicable items. A focused report omits the overall launch verdict. Missing evidence requires manual review. Only a separate explicit request after the report can authorize local edits. See the [workflow](skills/pawlice-officer/SKILL.md) and [security notes](SECURITY.md).
