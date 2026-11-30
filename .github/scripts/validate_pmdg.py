"""Validação documental offline, sem dependências externas."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
NAMES = ("README PROJECT_CONTEXT CURRENT_STATE ARCHITECTURE BUSINESS_RULES DECISIONS "
         "CHANGELOG ROADMAP OPERATIONAL_RULES API_INTEGRATIONS KNOWN_ISSUES TESTING SECURITY RUNBOOK SESSION_HANDOFF").split()
REQUIRED = [ROOT / "README.md", ROOT / "AGENTS.md", ROOT / "CLAUDE.md",
            *(ROOT / "docs" / (name + ".md") for name in NAMES),
            ROOT / ".github/pull_request_template.md"]
errors = []
links = 0
for path in REQUIRED:
    if not path.is_file():
        errors.append(f"Ausente: {path.relative_to(ROOT)}")
        continue
    body = path.read_text(encoding="utf-8")
    if not body.strip():
        errors.append(f"Vazio: {path.relative_to(ROOT)}")
    for match in re.finditer(r"\]\(([^\s)]+)\)", body):
        target = match.group(1)
        if target.startswith(("https://", "http://", "mailto:", "#")):
            continue
        target = target.split("#", 1)[0]
        if not target:
            continue
        links += 1
        resolved = (path.parent / target).resolve()
        if not resolved.is_relative_to(ROOT) or not resolved.exists():
            errors.append(f"Link local inválido: {path.relative_to(ROOT)} -> {target}")
    if re.search(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}", body):
        errors.append(f"Possível credencial: {path.relative_to(ROOT)}")
for name in ("CURRENT_STATE", "SESSION_HANDOFF"):
    p = ROOT / "docs" / (name + ".md")
    if p.is_file() and not re.search(r"commit `[0-9a-f]{40}`", p.read_text(encoding="utf-8")):
        errors.append(f"Baseline sem SHA: {name}")
if errors:
    print("\n".join(errors), file=sys.stderr)
    sys.exit(1)
print(f"PMDG OK: {len(REQUIRED)} documentos/checklist, {links} links locais; validação estrutural offline.")
