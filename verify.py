"""Check the Cloud copies and local references from a clean checkout."""
from pathlib import Path
import re, urllib.parse
root = Path(__file__).resolve().parent
skills = root/'.agents/skills'
def contents(path):
    return {p.relative_to(path):p.read_bytes() for p in path.rglob('*') if p.is_file() and p.name!='.DS_Store'}
assert contents(skills)==contents(root/'skills'), 'Update both copies'
assert len(list(skills.glob('*/SKILL.md')))==2
for p in skills.rglob('*'):
    assert not p.is_symlink()
    if not p.is_file(): continue
    text=p.read_text()
    assert not re.search(r'https?://|/Users/|/Volumes/|\.codex/',text),p
    if p.name=='SKILL.md':
        assert 'name: '+p.parent.name+'\n' in text
    for link in re.findall(r'\]\(([^)]+)\)',text):
        f=(p.parent/urllib.parse.unquote(link)).resolve()
        assert skills in f.parents and f.is_file(),f
print('2 public skills match their Cloud copies. All skill links resolve locally.')
