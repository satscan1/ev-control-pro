"""Contract rules of Batterijplan Pro, copied 1-to-1 into HESC.

Every SatScan app that works with prices has the full contract logic itself,
so it keeps working on its own; Batterijplan Pro is the example and the yardstick. The code in these files is
a copy of Pro's modules without Home Assistant code. Never change the code here: change it
in Batterijplan Pro and copy it again, then update the fields below. CONTRACT_RULES_HASH can be compared
between the apps to see whether they calculate the same way.

One exception, to be kept when copying again: FRONTEND_URL and CARD_FILE in const.py name HESC's own
folder and card file. const.py is not part of the rules hash.

Leveranciers.py, prices.py and tijd.py have the same rules as those of Batterijplan Pro (the rules of 2027). The other files stay
as copied: later changes in them have nothing to do with the price EV-Control Pro calculates.
"""

SOURCE = "batterijplan_pro 1.2.1"
FILES = ("contractmodel", "leveranciers", "daluren", "prices", "pricesrc", "sunlight")
CONTRACT_RULES_HASH = "cc2e7a5b1832"
# Setting definitions and constants of Pro, used for HESC's contract entities and contract screen
# (shared codebase); not part of the rules hash.
SCREEN_FILES = ("settings", "const")
