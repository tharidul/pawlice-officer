"""Create the offline skill bundle from a fixed allowlist."""
from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
COMMANDS = "officer privacy legal security performance seo help fix".split()
FILES = ["INSTALL.md", "SECURITY.md", "COMMANDS.md", "skills/pawlice-officer/references/checks.md",
            "skills/pawlice-officer/references/checks.json", "skills/pawlice-officer/scripts/review.py"]
FILES += [f"skills/pawlice-{name}/{file}" for name in COMMANDS
          for file in ("SKILL.md", "agents/openai.yaml")]


def build():
    entries = {}
    for name in FILES:
        path = ROOT / name
        if path.resolve() != path or not path.is_file():
            raise ValueError(f"Missing or redirected file {name}")
        entries[name] = path.read_bytes()
    output = ROOT / "pawlice-officer-2.1.0.zip"
    checksum = output.with_suffix(".zip.sha256")
    if output.is_symlink() or checksum.is_symlink():
        raise ValueError("Refusing redirected output")
    with ZipFile(output, "w") as archive:
        for name, data in sorted(entries.items()):
            info = ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0))
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data, compress_type=ZIP_DEFLATED)
    digest = sha256(output.read_bytes()).hexdigest()
    checksum.write_text(f"{digest}  {output.name}\n", encoding="ascii")
    print(checksum.read_text().strip())


if __name__ == "__main__":
    build()
