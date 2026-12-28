# Set up Pawlice Officer

You can read all 85 website checks without installing anything. Follow these steps if you want an AI coding tool to check your project.

## Updating from version 2.0

Replace the eight skill folders together after saving your changes. The updated core includes the 85 checks and an optional [offline reviewer](COMMANDS.md#check-saved-results). Start a fresh chat.

## Upgrading from version 1

The four accessibility checks moved to [Kitty](https://github.com/tharidul/kitty-ui-designs). Save any local changes, then remove the old `pawlice-accessibility` folder from your installed skills and update the other eight folders. With Kitty installed, use `$kitty-audit accessibility checkout` in Codex or `/kitty-audit accessibility checkout` in Claude Code or Antigravity.

## Install from a ZIP file

1. Download [Pawlice Officer 2.1.0](pawlice-officer-2.1.0.zip) and its [checksum](pawlice-officer-2.1.0.zip.sha256). Save both in the same folder.
2. [Check the download](#check-the-download). Unzip the file into a new folder and read the instructions.
3. Open the unzipped `skills` folder. Copy all eight folders inside it to the folder shown below, starting from your project’s main folder. Create the folder if needed. Keep the names as they are so the commands can find each other. Check for changes before replacing existing files.
4. Start a new chat and type the help command for your tool. You should see eight commands and examples. The help command should work without reading your project files.

| Tool | Where to copy the folders | Help command |
| --- | --- | --- |
| Codex | `.agents/skills/` | `$pawlice-help` |
| Claude Code | `.claude/skills/` | `/pawlice-help` |
| Antigravity | `.agents/skills/` | `/pawlice-help` |

If a command is missing, try asking by name, such as “Use pawlice-help to list the commands.” We tested both folder layouts. We did not test command discovery in a live session for this release.

See [examples for all eight commands](COMMANDS.md).

## Check the download

A checksum is a code you can use to check a file. A checksum from the same site helps catch download errors. To check that the file is genuine, compare it with a checksum from a separate source you trust.

Open a terminal in the folder with both downloads. Run the command for your system.

**Linux**

```sh
sha256sum -c pawlice-officer-2.1.0.zip.sha256
```

**macOS**

```sh
shasum -a 256 -c pawlice-officer-2.1.0.zip.sha256
```

**Windows PowerShell**

```powershell
Get-FileHash .\pawlice-officer-2.1.0.zip -Algorithm SHA256
```

On Linux and macOS, look for `OK`. On Windows, compare the result with the code in the checksum file. Uppercase and lowercase letters mean the same thing. If the check fails, stop and download both files again.

## Install from GitHub

This option gets the latest files from the main branch. Use the ZIP above if you want version 2.1.0.

With Node.js and npm installed, open a terminal in your project folder and run this command. Choose your coding tool and where to install the files when asked.

```sh
npx skills@1.12.2 add tharidul/pawlice-officer --skill "*" --copy
```

## Install from a local copy

If you already have a copy of the repository, review it first. Replace the path below with its full location. Run this command in the project you want to check.

```sh
npx skills@1.12.2 add /absolute/path/to/pawlice-officer --skill "*" --copy
```

## Remove the tools

Save any changes you want to keep. Remove only the eight Pawlice folders you copied into your project. Their names match the [commands](COMMANDS.md) without the first `$` or `/`.
