<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/logo.png" width="200" alt="EV-Control Pro"></p>

<p align="center"><a href="https://github.com/satscan1/ev-control-pro/releases"><img src="https://img.shields.io/github/v/release/satscan1/ev-control-pro" alt="Release"></a> <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://img.shields.io/badge/Marketplace-Default-41BDF5.svg" alt="Marketplace"></a> <a href="https://github.com/satscan1/ev-control-pro"><img src="https://img.shields.io/github/stars/satscan1/ev-control-pro?style=flat&logo=github" alt="Stars"></a> <a href="https://ko-fi.com/satscan"><img src="https://img.shields.io/badge/Ko--fi-satscan-FF5E5B?logo=kofi&logoColor=white" alt="Support me on Ko-fi"></a></p>

# EV-Control Pro

*Smart EV Charging Management. Set your plan. Plug in. EV-Control Pro takes care of the rest.*

*Nederlands: [README.nl.md](README.nl.md) · Deutsch: [README.de.md](README.de.md)*

*Version 5.2.2*

EV-Control Pro charges your electric car with your own solar power as much as it can, and from the grid at the cheapest moments when the sun is not enough. EV-Control Pro is the successor of HESC: easier to set up, with its own panel in Home Assistant and with **two cars and two chargers**.

✨ **[What makes EV-Control Pro so special?](docs/why-ev-control-pro.md)** Read the six features →

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/infographic-en.webp" width="95%" alt="EV-Control Pro at a glance"></p>

## What EV-Control Pro does

- **Ready on time.** You choose when and how full; EV-Control Pro makes sure the car gets there.
- **As cheap as possible.** Your own sun first, then the cheapest quarters from the grid.
- **One or two cars.** With one or two chargers, also of different brands.
- **Set it once.** You set your week; another time, a day off or a holiday is always possible.
- **Checks the charger.** If a command does not work, it tries again and you get a message.
- **Honest costs.** What charging cost, from sun and from the grid, per car and per period.
- **Works together.** With "Connect to EMS" it shares its data with your other SatScan apps.
- **Three languages.** English, Dutch and German.

## What you see

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/overview-numbered-en.webp" width="95%" alt="EV-Control Pro: the main screen with numbers"></p>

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

The explanation per screen is in [02 · The screen](docs/02-screen.md).

**Other screens**

Planning, Costs, Solar forecast, Settings and Report, with sample figures and invented cars.

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/en/02-planning-car-1.webp" width="48%" alt="Planning of the blue car"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/en/04-costs.webp" width="48%" alt="Costs"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/en/05-solar-forecast.webp" width="48%" alt="Solar forecast"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/en/06-settings.webp" width="48%" alt="Settings"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/en/07-report.webp" width="48%" alt="Report"></p>

## New in 5.2.2

🎆 **Happy New Year!** Version 5.2.2 is called "Backbone": on time and charged.

- **More shared per car.** With "Connect to EMS" on, EV-Control Pro shares per car how full it is, what it did and what it will do.
- **A calmer chart.** The bars now only show when each car charges.
- **Dark blue at once.** The dashboard opens without a black moment first.

All changes are in the [CHANGELOG](CHANGELOG.md) and the [release notes of 5.2.2](docs/release-notes-5.2.2.md).

## What you need

| | What |
|---|---|
| Home Assistant | 2026.10.1 or newer |
| Charger | A charger that is already in Home Assistant: Wallbox, Peblar, Alfen, go-e, Wattpilot, SMA, evcc, Ohme, Zappi or Easee. Another brand you set up by hand. |
| Car | One or two. If your car does not pass on its battery level, you fill it in yourself. |
| Solar panels | Optional |
| Home battery | Optional |

## Installation

<p align="center"><a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open EV-Control Pro in the Marketplace"></a></p>

1. From Home Assistant 2026.11: **Settings → Marketplace**, search for **EV-Control Pro** and install it. (Not found? **Add from link** → `satscan1/ev-control-pro`.) Restart Home Assistant.
2. *Settings → Devices & services → Add integration → EV-Control Pro*.
3. One question: **Install EV-Control Pro?** With HESC v3 installed you can also take over v3's settings.
4. **EV-Control Pro** appears in the sidebar. The first start begins there.

After installing, EV-Control Pro is in **shadow mode**: it calculates and shows what it would do, but switches nothing. Shadow mode can only be switched off once the first start is done.

More explanation, also about the first start: [01 · Installation](docs/01-installation.md).

## Documentation

| | |
|---|---|
| [What makes EV-Control Pro so special?](docs/why-ev-control-pro.md) | The six features |
| [01 · Installation](docs/01-installation.md) | What you need, installing and the first start |
| [02 · The screen](docs/02-screen.md) | What each screen shows and what you do |
| [03 · How it works](docs/03-how-it-works.md) | How the plan chooses: sun, prices, home battery and charger |
| [04 · Maintenance and updating](docs/04-maintenance.md) | Updating, adding or removing a car or charger, backup |
| [05 · Troubleshooting](docs/05-troubleshooting.md) | When something does not work or is not right |
| [06 · Frequently asked questions](docs/06-faq.md) | Short answers and common situations |

## Questions and problems

Seeing something odd? First look at [Troubleshooting](docs/05-troubleshooting.md).

Open an issue on [GitHub Issues](https://github.com/satscan1/ev-control-pro/issues), or ask on [Discord](https://discord.gg/eASY4eu7rF). In the dashboard the button **Report something** (bug, wish or new device) and the button **Discord** next to it take you there.

## Support this project

Find EV-Control Pro useful? Give it a ⭐ on GitHub, so others can find it too.

Want to do a little more? Support me on [Ko-fi](https://ko-fi.com/satscan).

## License

Code: [GPL-3.0](LICENSE). Logo and pictures: see [LICENSE-ICONS.md](LICENSE-ICONS.md).
