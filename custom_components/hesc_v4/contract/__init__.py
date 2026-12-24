"""Contract rules of Batterijplan Pro, copied 1-to-1 into HESC.

Koppelstandaard 4a: every SatScan app that works with prices has the full contract logic itself,
so it keeps working on its own; Batterijplan Pro is the example and the yardstick. These files are
an UNCHANGED copy of Pro's modules without Home Assistant code. Never edit them here: change them
in Batterijplan Pro and copy them again, then update the fields below. CONTRACT_RULES_HASH can be compared
between the apps to see whether they calculate the same way.

One exception, to be kept when copying again: FRONTEND_URL and CARD_FILE in const.py name HESC's own
folder and card file (decision 30-11-2026). const.py is not part of the rules hash.

23-12-2026: leveranciers.py, prices.py and tijd.py are the files of Batterijplan Pro 1.2.1 (the rules of 2027). The other files stay
as copied on 24-11-2026: what changed in them since then has nothing to do with the price EV-Control Pro calculates.
"""

SOURCE = "batterijplan_pro 1.2.1"
SOURCE_COMMIT = "eaea0f09"
COPIED = "2026-12-23"
FILES = ("contractmodel", "leveranciers", "daluren", "prices", "pricesrc", "sunlight")
CONTRACT_RULES_HASH = "cc2e7a5b1832"
# Setting definitions and constants of Pro, used for HESC's contract entities and contract screen
# (shared codebase); not part of the rules hash.
SCREEN_FILES = ("settings", "const")
