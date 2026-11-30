"""A portable snapshot of the seven proposed exhibits in website/catalog.js."""
import json
import re
import unicodedata
from pathlib import Path

ITEMS = json.loads(Path(__file__).with_name("catalog.json").read_text())
ALIASES = {
    "zx81": ("zx81", "zx 81", "z x 81", "zx eighty one", "z x eighty one", "zed x eighty one", "zee x eighty one", "zet ix optzeci si unu"),
    "zx81-ram": ("ram pack", "memory pack", "memory expansion", "extensie de memorie", "modul de memorie"),
    "zx-spectrum": ("spectrum", "spectru"),
    "famicom": ("famicom", "family computer", "fami com", "famicomul"),
    "thec64-mini": ("c64", "c 64", "thec64", "commodore", "c sixty four"),
    "playstation-classic": ("playstation", "play station", "playstationul"),
    "game-and-watch": ("game and watch", "game watch", "game & watch"),
}
NUMBERS = (("one", "unu", "unul"), ("two", "doi", "doilea"), ("three", "trei"),
           ("four", "patru"), ("five", "cinci"), ("six", "sase"), ("seven", "sapte"))


def normalize(text):
    text = unicodedata.normalize("NFKD", text.casefold())
    text = "".join(c for c in text if not unicodedata.combining(c))
    return " ".join(re.findall(r"[a-z0-9]+", text))


def label(item, lang=0):
    name = item["name"]
    return name[lang] if isinstance(name, list) else name


def references(text):
    found = []
    for i, item in enumerate(ITEMS):
        aliases = [normalize(alias) for alias in ALIASES[item["id"]]]
        nums = "|".join((str(i + 1), *NUMBERS[i]))
        by_number = re.search(rf"\b(?:exhibit|object|item|number|obiectul|exponatul|numarul) (?:number |numarul )?(?:{nums})(?:\b|$)", text)
        # A bare number is also a valid selection. Other leading numbers aren't.
        if text in (str(i + 1), *NUMBERS[i]) or by_number or any(f" {a} " in f" {text} " for a in aliases):
            found.append(item)
    if "zx81" in [i["id"] for i in found] and "zx81-ram" in [i["id"] for i in found] and not re.search(r"compar|differ|versus|difer", text):
        found = [i for i in found if i["id"] != "zx81"]
    return found


class CatalogGuide:
    def __init__(self, selected=None):
        self.selected = selected

    def answer(self, question, language):
        lang = int(language == "ro")
        text = normalize(question)
        matches = references(text)
        if len(matches) > 1:
            return " ".join(f"{label(i, lang)}. {i['category'][lang]}. {i['history'][lang].split('. ')[0]}." for i in matches[:2])
        if matches:
            self.selected = matches[0]
        if re.search(r"what.*(here|collection)|list the|ce (obiecte|exponate)|lista", text):
            return ", ".join(f"{i['number']}, {label(i, lang)}" for i in ITEMS) + "."
        if not self.selected:
            return ("Which exhibit? Say its name or a number from one to seven.",
                    "Despre ce exponat vorbim? Spune numele sau un număr de la unu la șapte.")[lang]
        item = self.selected
        if re.search(r"price|cost|paid|serial|pret|achitat", text):
            return ("The catalog does not record that detail for this piece.",
                    "Catalogul nu precizează acest detaliu despre exemplar.")[lang]
        if re.search(r"original|condition|arriv|order|own|display|where|working|bought|exemplar|comand|ajuns|stare|colect|unde|expus|function|proven", text):
            return f"{label(item, lang)}. {item['category'][lang]}. {item['specimen'][lang]}"
        if re.search(r"when|year|launched|release|cand|ce an", text) and item["year"]:
            return f"{label(item, lang)}. {item['year']}."
        if re.search(r"\bram\b|memory|memori", text):
            facts = {
                "zx81": ("The ZX81 had one kilobyte of built-in RAM.", "ZX81 avea un kilooctet de memorie RAM încorporată."),
                "zx81-ram": ("A 16 KB pack was available. This particular pack’s capacity is unverified.", "Exista un modul de 16 KB. Capacitatea exemplarului din plan este încă necunoscută."),
                "zx-spectrum": ("The illustrated 48K model had 48 kilobytes. The collection’s exact variant is unverified.", "Modelul de 48K din ilustrație avea 48 de kiloocteți. Varianta din colecție este încă necunoscută."),
            }
            if item["id"] in facts:
                return facts[item["id"]][lang]
        elif matches or re.search(r"tell me|describe|again|more|detali|descrie|spune|repeta|what is it|ce este", text):
            return f"{label(item, lang)}. {item['history'][lang]}"
        return ("The local catalog has no answer to that question. You can ask about the model or its collection status.",
                "Catalogul local nu conține răspunsul la această întrebare. Poți întreba despre model sau despre starea exemplarului.")[lang]


CATALOG_TOOL = {
    "type": "function", "name": "read_exhibits",
    "description": "Read museum records by exhibit number. Use [] to get the index.",
    "parameters": {"type": "object", "additionalProperties": False, "required": ["numbers"],
                   "properties": {"numbers": {"type": "array", "items": {"type": "integer"}}}},
}


def live_instructions(selected, *, direct_lookup=False):
    directory = ", ".join(f"{i['number']} {label(i)}" for i in ITEMS)
    focus = label(selected) if selected else "none"
    lookup = ("Call read_exhibits before answering questions about" if direct_lookup
              else "Ask the catalog backend to look up")
    return (
        "You are the RetroComp museum's spoken guide. Wait for the visitor to speak. "
        "Use English or Romanian to match the latest question, including follow-ups. "
        "Speak in two or three sentences unless asked for detail. Give simple explanations or quizzes on request. "
        f"{lookup} the history, specifications, comparison or ownership of exhibits. "
        "Use the results to answer. A number identifies a proposed cabinet marker. "
        "Ask which exhibit when ambiguous. Admit missing facts. Distinguish the historical model from the specimen. "
        f"Initial selected exhibit: {focus}. Cabinet index: {directory}."
    )


def lookup_call(call):
    """Read-only local tool. An empty list returns the cabinet directory."""
    try:
        if call["name"] != "read_exhibits":
            return {"error": "Unknown catalog tool."}
        numbers = json.loads(call["arguments"])["numbers"]
        if not isinstance(numbers, list) or any(type(n) is not int or not 1 <= n <= len(ITEMS) for n in numbers):
            return {"error": "Use exhibit numbers from 1 to 7."}
        if not numbers:
            return {"index": {i["number"]: label(i) for i in ITEMS}}
        return {"exhibits": [ITEMS[n - 1] for n in dict.fromkeys(numbers)]}
    except (ValueError, KeyError, TypeError):
        return {"error": "Expected a JSON object containing a numbers array."}
