"""Check the release as a user copying an extracted pack into a clean project."""
import hashlib
import re
import tempfile
import zipfile
import shutil
from pathlib import Path

root = Path(__file__).resolve().parents[1]
bundle = root / "pawlice-officer-1.0.0.zip"
assert hashlib.sha256(bundle.read_bytes()).hexdigest() == bundle.with_suffix(".zip.sha256").read_text().split()[0]
names = {"pawlice-" + t for t in "officer accessibility privacy legal security fix help seo performance".split()}
expected = {"COMMANDS.md", "INSTALL.md", "SECURITY.md", "skills/pawlice-officer/references/checks.md"}
expected.update(f"skills/{n}/{file}" for n in names for file in ("SKILL.md", "agents/openai.yaml"))
with tempfile.TemporaryDirectory() as temp, zipfile.ZipFile(bundle) as archive:
    assert set(archive.namelist()) == expected and len(archive.namelist()) == len(expected)
    assert archive.testzip() is None
    for name in expected:
        assert archive.read(name) == (root / name).read_bytes(), name
    archive.extractall(temp)
    for agent in (".agents", ".claude"):
        dest = Path(temp) / "project" / agent / "skills"
        shutil.copytree(Path(temp) / "skills", dest)
        assert {p.name for p in dest.iterdir()} == names
        for folder in dest.iterdir():
            body = (folder / "SKILL.md").read_text()
            assert body.startswith(f"---\nname: {folder.name}\n")
            for link in re.findall(r"\]\(([^)]+)\)", body):
                assert (folder / link).resolve().is_relative_to(dest)
                assert (folder / link).is_file()
        ref = (dest / "pawlice-officer/references/checks.md").read_text()
        assert len(re.findall(r"^### (?:CHK|GAP)-\d\d ", ref, re.M)) == 32
print("Verified archive integrity, all 9 skills, 32 references and both clean folder layouts.")
