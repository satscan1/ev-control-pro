# 02 · The screen

*[Back to the README](../README.md) · Nederlands: [02-screen.nl.md](02-screen.nl.md) · Deutsch: [02-screen.de.md](02-screen.de.md)*

The amounts in the picture are sample figures.

The panel follows the language of your Home Assistant profile: Dutch, German, and English for every other language. Names of your own devices come from Home Assistant.

## Main screen

<p align="center"><img src="images/overview-numbered-en.webp" width="95%" alt="EV-Control Pro: the main screen with numbers"></p>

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

At the top a row of buttons: **Steer**, **Connect to EMS**, the planning per car, **Costs**, **Solar forecast**, **Settings**, **Report**, **Guide**, **Report something** and **Discord**. Every button opens a window on the main screen.

**Today and tomorrow** — on the left a short letter per car (when it charges, from sun or grid, to what % and what it costs), on the right the chart with solar forecast, price and the charging moments per car. **Coming week** — per car the next seven days; tap a car or a day to open its planning.

<p align="center"><img src="screenshots/en/01-overview.webp" width="95%" alt="Overview"></p>

## Planning

<p align="center"><img src="screenshots/en/02-planning-car-1.webp" width="95%" alt="Planning of the blue car"></p>

<p align="center"><img src="screenshots/en/03-planning-car-2.webp" width="95%" alt="Planning of the red car"></p>

- **Rhythm** — a standard ready time and battery %, per weekday on or off, or with its own time or %.
- **This time only** — skip the next time, or another time or %.
- **Calendar** — single days off or extra, and a vacation (drag from the first to the last day). Double tap a day to give an extra day its own time or battery %. On a phone: **+ Holiday**, then tap the first and the last day.
- **Charge now to** — choose a percentage and charge at once, whatever the sun and the price.
- **Battery level now** — fill in the level yourself when the car cannot pass it on.
- **Reminder: plug in the car** — a reminder when the car is not plugged in in the evening.

**Charge now is protected.** The arrows only choose the goal. EV-Control Pro charges from the grid only after you tap **Charge now to** and confirm it with **Start**. Stopping is always possible.

**Example.** You work Monday to Friday and leave at 07:30. Switch on those five days in the rhythm, with 07:30 and 80%. On Saturday you go on a trip: double-tap Saturday in the calendar and choose 09:00 and 100%.

## Charge now

Need the car soon? Tap the name of your car. Choose a percentage at **Charge now to** and tap the button. The car charges at once, whatever the sun and the price. It stops at that percentage. After that your rhythm just goes on.

Not needed after all? Tap **✕ back to rhythm**.

**Example.** You are at 35% and have to leave in two hours. You choose 60% and tap **Charge now to**. The car starts at once.

**You can also switch the charger on yourself**, with its switch in Home Assistant or in its own app. EV-Control Pro then leaves it alone: until the next planned quarter starts, until you switch it off again or until you unplug. The car then usually charges from the grid, whatever the price. With **Charge now to** it stops at the percentage you choose.

**Do you often come home with an almost empty battery?** Then switch on **Settings › Charging › Minimum charge**. By default the car then gets at least 20% within 3 hours, in the cheapest quarters of those 3 hours. If no prices are known, it charges at once.

## Costs

<p align="center"><img src="screenshots/en/04-costs.webp" width="95%" alt="Costs"></p>

**You see:** what charging cost, per day, week, month, quarter and year, from sun and from the grid; with two cars per car. The month is shown as a calendar. The value of the sun is the feed-in price of your energy contract. Charging outside the plan counts too. **Export to spreadsheet (CSV)** downloads the period you see.

**You do:** choose a period at the top. If an amount is wrong, look at **Settings › Contract and prices**.

## Solar forecast

<p align="center"><img src="screenshots/en/05-solar-forecast.webp" width="95%" alt="Solar forecast"></p>

**You see:** expected sun against actual, and when the car can charge on solar power.

**You do:** see when the car can charge on sun. There is nothing to set.

## Settings

<p align="center"><img src="screenshots/en/06-settings.webp" width="95%" alt="Settings as tiles"></p>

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

**Picking sensors.** Tap a sensor field: you get a short list, with the current choice and EV-Control Pro's **suggestion** on top. After OK, EV-Control Pro saves it at once. The modes of your charger for *charging on sun* and *no car* are ticked.

## Report

<p align="center"><img src="screenshots/en/07-report.webp" width="95%" alt="Report"></p>

**You see:** first your car: how it is doing now, the charge plan, the charging sessions, the costs per day and the charger. Then how charging on sun went, per day, with advice.

**You do:** read why the car does or does not charge, and follow the advice if you like.

## Report something

For a bug, a wish or a new device. You see beforehand what goes along, and you send it yourself.

## Connect to EMS

<p align="center"><img src="screenshots/en/08-connect-to-ems.webp" width="50%" alt="Connect to EMS"></p>

**Connect to EMS** (off by default) shares with other SatScan apps, per car, the charge state, whether it is plugged in, the last 24 hours, the charge plan and the coming week, and also the energy still needed, value of charging now, price per day, price forecast, open messages, the check of your installation and the report. It works directly between the apps; no extra app is needed. The switch sits in the button row next to *Steer*. Its dot shows whether sharing works (grey off, green all fine, orange something blocked or no other SatScan app found, red nothing shared); hover over the switch or tap the dot for the explanation. Turning it off asks for confirmation.

## Phone and watch

You use the Home Assistant app, also when you are not at home.

**Notifications.** Choose your phone at **Settings › Notifications › Which phones** and send a test. You get a message when the goal is not reached, when the charger does not do what it should and when the car charges outside the plan. You switch it off per kind at **Settings › Notifications › Warnings per kind**.

- **Settings › Notifications › Reminder: plug in the car**: a message when the car has to charge tomorrow and is not plugged in yet. By default at 22:00.
- **Settings › Notifications › Daily update**: one message a day with the battery level, the next plan and the sun. Off by default.

**Widget or watch.** Put the sensor "Summary for phone and watch" on your phone as a widget or on your Apple Watch as a complication. You see the battery level, the goal and what the car is doing. On an iPhone it refreshes at most every 20 minutes.

**Android.** Put the same sensor in a widget. With a widget or tile for a button you start charging now, for example, or skip a day.

**Siri or Shortcuts.** Make a shortcut with an action of Home Assistant, for example "EV-Control Pro: Set charge plan" or "EV-Control Pro: Charge now".

**Example.** You call the shortcut "Charge the car". You say "Hey Siri, charge the car" and charging starts.

Next: [03 · How it works](03-how-it-works.md)
