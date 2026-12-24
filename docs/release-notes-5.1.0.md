<!-- Release title: v5.1.0 — Station to Station -->

## 🏠🧭 One layout. Every project. Welcome to SatScan's home.

**EV-Control Pro · v5.1.0 · release**

> ### 🚉 Station to Station: from plugging in to ready to leave, with the car first
> A new main screen, new settings, a new guide and a new report. How your charger is switched stays the same, and so do your settings, entities and history.

| 🚗 **The car first** | The main screen shows the price now, what the planned charging costs, the battery now and the goal, with a button for each car. If something is missing, one line says what and takes you there. |
|---|---|
| 🧩 **Settings in nine tiles** | Every setting has one place, with an explanation. Search by name, and undo a change with one tap. |
| ✅ **Check my installation** | See per part what EV-Control Pro reads now. The button Solve takes you to the right setting. |
| 📖 **A new guide** | Planning, sun, prices, home battery and common situations, with examples, in English, Dutch and German. |
| 📊 **The report starts with your car** | How the car is doing now, the charge plan, the charging sessions, the costs per day and the charger. |
| 📅 **Ready for 2027** | The energy tax follows your country and the year, and the supplier list has the amounts from 1 January 2027. |

✨ New: [What makes EV-Control Pro so special?](https://github.com/satscan1/ev-control-pro/blob/main/docs/why-ev-control-pro.md) Read the six features.

### 🔗 Batterijplan Pro and your contract
With "Connect to EMS" on in both apps and Batterijplan Pro 1.2.0 or newer, EV-Control Pro takes over the energy contract of Batterijplan Pro. From this version you change that contract in Batterijplan Pro only; in EV-Control Pro you can read it. If Batterijplan Pro shares nothing, your own contract in EV-Control Pro counts, starting with the values it took over last.

### 🗓️ Planning
- If there is still enough time after tomorrow's prices come in, the plan is made with the real prices. The main screen says until when. If there is not enough time, EV-Control Pro plans at once.
- Two cars on one charger: the main screen says between which times to move the cable. After that the car that is plugged in plans for itself at once.
- "This time only" and "Skip" stand on their own day in the coming week and the calendar.

### 🔔 Messages
- Warnings per kind: choose which warnings your phone gets. Everything is on by default.
- Report something: a bug, a wish or a new device. You see beforehand what goes along and you send it yourself.

### 🔧 Fixes
- Tomorrow's prices stay when the price source gives no prices for today.
- The solar forecast is no longer called missing with Forecast.Solar, Open-Meteo or a light sensor.
- In English and German, the solar forecast chart stayed empty when the name of the forecast sensor has a Dutch word in it.
- Supplier, kind of contract, bonus hours and the Belgian region are saved when you tap them on the contract screen.
- "Pause refused" only appears when the charger really refuses. While it is still busy pausing, the text says so.
- No "not chosen yet" while Home Assistant starts.

**In the Netherlands? Update before 1 January 2027, so the prices follow the new rules from day one.**
**Everything working fine and not in the Netherlands? Then there is no need to update right away.**

### ⬆ Updating
1. Update EV-Control Pro in the Marketplace.
2. Restart Home Assistant.
3. Still seeing the old screen? Reload the page, or close the app completely and open it again.

The pages Charge plan, Settings and Costs are now windows on the main screen; an old bookmark opens the main screen. Your settings, entities and history stay as they are.

*Facts, only facts matter.* 🔋
