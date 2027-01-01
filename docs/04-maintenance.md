# 04 · Maintenance and updating

*[Back to the README](../README.md) · Nederlands: [04-maintenance.nl.md](04-maintenance.nl.md) · Deutsch: [04-maintenance.de.md](04-maintenance.de.md)*

## What do you do yourself?

Not much. You do two things:

- **Plug in** when you get home.
- **Make sure your planning is right** for the time you leave.

EV-Control Pro does the rest. It looks for the cheapest way to get your car full enough in time. First with sun. Then with the cheapest quarters from the grid. A safety net makes sure the car is ready on time.

**Example.** You get home at 18:00. The battery is at 40%. You want 80% at 07:30 tomorrow. You plug in and have dinner. Tonight the car charges in the cheapest quarters.

**You set this once:**

- **Settings › Car and charger › Battery size and full at**: how big the battery is and when the car counts as full. Standard 60 kWh and 80%.
- **Settings › Contract and prices**: your energy contract. With it the app counts with the price you really pay.
- **Settings › Notifications › Which phones**: where the notifications go.

EV-Control Pro measures the charging power itself. If something is not right, tap **Check my installation** in **Settings**. It shows per part what is missing.

**Just want to watch first?** Switch **Steer** off at the top. EV-Control Pro then keeps working out and planning, but does not touch your charger.

## Updating

Update EV-Control Pro in the Marketplace and then restart Home Assistant. If you still see the old screen, refresh the page, or close the app and open it again. Your settings and history stay.

What changes in each version is in the [CHANGELOG](../CHANGELOG.md).

## Adding or removing a car or charger

Adding and removing is done in *Settings › Car and charger › Add or take away cars and chargers*:
- **+ Add car** — a second car, on the same charger or with its own.
- **+ Add charger** — when two cars share one charger, car 2 gets its own charger.
- **Remove** — only car 2 and charger 2. EV-Control Pro first shows what will go and asks for confirmation. Charging costs and history are not deleted but kept.

## Backup

You make a back-up at **Settings › System › Make and put back a back-up**. There are three kinds: full (in `/config/hesc_backup/`), anonymous to share, or short for a bug report.

## Coming from HESC

EV-Control Pro is the successor of HESC. With HESC v3 you can take over the settings of v3 when you add EV-Control Pro. With HESC 4.x, just update in the Marketplace and do not remove the integration.

## Removing

If you want to keep your settings, make a back-up first. Then remove the integration under Settings, Devices & services, and remove EV-Control Pro in the Marketplace. Restart Home Assistant.

Next: [05 · Troubleshooting](05-troubleshooting.md)
