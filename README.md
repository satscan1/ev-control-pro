<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/hesc-v4-logo.png" width="160" alt="EV-Control Pro"></p>

<p align="center"><a href="https://github.com/satscan1/ev-control-pro/releases"><img src="https://img.shields.io/github/v/release/satscan1/ev-control-pro?include_prereleases" alt="Release"></a> <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://img.shields.io/badge/Marketplace-Default-41BDF5.svg" alt="Marketplace"></a> <a href="https://github.com/satscan1/ev-control-pro"><img src="https://img.shields.io/github/stars/satscan1/ev-control-pro?style=flat&logo=github" alt="Stars"></a> <a href="https://ko-fi.com/satscan"><img src="https://img.shields.io/badge/Ko--fi-satscan-FF5E5B?logo=kofi&logoColor=white" alt="Support me on Ko-fi"></a></p>

<p align="center"><a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open EV-Control Pro in the Marketplace"></a></p>

# EV-Control Pro — Smart EV Charging Management

*Set your plan. Plug in. EV-Control Pro takes care of the rest.*

*Nederlands: [README.nl.md](README.nl.md) · Deutsch: [README.de.md](README.de.md)*

EV-Control Pro charges your electric car with your own solar power as much as it can, and from the grid at
the cheapest moments when the sun is not enough. EV-Control Pro is the successor of HESC: easier to set
up, with its own panel in Home Assistant and with **two cars and two chargers**.

✨ **[What makes EV-Control Pro so special?](docs/why-ev-control-pro.md)** Read the six features →

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/infographic-en.png" width="100%" alt="EV-Control Pro at a glance"></p>

> 🎆 **Happy New Year!** · **New in 5.2.2 "Backbone": on time and charged.** With "Connect to EMS" on, EV-Control Pro shares per car how full it is, what it did and what it will do. The chart is calmer and the dashboard opens in dark blue at once. Everything that is new is in the [CHANGELOG](CHANGELOG.md).

The panel follows the language of your Home Assistant profile: Dutch, German, and English for every other language.

<p align="center"><img src="docs/images/v4/en/en-01-overview-uitleg.png" width="95%" alt="EV-Control Pro: the main screen with numbers"></p>

The amounts in the picture are sample figures.

1. **Steer**: EV-Control Pro controls the charger, or only watches.
2. **Connect to EMS**: link with your other apps.
3. **Buttons**: planning per car, Costs, Solar forecast, Settings, Report, Guide, Report something and Discord.
4. **Per car**: when it charges, from what to what percentage, what it costs and whether it is plugged in.
5. **Price now**: the price of this quarter or hour, all-in, and below it what the planned charging costs per kWh on average.
6. **Expected charging costs together**: what the planned charging costs, with the amount per car below it.
7. **Battery now → goal**: each car's charge level now and where it is going.
8. **Chart**: electricity price, each car's battery and the solar forecast, from now until tomorrow.
9. **Bars below the chart**: per quarter when each car charges.
10. **Coming week**: per car the departure time and desired charge level per day.

Is something missing? Then a line appears above the chart with what it is. Tap it to solve it.

With the experiment **Car from home battery** on, there is an extra button at the top right: what Batterijplan Pro releases from the home battery for the car tonight, and when the car charges from it. Off by default; switch it on in *Settings › Experiments*.

## Contents

1. [Install](#1-install)
2. [The first start](#2-the-first-start)
3. [What EV-Control Pro finds and what you fill in](#3-what-ev-control-pro-finds-and-what-you-fill-in)
4. [One or two cars, one or two chargers](#4-one-or-two-cars-one-or-two-chargers)
5. [The panel](#5-the-panel)
6. [Planning](#6-planning)
7. [Settings](#7-settings)
8. [EV-Control Pro on, off and shadow](#8-ev-control-pro-on-off-and-shadow)
9. [Costs, solar forecast and report](#9-costs-solar-forecast-and-report)
10. [Charger control, energy contract and EMS](#10-charger-control-energy-contract-and-ems)
11. [Not ready yet](#not-ready-yet)
12. [Troubleshooting](docs/05-troubleshooting.md)

## 1. Install

1. From Home Assistant 2026.11: **Settings → Marketplace**, search for **EV-Control Pro** and install it. (Not found? **Add from link** → `satscan1/ev-control-pro`.) Restart Home Assistant.
2. *Settings → Devices & services → Add integration → EV-Control Pro*.
3. One question: **Install EV-Control Pro?** With HESC v3 installed you can also take over v3's settings.
4. **EV-Control Pro** appears in the sidebar. The first start begins there.

After installing, EV-Control Pro is in **shadow mode**: it calculates and shows what it would do, but switches
nothing. Shadow mode can only be switched off once the first start is done.

## 2. The first start

The first start asks a few things first, and after that only what EV-Control Pro did not find itself.

1. **How do you charge at home?** One car · two cars on one charger · two cars, each with its own charger.
2. **Your house.** Connection (1 or 3 phases, amps), load balancer, solar panels, dynamic prices, and
   the confirmation that your installation can take the charging.
3. **Charger.** Pick the brand. With two chargers of the same brand you choose which is which.
4. **Car.** Name, colour and battery capacity (the latter only when the car does not report it).
5. **What EV-Control Pro did not find.** For example the battery-level sensor or the prices.

With a Wallbox and one car this is about 9 taps.

## 3. What EV-Control Pro finds and what you fill in

| Part | Plug and play | You fill in |
|---|---|---|
| Charger | Wallbox, Peblar, Alfen, go-e, Wattpilot, SMA, evcc, Ohme | Zappi and Easee ask a little more; *Other* all by hand |
| Solar power, smart meter | usually found; EV-Control Pro makes a **suggestion** | when the suggestion is wrong |
| Solar forecast | Solcast and other forecasts are found | — |
| Prices | Grid Clock, EnergyZero/ANWB, EasyEnergy, Tibber, Nord Pool, EPEX Spot, ENTSO-e, Energi Data Service, Octopus Energy, Amber, Zonneplan, PVPC, OMIE | *Price list in a sensor*: pick the sensor |
| Battery capacity | when the car reports it | otherwise you type it |
| Home battery | EV-Control Pro makes a suggestion | always your choice (per battery, or one total sensor) |
| Weather station | — | switch it on yourself and pick the sensor |

Every setting has a small **(i)** with one or two sentences of explanation.

## 4. One or two cars, one or two chargers

- **One car, one charger.** The usual case.
- **Two cars, one charger.** EV-Control Pro plans both cars: the first before the time you move the cable,
  the other after. The overview says when to swap; a reminder on your phone is possible
  (*Settings › Car and charger › Move the cable at the latest at*).
- **Two cars, two chargers.** Each car has its own charger; same brand or different.

Adding and removing is done in *Settings › Car and charger › Add or take away cars and chargers*:
- **+ Add car** — a second car, on the same charger or with its own.
- **+ Add charger** — when two cars share one charger, car 2 gets its own charger.
- **Remove** — only car 2 and charger 2. EV-Control Pro first shows what will go and asks for
  confirmation. Charging costs and history are not deleted but kept.

## 5. The panel

At the top a row of buttons: **Steer**, **Connect to EMS**, the planning per car, **Costs**,
**Solar forecast**, **Settings**, **Report**, **Guide**, **Report something** and **Discord**. Every button opens a window on the main screen.

**Today and tomorrow** — on the left a short letter per car (when it charges, from sun or grid, to what
% and what it costs), on the right the chart with solar forecast, price and the charging moments per car.
**Coming week** — per car the next seven days; tap a car or a day to open its planning.

![Overview](docs/images/v4/en/en-01-overview.png)

## 6. Planning

![Planning of the blue car](docs/images/v4/en/en-02-planning-car-1.png)
![Planning of the red car](docs/images/v4/en/en-02-planning-car-2.png)

- **Rhythm** — a standard ready time and battery %, per weekday on or off, or with its own time or %.
- **This time only** — skip the next time, or another time or %.
- **Calendar** — single days off or extra, and a vacation (drag from the first to the last day). Double tap a day to give an extra day its own time or battery %. On a phone: **+ Holiday**, then tap the first and the last day.
- **Charge now to** — choose a percentage and charge at once, whatever the sun and the price.
- **Battery level now** — fill in the level yourself when the car cannot pass it on.
- **Reminder: plug in the car** — a reminder when the car is not plugged in in the evening.

**Charge now is protected.** The arrows only choose the goal. EV-Control Pro charges from the grid only after
you tap **Charge now to** and confirm it with **Start**. Stopping is always possible.

## 7. Settings

Nine tiles; tap a tile to open it:

- **Car and charger** — name and colour, battery size, charge level, type of charger and its sensors. Here you also add or take away a car or a charger.
- **Charging** — EV-Control Pro on or off, Steer or Shadow, per car whether EV-Control Pro controls it, charge on solar, cheap moments, minimum charge and home battery and car (kickstart).
- **Contract and prices** — supplier, kind of contract, feed-in, price source, VAT and energy tax.
- **Meter and solar** — smart meter, solar panels, solar forecast, HPVC and your own weather station.
- **House connection** — main fuse, load balancer and the most the charger may take.
- **Home battery** — charge level, power and size.
- **Notifications** — which phones, reminders, the daily update and warnings per kind.
- **System** — Connect to EMS, back-up, go through the first start again and the colours.
- **Experiments** — new features to try, off by default.

**Search** at the top finds a setting by its name or by another word for it. **Check my installation** shows per part what EV-Control Pro reads now, with a button **Solve** when something is missing. What you rarely need is behind *More*. A change is saved at once and can be undone.

**Picking sensors.** Tap a sensor field: you get a short list, with the current choice and EV-Control Pro's
**suggestion** on top. After OK, EV-Control Pro saves it at once. The modes of your charger for *charging on sun* and *no car* are ticked.

![Settings as tiles](docs/images/v4/en/en-16-settings.png)

## 8. EV-Control Pro on, off and shadow

| Switch | What it does |
|---|---|
| **EV-Control Pro on or off** (*Settings › Charging*) | Main switch. Off = EV-Control Pro does nothing. |
| **Steer or Shadow** (*Settings › Charging* and the switch *Steer* at the top) | Shadow = EV-Control Pro calculates and shows what it would do, but controls nothing. |
| **Steer this car** (*Settings › Charging*, per car) | Off = EV-Control Pro still plans for that car, but does not control that car and its own charger. Another car carries on. |

## 9. Costs, solar forecast and report

- **Costs** — what charging cost, per day, week, month, quarter and year, from sun and from the grid; with two cars per car. The month is shown as a calendar. The value of the sun is the feed-in price of your energy contract. Charging outside the plan counts too. **Export to spreadsheet (CSV)** downloads the period you see.
- **Solar forecast** — expected sun against actual, and when the car can charge on solar power.
- **Report** — first your car: how it is doing now, the charge plan, the charging sessions, the costs per day and the charger. Then how charging on sun went, per day, with advice.
- **Report something** — a bug, a wish or a new device. You see beforehand what goes along, and you send it yourself.
- **Keep or share a back-up** (*Settings › System*) — full (in `/config/hesc_backup/`), anonymous to share, or short for a bug report.

![Costs](docs/images/v4/en/en-15-costs.png)
![Solar forecast](docs/images/v4/en/en-04-solar-forecast.png)
![Report](docs/images/v4/en/en-13-report.png)

## 10. Charger control, energy contract and EMS

**Charger control.** With a start/stop switch and a solar mode, EV-Control Pro switches both in a fixed order: solar mode first, then start; solar mode off, then pause. Charging from the grid runs with the solar mode off, at night at full current. Outside charging by EV-Control Pro the charger is paused. Switching it on by hand is respected until the car is unplugged or the next planned quarter. A pause or resume that does not work is retried and reported on your phone.

**Charging on sun** with such a charger is released by EV-Control Pro; the Kickstart switch is not needed for it. The switch *Charge on solar* (on by default) turns it off; the plan then counts no sun. With a home battery: when the sun left today is more than the home battery still needs and the forecast for now reaches the start threshold (*Settings › Charging › Start thresholds for solar*); at most as many releases a day as you set at *Home battery and car (kickstart)* (default 1). Without a home battery (no sensors and no size set): as soon as that forecast reaches the start threshold, with no daily maximum. There are always 30 minutes between two releases. Without any solar forecast (all forecast fields empty) and without a home battery, EV-Control Pro goes by the measured solar power, or by the irradiance of your weather station. With a home battery the forecast for today is needed. If you chose a forecast for today, choose *Expected power now* too (*Settings › Meter and solar*).

**Energy contract** (*Settings › Contract and prices*): dynamic or fixed, supplier profiles and feed-in rules. All prices in planning and costs are what you really pay. With Batterijplan Pro and the EMS connection on both, you enter and change the contract in Batterijplan Pro only; EV-Control Pro shows it.

**Connect to EMS** (off by default) shares with other SatScan apps, per car, the charge state, whether it is plugged in, the last 24 hours, the charge plan and the coming week, and also the energy still needed, value of charging now, price per day, price forecast, open messages, the check of your installation and the report. It works directly between the apps; no extra app is needed. The switch sits in the button row next to *Steer*. Its dot shows whether sharing works (grey off, green all fine, orange something blocked or no other SatScan app found, red nothing shared); hover over the switch or tap the dot for the explanation. Turning it off asks for confirmation.

![Connect to EMS](docs/images/v4/en/en-17-ems-connection.png)

## Not ready yet

- In English and German some texts may still need polishing; names of your own devices come from Home Assistant.

Screenshots: test board with demo data (invented cars, prices and charging history). Also in
[Dutch](docs/images/v4/nl/) and [German](docs/images/v4/de/).

## Questions and problems

Seeing something odd? First look at [Troubleshooting](docs/05-troubleshooting.md). 

Open an issue on [GitHub Issues](https://github.com/satscan1/ev-control-pro/issues), or ask on [Discord](https://discord.gg/eASY4eu7rF). In the dashboard the button **Report something** (bug, wish or new device) and the button **Discord** next to it take you there.

## Support this project

Find EV-Control Pro useful? Give it a ⭐ on GitHub, so others can find it too.

Want to do a little more? Support me on [Ko-fi](https://ko-fi.com/satscan).

## License

[GPL-3.0](LICENSE)
