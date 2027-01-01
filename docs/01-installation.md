# 01 · Installation

*[Back to the README](../README.md) · Nederlands: [01-installation.nl.md](01-installation.nl.md) · Deutsch: [01-installation.de.md](01-installation.de.md)*

## What you need

| | What |
|---|---|
| Home Assistant | 2026.10.1 or newer |
| Charger | A charger that is already in Home Assistant: Wallbox, Peblar, Alfen, go-e, Wattpilot, SMA, evcc, Ohme, Zappi or Easee. Another brand you set up by hand. |
| Car | One or two. If your car does not pass on its battery level, you fill it in yourself. |
| Solar panels | Optional |
| Home battery | Optional |

## Installation

1. From Home Assistant 2026.11: **Settings → Marketplace**, search for **EV-Control Pro** and install it. (Not found? **Add from link** → `satscan1/ev-control-pro`.) Restart Home Assistant.
2. *Settings → Devices & services → Add integration → EV-Control Pro*.
3. One question: **Install EV-Control Pro?** With HESC v3 installed you can also take over v3's settings.
4. **EV-Control Pro** appears in the sidebar. The first start begins there.

After installing, EV-Control Pro is in **shadow mode**: it calculates and shows what it would do, but switches nothing. Shadow mode can only be switched off once the first start is done.

## The first start

The first start asks a few things first, and after that only what EV-Control Pro did not find itself.

1. **How do you charge at home?** One car · two cars on one charger · two cars, each with its own charger.
2. **Your house.** Connection (1 or 3 phases, amps), load balancer, solar panels, dynamic prices, and the confirmation that your installation can take the charging.
3. **Charger.** Pick the brand. With two chargers of the same brand you choose which is which.
4. **Car.** Name, colour and battery capacity (the latter only when the car does not report it).
5. **What EV-Control Pro did not find.** For example the battery-level sensor or the prices.

With a Wallbox and one car this is about 9 taps.

## What EV-Control Pro finds and what you fill in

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

## One or two cars, one or two chargers

- **One car, one charger.** The usual case.
- **Two cars, one charger.** EV-Control Pro plans both cars: the first before the time you move the cable, the other after. The overview says when to swap; a reminder on your phone is possible (*Settings › Car and charger › Move the cable at the latest at*).
- **Two cars, two chargers.** Each car has its own charger; same brand or different.

Adding or removing a car or charger: see [04 · Maintenance and updating](04-maintenance.md).

Next: [02 · The screen](02-screen.md)
