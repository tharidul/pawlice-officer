# Install Pawlice Officer

## Offline installation

1. Get the [versioned ZIP](pawlice-officer-1.0.0.zip) and compare its SHA-256 digest to a trusted copy of the [checksum](pawlice-officer-1.0.0.zip.sha256). Inspect the instructions before installation. A checksum downloaded from the same source only detects accidental damage.
2. Extract the ZIP into a temporary directory. Copy the nine folders **inside** `skills/` together into the project folder below. Review conflicts before replacing any existing skill. Keep the folder names intact. Each shortcut uses the adjacent `pawlice-officer` folder.
3. Open a new agent session and try the help command. The help response should list all nine commands without reading your project.

| Agent | Project folder | Help | Example |
| --- | --- | --- | --- |
| Codex | `.agents/skills/` | `$pawlice-help` | `$pawlice-accessibility CHK-14 on checkout` |
| Claude Code | `.claude/skills/` | `/pawlice-help` | `/pawlice-privacy CHK-05` |
| Antigravity | `.agents/skills/` | `/pawlice-help` | `/pawlice-seo` |

Live command discovery for Codex, Claude Code and Antigravity was not re-run during release packaging. Clean `.agents/skills/` and `.claude/skills/` folder layouts are verified by `tests/release.py`. Claude Code and Antigravity remain untested compatibility targets in a live session. If a dollar or slash command is unavailable, explicitly name the skill in a request.

On Linux, run this in the directory containing both downloaded files.

```sh
sha256sum -c pawlice-officer-1.0.0.zip.sha256
```

On macOS use `shasum -a 256 -c pawlice-officer-1.0.0.zip.sha256`. On Windows compare `Get-FileHash .\pawlice-officer-1.0.0.zip -Algorithm SHA256` to the expected value.

## From a local repository

With Node and npm available, run the following inside your target project. Replace the path with your reviewed local checkout. Select the intended agent and scope when prompted.

```sh
npx skills@1.12.2 add /absolute/path/to/pawlice-officer --skill "*" --copy
```

## From GitHub after publication

```sh
npx skills@1.12.2 add tharidul/pawlice-officer --skill "*" --copy
```

The remote command follows the repository’s current default branch. Use the versioned archive for a fixed snapshot. To remove the pack, remove only the nine installed folders listed in [the command guide](COMMANDS.md) after checking for local changes.
