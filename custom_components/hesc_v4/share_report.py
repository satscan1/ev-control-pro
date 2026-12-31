"""EMS: the parts of the report as figures, ems.rapport.ev_control_pro.

The parts are read from the very page the report builds (report.build), once per language, so there is one calculation and one set of words.
Not in it: what has a shared value of its own (the charge plan; in "Your car" connected, level, goal and ready-by; the costs per day) and
"Sun and grid now".
"""

from __future__ import annotations

import re
from html.parser import HTMLParser
from typing import Any

LANGS = ("nl", "en", "de")
# section of the page -> id of the part
PARTS = (("car", "auto"), ("charges", "laden_en_kosten"), ("charger", "laadpaal"), ("summary", "status"), ("advice", "advies"),
         ("accuracy", "voorspelling"), ("days", "per_dag"), ("sources", "bronnen"))
MAX_ROWS = 10
# rows of "Your car now" that ems.ev.auto_<a> already has, by their Dutch label
OWN_VALUE = ("Auto", "Aangesloten", "Accu nu", "Doel", "Klaar om")
_NUMBER = re.compile(r"^(€ ?)?(-?\d+(?:[.,]\d+)*) ?(%|kWh|kW|W|ct/kWh|min)?$")


class _Reader(HTMLParser):
    """The blocks of one section in order: ("h2"|"h3", text), ("kv", [label, value]), ("kpi", [label, value, note]), ("advice", [...]), ("table", [head, rows])."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.blocks: list[tuple[str, Any]] = []
        self._text: list[str] | None = None
        self._open: list[str] = []  # classes of the open elements
        self._row: list[str] = []
        self._item: list[str] = []
        self._skip = 0

    def handle_starttag(self, tag, attrs):
        cls = dict(attrs).get("class") or ""
        if tag in ("br", "img", "input", "hr", "meta", "link"):
            return
        if tag == "svg":
            self._skip += 1
        self._open.append(cls.split(" ")[0] if cls else tag)
        if tag in ("h2", "h3", "th", "td") or cls.split(" ")[0] in ("kl", "kb", "ks") or (tag in ("span", "b") and (self._in("kvr") or self._in("adv-t")) and self._text is None) \
                or (self._in("adv-item") and tag == "div" and self._text is None and cls not in ("adv-item", "adv-t")):
            self._text, self._until = [], len(self._open)
        if tag == "table":
            self.blocks.append(("table", [[], []]))
        if tag == "tr":
            self._row = []
        if cls in ("kvr", "kpi", "adv-item"):
            self._item = []

    def _in(self, cls: str) -> bool:
        return cls in self._open

    def handle_endtag(self, tag):
        if not self._open or tag in ("br", "img", "input", "hr", "meta", "link"):
            return
        depth, cls = len(self._open), self._open.pop()
        if tag == "svg":
            self._skip -= 1
        if self._text is not None and depth == self._until:
            text = " ".join("".join(self._text).split())
            self._text = None
            if tag in ("h2", "h3"):
                self.blocks.append((tag, text))
            elif tag in ("th", "td"):
                self._row.append(text)
            else:
                self._item.append(text)
        if tag == "tr" and self.blocks and self.blocks[-1][0] == "table":
            head, rows = self.blocks[-1][1]
            if not head:
                head.extend(self._row)
            else:
                rows.append(self._row)
        if cls == "kvr":
            self.blocks.append(("kv", self._item[:2]))
        elif cls == "kpi":
            self.blocks.append(("kpi", self._item[:3]))
        elif cls == "adv-item":
            self.blocks.append(("advice", self._item[:4]))

    def handle_data(self, data):
        if self._text is not None and not self._skip:
            self._text.append(data)


def blocks_of(page: str) -> dict[str, list[tuple[str, Any]]]:
    out = {}
    for section, _ in PARTS:
        m = re.search(r'<section id="%s">(.*?)</section>' % section, page, re.S)
        if m:
            r = _Reader()
            r.feed(m.group(1))
            out[section] = r.blocks
    return out


def number(text: str) -> tuple[float | int, str | None, int] | None:
    """(number, unit, decimals) of a cell of the Dutch page: "€ 2,51", "10,40 kWh", "75%"."""
    m = _NUMBER.match(text.strip())
    if not m:
        return None
    eur, digits, unit = m.groups()
    if "," in digits:
        digits = digits.replace(".", "").replace(",", ".")
    elif re.fullmatch(r"-?\d{1,3}(\.\d{3})+", digits):
        digits = digits.replace(".", "")
    if digits.count(".") > 1:
        return None
    d = len(digits.split(".")[1]) if "." in digits else 0
    return (float(digits) if d else int(digits)), "EUR" if eur else unit, d


def _cell(each: dict[str, str]) -> Any:
    """A number as a number, a dash as null, the same text in every language as one text, else {nl, en, de}."""
    if each["nl"] in ("", "–"):
        return None
    n = number(each["nl"])
    if n:
        return n[0]
    return each["nl"] if len(set(each.values())) == 1 else dict(each)


def _column(key: str, names: dict[str, str], cells: list[str]) -> dict[str, Any]:
    found = [n for n in (number(c) for c in cells) if n]
    unit = found[0][1] if found else None
    if unit is None and found and "kWh" in names["nl"]:
        unit = "kWh"
    return {"id": key, "naam": names, "eenheid": unit, "decimalen": max(n[2] for n in found) if found else None}


_LABELS = {"label": {"nl": "Onderdeel", "en": "Item", "de": "Punkt"}, "waarde": {"nl": "Waarde", "en": "Value", "de": "Wert"},
           "eenheid": {"nl": "Eenheid", "en": "Unit", "de": "Einheit"}, "toelichting": {"nl": "Toelichting", "en": "Note", "de": "Erläuterung"},
           "onderwerp": {"nl": "Onderwerp", "en": "Subject", "de": "Thema"}, "status": {"nl": "Status", "en": "Status", "de": "Status"},
           "gemeten": {"nl": "Gemeten", "en": "Measured", "de": "Gemessen"}, "advies": {"nl": "Advies", "en": "Advice", "de": "Rat"}}


def _plain(key: str) -> dict[str, Any]:
    return {"id": key, "naam": _LABELS[key], "eenheid": None, "decimalen": None}


# two figures in one cell of the page become two columns, so each is a number
_PAIRS = ((re.compile(r"^([\d?.,]+) → ([\d?.,]+)%$"), ("%", "%"), ({"nl": "begin", "en": "start", "de": "Start"}, {"nl": "eind", "en": "end", "de": "Ende"})),
          (re.compile(r"^([\d.,]+) \(([\d.,]+) [^)]*\)$"), ("kWh", "kWh"), ({"nl": "", "en": "", "de": ""}, {"nl": "van de zon", "en": "from the sun", "de": "von der Sonne"})))


def _split(head: dict[str, list[str]], body: dict[str, list[list[str]]]) -> None:
    for j in reversed(range(len(head["nl"]))):
        for pattern, (unit, _), names in _PAIRS:
            if not any(pattern.match(r[j]) for r in body["nl"]):
                continue
            for lang in LANGS:
                name = head[lang][j]
                head[lang][j:j + 1] = [f"{name} {names[0][lang]}".strip(), f"{name} {names[1][lang]}"]
                for r in body[lang]:
                    r[j:j + 1] = _halves(pattern, unit, r[j])
            break


def _halves(pattern, unit: str, text: str) -> list[str]:
    m = pattern.match(text)
    if m:
        return ["–" if x == "?" else f"{x}{unit}" if unit == "%" else f"{x} {unit}" for x in m.groups()]
    return [text, "–"]


def parts(pages: dict[str, str]) -> list[dict[str, Any]]:
    """The parts from the report page in the three languages."""
    read = {lang: blocks_of(pages[lang]) for lang in LANGS}
    out: list[dict[str, Any]] = []
    for section, part_id in PARTS:
        nl = read["nl"].get(section)
        if not nl or any(len(read[lang].get(section) or []) != len(nl) for lang in LANGS):
            continue
        title, car, rows, tables = {lang: "" for lang in LANGS}, None, [], 0

        def add(kind: str, columns: list[dict[str, Any]], body: list[list[Any]], suffix: str = "") -> None:
            if not body:
                return
            name = {lang: title[lang] + (f" — {car}" if car else "") for lang in LANGS}
            key = part_id + suffix + (f"_{car_no}" if car else "")
            out.append({"id": key, "titel": name, "soort": kind, "kolommen": columns, "rijen": body[:MAX_ROWS], "totaal": None})

        def flush() -> None:
            if rows:
                kind = rows[0][0]
                if kind == "advies":
                    add("tabel", [_plain(k) for k in ("onderwerp", "status", "gemeten", "advies")], [r[1] for r in rows])
                else:
                    add("regels", [_plain(k) for k in ("label", "waarde", "eenheid", "toelichting")], [r[1] for r in rows])
                rows.clear()

        car_no = 0
        for i, (what, value) in enumerate(nl):
            each = {lang: read[lang][section][i][1] for lang in LANGS}
            if what == "h2":
                title = each
            elif what == "h3":
                flush()
                car, car_no, tables = value, car_no + 1, 0
            elif what in ("kv", "kpi"):
                if section == "car" and value[0] in OWN_VALUE:
                    continue
                n = number(value[1])
                note = _cell({lang: each[lang][2] for lang in LANGS}) if what == "kpi" and len(value) > 2 else None
                rows.append(("regels", [_cell({lang: each[lang][0] for lang in LANGS}), _cell({lang: each[lang][1] for lang in LANGS}), n[1] if n else None, note]))
            elif what == "advice":
                rows.append(("advies", [_cell({lang: each[lang][j] for lang in LANGS}) if j < len(value) else None for j in range(4)]))
            elif what == "table":
                flush()
                head = {lang: list(each[lang][0]) for lang in LANGS}
                body = {lang: [list(r) for r in each[lang][1]] for lang in LANGS}
                if section == "charges" and len(head["nl"]) < 6:  # the costs per day: ems.ev.laadprijs_dag has them
                    continue
                _split(head, body)
                columns = [_column(f"k{j}", {lang: head[lang][j] for lang in LANGS}, [r[j] for r in body["nl"] if j < len(r)]) for j in range(len(head["nl"]))]
                cells = [[_cell({lang: body[lang][r][j] for lang in LANGS}) for j in range(len(head["nl"]))] for r in range(len(body["nl"]))]
                tables += 1
                add("tabel", columns, cells, "" if tables == 1 else f"_{tables}")
        flush()
    return out


DEFINITION = {"ems": "ems.rapport.ev_control_pro", "domain": "rapport", "unit": "tijdstip", "cad": 6 * 3600, "cad_txt": "elke 6 uur, en direct bij een wijziging",
              "name": "EV-Control Pro EMS rapport", "about": "De stukken van het rapport als cijfers, uit dezelfde berekening als het rapport zelf. De waarde is het tijdstip waarop ze zijn gemaakt.",
              "extra": ["versie", "delen"]}
