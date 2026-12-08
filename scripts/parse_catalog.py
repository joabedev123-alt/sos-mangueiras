#!/usr/bin/env python3
"""Parse SOS catalog PDF text extracts into structured JSON."""

from __future__ import annotations

import json
import re
import unicodedata
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXTRACT = ROOT / "_catalog_extract"
OUT_DIR = ROOT / "src" / "data"
PUBLIC = ROOT / "public"

SKIP_TITLES = {
    "PRODUTO",
    "CÓDIGO",
    "CODIGO",
    "SOS MANGUEIRAS E CONEXÕES",
    "SOS MANGUEIRAS E CONEXOES",
}

PRODUCT_LINE = re.compile(
    r"^\s*(.+?)\s{2,}(\d+)\s*$"
)
APLICACAO = re.compile(r"Aplicação:\s*(.+)", re.IGNORECASE)
PAGE_MARK = re.compile(r"Página\s+(\d+)", re.IGNORECASE)
FOOTER = re.compile(r"SOS Mangueiras e Conexões", re.IGNORECASE)

CATEGORY_RULES: list[tuple[str, str, re.Pattern[str]]] = [
    ("mangueiras-hidraulicas", "Mangueiras hidráulicas", re.compile(r"MANGUEIRA SAE|MANGUEIRA HIDRAUL|MANGUEIRA R\d|MANGUEIRA TEFLON|MANGUEIRA 4SP|MANGUEIRA 4SH|MANGUEIRA R13|MANGUEIRA R15|MANGUEIRA R12", re.I)),
    ("mangueiras-ar-agua", "Mangueiras de ar e água", re.compile(r"MANGUEIRA DE AR|MANGUEIRA AR |MANGUEIRA D.?AGUA|MANGUEIRA AGUA|MANGOTE|MANGUEIRA JATO|MANGUEIRA DE JATO|MANGUEIRA COMBUST|MANGUEIRA SUCCAO|MANGUEIRA SUCÇÃO|MANGUEIRA AR COND|MANGUEIRA GAS|MANGUEIRA GÁS|MANGUEIRA VAPOR|MANGUEIRA OLEO|MANGUEIRA ÓLEO|MANGUEIRA RADIADOR|MANGUEIRA FREIO|ESPIRAL", re.I)),
    ("tubos", "Tubos de nylon e PU", re.compile(r"^TUBO |TUBO NYLON|TUBO PU|TUBO POLI|MANGUEIRA PU|SPIRAL", re.I)),
    ("terminais", "Terminais hidráulicos", re.compile(r"^TERMINAL |^FG |^FJ |^MJ |^BJ |^MF |^BSP |^NPT |TERMINAL ", re.I)),
    ("adaptadores", "Adaptadores", re.compile(r"ADAPTADOR|NIPPLE|NIPLE|UNIAO |UNIÃO |BUCHA |REDUCAO|REDUÇÃO|PROLONGADOR", re.I)),
    ("conexoes-latao", "Conexões de latão", re.compile(r"LATAO|LATÃO|COTOVELO LATA|TE LATA|LUVA LATA|CONEXAO LATA|CONEXÃO LATA", re.I)),
    ("conexoes-instantaneas", "Conexões instantâneas", re.compile(r"INSTANT|PUSH.?IN|ENGATE RAPIDO|ENGATE RÁPIDO|CONEXAO INSTANT|CONEXÃO INSTANT", re.I)),
    ("engates", "Engates", re.compile(r"^ENGATE|ENGATE HIDRA|ENGATE AGULHA|QUICK", re.I)),
    ("capas-protecao", "Capas e proteção", re.compile(r"CAPA |PROTECAO|PROTEÇÃO|SPIRAL GUARD|PROTETOR", re.I)),
    ("abracadeiras", "Abraçadeiras", re.compile(r"ABRACAD|ABRAÇAD|CLAMP|CLIP ", re.I)),
    ("vedacoes", "Vedações e O-rings", re.compile(r"O.?RING|ORING|RETENTOR|VEDADOR|ANEL |JUNTA ", re.I)),
    ("correias", "Correias", re.compile(r"CORREIA", re.I)),
    ("ferramentas", "Ferramentas", re.compile(r"FERRAMENT|CHAVE |ALICATE|PRENSA|MACACO|ESTILETE|KIT ", re.I)),
    ("fixadores", "Fixadores", re.compile(r"PARAFUSO|PORCA |ARRUELA|PRISIONEIRO|REBITE|PINO ", re.I)),
    ("oleos-lubrificantes", "Óleos e lubrificantes", re.compile(r"OLEO |ÓLEO |GRAXA|LUBRIF|ADITIVO|FLUIDO|ATF|ISO VG", re.I)),
    ("valvulas-registros", "Válvulas e registros", re.compile(r"VALVULA|VÁLVULA|REGISTRO|SOLENOIDE", re.I)),
    ("eletrica-sinalizacao", "Elétrica e sinalização", re.compile(r"FITA REFLET|LANTERNA|BUZINA|SINALIZ|FUSIVEL|FUSÍVEL|RELE|RELÉ|SENSOR|CHAVE FIM", re.I)),
    ("servicos-catalogo", "Serviços do catálogo", re.compile(r"SERVICO|SERVIÇO|CLIPAGEM", re.I)),
]


def slugify(value: str) -> str:
    value = unicodedata.normalize("NFKD", value)
    value = "".join(ch for ch in value if not unicodedata.combining(ch))
    value = value.lower()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    value = re.sub(r"-+", "-", value).strip("-")
    return value or "item"


def title_case_family(name: str) -> str:
    cleaned = re.sub(r"\s+", " ", name.strip())
    # Keep technical tokens uppercase-ish but readable
    replacements = {
        "LATAO": "LATÃO",
        "GAS": "GÁS",
        "OLEO": "ÓLEO",
        "SUCCAO": "SUCÇÃO",
        "ABRACADEIRA": "ABRAÇADEIRA",
        "VALVULA": "VÁLVULA",
        "SERVICO": "SERVIÇO",
        "CONEXAO": "CONEXÃO",
        "REDUCAO": "REDUÇÃO",
        "PROTECAO": "PROTEÇÃO",
        "UNIAO": "UNIÃO",
    }
    out = cleaned
    for src, dst in replacements.items():
        out = re.sub(rf"\b{src}\b", dst, out, flags=re.I)
    return out


def categorize(family_name: str) -> tuple[str, str]:
    for slug, label, pattern in CATEGORY_RULES:
        if pattern.search(family_name):
            return slug, label
    return "outros", "Outros produtos"


def extract_measure(product_name: str, family_name: str) -> str:
    rest = product_name
    # Remove family prefix when present
    if family_name and product_name.upper().startswith(family_name.upper()[: min(12, len(family_name))]):
        # try full family match loosely
        pattern = re.compile(re.escape(family_name), re.I)
        rest = pattern.sub("", product_name, count=1).strip(" -–")
    rest = re.sub(r"^MANGUEIRA\s+", "", rest, flags=re.I).strip()
    if not rest or rest.upper() == product_name.upper():
        # fallback: take trailing measure-like tokens
        m = re.search(
            r"(\d+(?:[Xx/]\d+)?(?:\s*(?:MM|CM|MT|\"|POL))?|\d+/\d+(?:\")?)\s*(?:AT/.+)?$",
            product_name,
            re.I,
        )
        if m:
            return m.group(0).strip()
    return rest or product_name


def normalize_spaces(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def is_likely_family_title(line: str) -> bool:
    s = line.strip()
    if not s or len(s) < 3:
        return False
    upper = s.upper()
    if upper in SKIP_TITLES:
        return False
    if FOOTER.search(s) or PAGE_MARK.search(s):
        return False
    if APLICACAO.search(s):
        return False
    if PRODUCT_LINE.match(s):
        return False
    if s.endswith(":"):
        return False
    # Titles are usually short-ish centered headings
    if len(s) > 90:
        return False
    # Mostly letters/digits/spaces/punct
    letters = sum(ch.isalpha() for ch in s)
    if letters < 3:
        return False
    # Avoid prose continuation
    if s[:1].islower():
        return False
    return True


def parse_pages() -> tuple[list[dict], list[dict], dict]:
    families: dict[str, dict] = {}
    pending: list[dict] = []
    code_index: dict[str, list[dict]] = defaultdict(list)

    current_family_key: str | None = None
    collecting_app = False
    app_parts: list[str] = []

    files = sorted(EXTRACT.glob("page-*.txt"))
    for path in files:
        page_num = int(path.stem.split("-")[1])
        if page_num == 1:
            continue  # cover
        raw_lines = path.read_text(encoding="utf-8").splitlines()

        for raw in raw_lines:
            line = raw.rstrip()
            stripped = normalize_spaces(line)
            if not stripped:
                if collecting_app and app_parts and current_family_key:
                    families[current_family_key]["application"] = normalize_spaces(" ".join(app_parts))
                    collecting_app = False
                    app_parts = []
                continue

            if FOOTER.search(stripped) or PAGE_MARK.search(stripped):
                continue
            if stripped.upper() in {"PRODUTO", "CÓDIGO", "CODIGO"} or (
                "PRODUTO" in stripped.upper() and "CÓDIGO" in stripped.upper()
            ):
                continue

            app_match = APLICACAO.search(stripped)
            if app_match:
                collecting_app = True
                app_parts = [app_match.group(1).strip()]
                continue

            prod = PRODUCT_LINE.match(line)

            if collecting_app:
                # continuation of application or new section
                if is_likely_family_title(stripped) or prod:
                    if current_family_key:
                        families[current_family_key]["application"] = normalize_spaces(" ".join(app_parts))
                    collecting_app = False
                    app_parts = []
                else:
                    app_parts.append(stripped)
                    continue

            if prod:
                name = normalize_spaces(prod.group(1))
                code = prod.group(2)
                if not current_family_key:
                    pending.append(
                        {
                            "page": page_num,
                            "text": stripped,
                            "reason": "produto-sem-familia",
                        }
                    )
                    continue
                fam = families[current_family_key]
                measure = extract_measure(name, fam["nameOriginal"])
                variant = {
                    "id": f"{fam['slug']}-{code}",
                    "nameOriginal": name,
                    "name": title_case_family(name),
                    "measure": measure,
                    "code": code,
                    "page": page_num,
                }
                fam["variants"].append(variant)
                fam["pages"].add(page_num)
                code_index[code].append(
                    {
                        "familySlug": fam["slug"],
                        "categorySlug": fam["categorySlug"],
                        "name": variant["name"],
                        "page": page_num,
                    }
                )
                continue

            if is_likely_family_title(stripped):
                # Close previous app collection
                if collecting_app and current_family_key and app_parts:
                    families[current_family_key]["application"] = normalize_spaces(" ".join(app_parts))
                    collecting_app = False
                    app_parts = []

                original = stripped
                display = title_case_family(original)
                cat_slug, cat_label = categorize(original)
                base_slug = slugify(display)
                # unique key by category+slug for merging continuations with same name
                key = f"{cat_slug}::{base_slug}"
                if key not in families:
                    families[key] = {
                        "slug": base_slug,
                        "name": display,
                        "nameOriginal": original,
                        "categorySlug": cat_slug,
                        "categoryName": cat_label,
                        "application": "",
                        "variants": [],
                        "pages": set(),
                        "sourcePages": [],
                    }
                families[key]["pages"].add(page_num)
                families[key]["sourcePages"].append(page_num)
                current_family_key = key
                continue

            # ambiguous leftover
            if current_family_key and len(stripped) > 8:
                pending.append(
                    {
                        "page": page_num,
                        "text": stripped,
                        "reason": "linha-ambigua",
                        "family": families[current_family_key]["name"],
                    }
                )

    # finalize sets
    family_list = []
    for fam in families.values():
        fam["pages"] = sorted(fam["pages"])
        fam["sourcePages"] = sorted(set(fam["sourcePages"]))
        # dedupe variants by code within family keeping first
        seen_codes = set()
        unique_variants = []
        for v in fam["variants"]:
            if v["code"] in seen_codes:
                pending.append(
                    {
                        "page": v["page"],
                        "text": f"{v['nameOriginal']} | {v['code']}",
                        "reason": "codigo-duplicado-na-familia",
                        "family": fam["name"],
                    }
                )
                continue
            seen_codes.add(v["code"])
            unique_variants.append(v)
        fam["variants"] = unique_variants
        fam["variantCount"] = len(unique_variants)
        if unique_variants:
            family_list.append(fam)

    # resolve slug collisions across categories
    slug_counts: dict[str, int] = defaultdict(int)
    for fam in family_list:
        slug_counts[fam["slug"]] += 1
    for fam in family_list:
        if slug_counts[fam["slug"]] > 1:
            fam["slug"] = f"{fam['slug']}-{fam['categorySlug']}"

    family_list.sort(key=lambda f: (f["categoryName"], f["name"]))

    collisions = {
        code: entries
        for code, entries in code_index.items()
        if len({(e["familySlug"], e["categorySlug"]) for e in entries}) > 1
        or len(entries) > 1
        and len({e["familySlug"] for e in entries}) > 1
    }

    # Also flag same code appearing more than once even in same family already handled;
    # keep cross-family collisions only
    cross = {
        code: entries
        for code, entries in code_index.items()
        if len({e["familySlug"] for e in entries}) > 1
    }

    meta = {
        "pagesParsed": len(files) - 1,
        "familyCount": len(family_list),
        "variantCount": sum(f["variantCount"] for f in family_list),
        "pendingCount": len(pending),
        "codeCollisions": {
            code: entries for code, entries in sorted(cross.items(), key=lambda x: int(x[0]))
        },
        "sampleCheck": {},
    }

    # sample verification
    samples = [
        ("5", "SAE100 R6 1/4"),
        ("15", "SAE100 R1 1/4"),
        ("24", "SAE100 R2 1/4"),
    ]
    for code, hint in samples:
        hits = []
        for fam in family_list:
            for v in fam["variants"]:
                if v["code"] == code:
                    hits.append(
                        {
                            "family": fam["name"],
                            "variant": v["name"],
                            "page": v["page"],
                            "hintMatch": hint.upper() in v["nameOriginal"].upper(),
                        }
                    )
        meta["sampleCheck"][code] = hits

    return family_list, pending, meta


def build_categories(families: list[dict]) -> list[dict]:
    grouped: dict[str, dict] = {}
    for fam in families:
        slug = fam["categorySlug"]
        if slug not in grouped:
            grouped[slug] = {
                "slug": slug,
                "name": fam["categoryName"],
                "description": f"Famílias de {fam['categoryName'].lower()} do catálogo SOS.",
                "familyCount": 0,
                "variantCount": 0,
                "families": [],
            }
        grouped[slug]["families"].append(
            {
                "slug": fam["slug"],
                "name": fam["name"],
                "variantCount": fam["variantCount"],
                "application": fam["application"],
                "pages": fam["pages"],
            }
        )
        grouped[slug]["familyCount"] += 1
        grouped[slug]["variantCount"] += fam["variantCount"]

    order = [rule[0] for rule in CATEGORY_RULES] + ["outros"]
    cats = list(grouped.values())
    cats.sort(key=lambda c: order.index(c["slug"]) if c["slug"] in order else 999)
    return cats


def main() -> None:
    families, pending, meta = parse_pages()
    categories = build_categories(families)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC.mkdir(parents=True, exist_ok=True)

    # Compact family records for runtime
    runtime_families = []
    for fam in families:
        runtime_families.append(
            {
                "slug": fam["slug"],
                "name": fam["name"],
                "nameOriginal": fam["nameOriginal"],
                "categorySlug": fam["categorySlug"],
                "categoryName": fam["categoryName"],
                "application": fam["application"],
                "pages": fam["pages"],
                "variants": [
                    {
                        "name": v["name"],
                        "nameOriginal": v["nameOriginal"],
                        "measure": v["measure"],
                        "code": v["code"],
                        "page": v["page"],
                    }
                    for v in fam["variants"]
                ],
            }
        )

    catalog = {
        "meta": {
            "source": "Catalago empresa.pdf",
            "familyCount": meta["familyCount"],
            "variantCount": meta["variantCount"],
            "generatedNote": "Disponibilidade sob consulta. Códigos conforme catálogo impresso.",
        },
        "categories": categories,
        "families": runtime_families,
    }

    (OUT_DIR / "catalog.json").write_text(
        json.dumps(catalog, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    (OUT_DIR / "catalog-pending.json").write_text(
        json.dumps({"pending": pending, "meta": meta}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    # Copy PDF into public for download
    pdf_src = ROOT / "Catalago empresa.pdf"
    pdf_dst = PUBLIC / "catalogo-sos-mangueiras.pdf"
    if pdf_src.exists():
        pdf_dst.write_bytes(pdf_src.read_bytes())

    print(json.dumps(meta["sampleCheck"], ensure_ascii=False, indent=2))
    print(
        f"families={meta['familyCount']} variants={meta['variantCount']} "
        f"pending={meta['pendingCount']} collisions={len(meta['codeCollisions'])}"
    )


if __name__ == "__main__":
    main()
