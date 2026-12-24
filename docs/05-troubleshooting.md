# Troubleshooting

*[Nederlands](05-troubleshooting.nl.md) · [Deutsch](05-troubleshooting.de.md)*

| What you see | Why | What to do |
|---|---|---|
| **Contract screen grey** or all `hesc_contract_*` entities **unavailable** (fixed in 5.0.0) | On a clean install without old HESC settings the contract settings did not load. Now they are ready within a minute after start. | Update to 5.0.0 or newer, restart Home Assistant and wait a minute. |
| **Prices without mark-up** after a clean install (from 5.0.0) | The contract then starts with neutral values: the plain price, no mark-up. | Enter your own contract under **Settings → Contract and prices**. |
| **"Configuration error"** instead of cards, after a restart (fixed in 5.0.0) | After a restart the button row and the planning card were built twice, which failed. | Update to 5.0.0 or newer and restart. Still there: reload the page. In the app: **Settings → Companion app → Troubleshooting → Reset frontend cache** and close the app completely. |
| An **orange line** on the main screen, or a part with **not chosen yet**, **not found** or **gives no value** in *Check my installation* | A sensor was not chosen, or Home Assistant has no value for it. | Tap the line, or open **Settings → Check my installation** and tap **Solve**. Right after a restart some sensors come a little later; the line stays away for the first five minutes when you did choose the sensor. |
| **The contract cannot be changed** in EV-Control Pro | The contract comes from Batterijplan Pro. | Change it in Batterijplan Pro. With **Connect to EMS** off, your own contract in EV-Control Pro counts. |
| **The page Charge plan, Settings or Costs is gone** (from 5.1.0) | They are windows on the main screen now. | Tap the button in the row at the top. |
| **Charging from the home battery at night** | EV-Control Pro does not control the home battery. It only reads its level, power and size. | If your battery runs in zero-grid mode and its meter sees the charger, it helps up to its own power; the rest comes from the grid. This does not apply when Batterijplan Pro controls the battery: by default Pro then holds the battery back while the car is charging. |
| **No update seen coming from HESC 4.x** (fixed in 5.0.0) | The in-between versions had a lower number than 4.1.0, so the Marketplace did not offer them as an update. That is why numbering continues at 5.0.0. | Update to 5.0.0 in the Marketplace and restart. Do not remove the integration: your settings and history stay. |
| **EV-Control Pro calculates but switches nothing** | After installing it is in **shadow mode**. The main switch can also be off. | Finish the first start and switch on **Steer**. Check **EV-Control Pro on or off** under **Settings → Charging**. |
| **One car is not controlled** | **Steer this car** is off for that car. EV-Control Pro still plans. | Switch **Steer this car** on under **Settings → Charging**. |
| **Car does not charge on sun** | Shadow mode is on, or the switch **Charge on solar** is off. | Switch on **Steer** and, under **Settings → Charging**, **Charge on solar**. |
| **Car does not charge on sun**, with a home battery | More sun must be left today than the battery still needs, and the current forecast must reach the start threshold. There is a maximum per day, at least 30 minutes apart. | Under **Settings → Meter and solar** choose today's solar forecast and also *Expected power now*. Check the maximum per day under **Settings → Charging → Home battery and car (kickstart)**, and fill in your home battery completely. |
| **Charging started by hand** is not paused | Switching on by hand is respected until the car is unplugged or until the next planned quarter. | Nothing. |
| Notification that **pausing or resuming fails** | The charger did not carry out the command within 5 minutes. EV-Control Pro keeps trying. | Check the charger integration in Home Assistant. |
| **No planned quarter** right after a restart | Nothing starts until the prices up to the ready time are known. | The plan follows as soon as the prices are in. Otherwise check the price source under **Settings → Contract and prices**. |
| **Connect to EMS** with an **orange** or **red** dot, or "blocked" | A shared value is blocked, missing or gives an error, or no other SatScan app is found. Red: errors, nothing is shared. | Tap the dot: it says what is missing. Without another SatScan app orange is normal. If it said the contract settings are not loaded: update to 5.0.0 or newer. |
| **Energy contract of Batterijplan Pro — not shared yet** | **Connect to EMS** is off in Batterijplan Pro, or that app is older than 1.2.0. Your own contract counts. | Update Batterijplan Pro and switch on **Connect to EMS** there too. |
| **The Overview cannot find three switches** (fixed in 5.0.0) | On a new installation EV-Control Pro on/off and "EV-Control Pro controls this car" showed as off and could not be switched. | Update to 5.0.0 or newer and restart. |
| **"EV-Control Pro could not show the first start"** | Something went wrong while showing the first start. The text says what. | Set up under **Settings → Devices & services → EV-Control Pro → Configure** and report the text. |
| **"EV-Control Pro is not ready"** on your own dashboard | The integration is not added or Home Assistant has not restarted yet. | Install from the Marketplace, add the integration, restart and open the page again. |
| **Nothing of EV-Control Pro under Settings → Dashboards → Resources** | That is correct. The integration loads its own cards. | Do nothing; do not add a resource. |
| **Prices higher than before** | Prices are shown all-in, equal to your contract. Nothing is counted twice. | Nothing; check your contract if in doubt. |

Not solved? Open a report on [GitHub Issues](https://github.com/satscan1/ev-control-pro/issues), or ask on [Discord](https://discord.gg/eASY4eu7rF).
