# 05 · Troubleshooting

*[Back to the README](../README.md) · Nederlands: [05-troubleshooting.nl.md](05-troubleshooting.nl.md) · Deutsch: [05-troubleshooting.de.md](05-troubleshooting.de.md)*

Look for the heading that matches what you see. Points that were fixed in 5.0.0 are at the bottom.

## Prices without mark-up after a clean install (from 5.0.0)

**Why:** The contract then starts with neutral values: the plain price, no mark-up.

**What to do:** Enter your own contract under **Settings → Contract and prices**.

## An orange line on the main screen, or a part with not chosen yet, not found or gives no value in Check my installation

**Why:** A sensor was not chosen, or Home Assistant has no value for it.

**What to do:** Tap the line, or open **Settings → Check my installation** and tap **Solve**. Right after a restart some sensors come a little later; the line stays away for the first five minutes when you did choose the sensor.

## The contract cannot be changed in EV-Control Pro

**Why:** The contract comes from Batterijplan Pro.

**What to do:** Change it in Batterijplan Pro. With **Connect to EMS** off, your own contract in EV-Control Pro counts.

## The page Charge plan, Settings or Costs is gone (from 5.1.0)

**Why:** They are windows on the main screen now.

**What to do:** Tap the button in the row at the top.

## Charging from the home battery at night

**Why:** EV-Control Pro does not control the home battery. It only reads its level, power and size.

**What to do:** If your battery runs in zero-grid mode and its meter sees the charger, it helps up to its own power; the rest comes from the grid. This does not apply when Batterijplan Pro controls the battery: by default Pro then holds the battery back while the car is charging.

## EV-Control Pro calculates but switches nothing

**Why:** After installing it is in **shadow mode**. The main switch can also be off.

**What to do:** Finish the first start and switch on **Steer**. Check **EV-Control Pro on or off** under **Settings → Charging**.

## One car is not controlled

**Why:** **Steer this car** is off for that car. EV-Control Pro still plans.

**What to do:** Switch **Steer this car** on under **Settings → Charging**.

## Car does not charge on sun

**Why:** Shadow mode is on, or the switch **Charge on solar** is off.

**What to do:** Switch on **Steer** and, under **Settings → Charging**, **Charge on solar**.

## Car does not charge on sun, with a home battery

**Why:** More sun must be left today than the battery still needs, and the current forecast must reach the start threshold. There is a maximum per day, at least 30 minutes apart.

**What to do:** Under **Settings → Meter and solar** choose today's solar forecast and also *Expected power now*. Check the maximum per day under **Settings → Charging → Home battery and car (kickstart)**, and fill in your home battery completely.

## Charging started by hand is not paused

**Why:** Switching on by hand is respected until the car is unplugged or until the next planned quarter.

**What to do:** Nothing.

## Notification that pausing or resuming fails

**Why:** The charger did not carry out the command within 5 minutes. EV-Control Pro keeps trying.

**What to do:** Check the charger integration in Home Assistant.

## No planned quarter right after a restart

**Why:** Nothing starts until the prices up to the ready time are known.

**What to do:** The plan follows as soon as the prices are in. Otherwise check the price source under **Settings → Contract and prices**.

## Connect to EMS with an orange or red dot, or "blocked"

**Why:** A shared value is blocked, missing or gives an error, or no other SatScan app is found. Red: errors, nothing is shared.

**What to do:** Tap the dot: it says what is missing. Without another SatScan app orange is normal. If it said the contract settings are not loaded: update to 5.0.0 or newer.

## Energy contract of Batterijplan Pro — not shared yet

**Why:** **Connect to EMS** is off in Batterijplan Pro, or that app is older than 1.2.0. Your own contract counts.

**What to do:** Update Batterijplan Pro and switch on **Connect to EMS** there too.

## "EV-Control Pro could not show the first start"

**Why:** Something went wrong while showing the first start. The text says what.

**What to do:** Set up under **Settings → Devices & services → EV-Control Pro → Configure** and report the text.

## "EV-Control Pro is not ready" on your own dashboard

**Why:** The integration is not added or Home Assistant has not restarted yet.

**What to do:** Install from the Marketplace, add the integration, restart and open the page again.

## Nothing of EV-Control Pro under Settings → Dashboards → Resources

**Why:** That is correct. The integration loads its own cards.

**What to do:** Do nothing; do not add a resource.

## Prices higher than before

**Why:** Prices are shown all-in, equal to your contract. Nothing is counted twice.

**What to do:** Nothing; check your contract if in doubt.

## Contract screen grey or all `hesc_contract_*` entities unavailable (fixed in 5.0.0)

**Why:** On a clean install without old HESC settings the contract settings did not load. Now they are ready within a minute after start.

**What to do:** Update to 5.0.0 or newer, restart Home Assistant and wait a minute.

## "Configuration error" instead of cards, after a restart (fixed in 5.0.0)

**Why:** After a restart the button row and the planning card were built twice, which failed.

**What to do:** Update to 5.0.0 or newer and restart. Still there: reload the page. In the app: **Settings → Companion app → Troubleshooting → Reset frontend cache** and close the app completely.

## No update seen coming from HESC 4.x (fixed in 5.0.0)

**Why:** The in-between versions had a lower number than 4.1.0, so the Marketplace did not offer them as an update. That is why numbering continues at 5.0.0.

**What to do:** Update to 5.0.0 in the Marketplace and restart. Do not remove the integration: your settings and history stay.

## The Overview cannot find three switches (fixed in 5.0.0)

**Why:** On a new installation EV-Control Pro on/off and "EV-Control Pro controls this car" showed as off and could not be switched.

**What to do:** Update to 5.0.0 or newer and restart.

## It still does not work

Open a report on [GitHub Issues](https://github.com/satscan1/ev-control-pro/issues), or ask on [Discord](https://discord.gg/eASY4eu7rF). Mention which version you use and what the screen shows. Read a report or screenshot first, so it holds nothing you do not want to share.

Next: [06 · Frequently asked questions](06-faq.md)
