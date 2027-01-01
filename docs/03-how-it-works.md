# 03 · How it works

*[Back to the README](../README.md) · Nederlands: [03-how-it-works.nl.md](03-how-it-works.nl.md) · Deutsch: [03-how-it-works.de.md](03-how-it-works.de.md)*

## On, off and shadow

| Switch | What it does |
|---|---|
| **EV-Control Pro on or off** (*Settings › Charging*) | Main switch. Off = EV-Control Pro does nothing. |
| **Steer or Shadow** (*Settings › Charging* and the switch *Steer* at the top) | Shadow = EV-Control Pro calculates and shows what it would do, but controls nothing. |
| **Steer this car** (*Settings › Charging*, per car) | Off = EV-Control Pro still plans for that car, but does not control that car and its own charger. Another car carries on. |

## How the plan picks the quarters

You plug in at 18:00 with 40% and want 80% at 07:30.

- **How much is needed?** 40% of 60 kWh is 24 kWh.
- **How much comes from the sun?** Nothing, it is night. If you leave at 14:00, the morning sun counts.
- **How long does that take?** With 11 kW about 9 quarters.
- **Which 9?** The cheapest ones between now and 07:30.

**What EV-Control Pro looks at, every 30 seconds:**

- **1. Is there sun?** Then the car charges on sun.
- **2. Is this a planned quarter?** Then it charges from the grid.
- **3. Is time running out?** Then the safety net starts. The car charges, whatever the price.
- **4. Is it almost time and is the goal not reached yet?** Then it charges on to the goal. By default EV-Control Pro checks this in the last hour.
- **5. Is power very cheap now?** Then it takes that chance, if you switched that on.
- **6. Is the battery almost empty?** Then it first charges to your minimum, if you switched that on.
- **7. None of these?** Then it waits. The window **Report** tells you why.

**Good to know:**

- EV-Control Pro only charges from the grid when the car is more than 3% below the goal. With a goal of 80% nothing happens at 78%. At 76% it does.
- Without a planning the goal is the percentage you chose at **Settings › Car and charger › Battery size and full at**.
- Can your car not pass on its battery level? Then fill it in at **Battery level now**, in the window of your car.

## Sun

If there is enough sun, the car charges on sun. The charger uses its own solar mode for that. Who switches that mode on depends on your charger:

- **EV-Control Pro does it**, for example with a Wallbox. Normally the solar mode is off and the charger is paused. If EV-Control Pro expects enough sun, it switches the solar mode on and starts the charger. When there is too little sun, the mode goes off again and the charger is paused again.
- **The charger does it itself.** Then it stays in its solar mode and checks for itself whether there is sun left over.

If you use HPVC, EV-Control Pro first asks HPVC to let the sun through.

The charge plan counts the sun in advance. That way you don't buy power that the sun will deliver anyway. It uses the cautious forecast and keeps a little for your house.

**Example.** Tomorrow is sunny and you leave at 15:00. The car needs 20 kWh. The sun is expected to deliver 12 kWh. Then only 8 kWh comes from the grid tonight.

**After charging from the grid** the charger does not just stay on. Otherwise the car would quietly go on charging when power is expensive. EV-Control Pro stops the charging and checks whether that worked.

- **Does EV-Control Pro switch the solar mode**, as with a Wallbox? Then the solar mode stays off and the charger stays paused. Only when there is enough sun does EV-Control Pro start it again.
- **Does the charger handle the sun itself?** Then EV-Control Pro puts it back in its solar mode, so the next sunny hour charges by itself. If a charge plan is still running, it may first stay paused until the next planned quarter.

**Sun and grid together.** With some chargers EV-Control Pro can set the charging current. The car then charges more slowly while the sun shines, so more comes from your panels. This only happens when the car is still ready on time. You don't have to switch anything on.

**Three phases.** Some chargers only start when there is enough sun left on every phase. If you choose the sensors at **Settings › Meter and solar › Power per phase**, EV-Control Pro measures which phase holds your charger back. This is only advice.

In **Solar forecast** you see when the car can charge on sun today and tomorrow. Don't want to charge on sun? Then switch off **Settings › Charging › Charge on solar**. If the charger handles the sun itself, also switch off its solar mode in the charger's own app.

## Prices

The power prices for tomorrow usually come between 13:00 and 14:00. Before that nobody knows them.

**Do you leave after the last known price?** If there will be enough time, EV-Control Pro waits for the new prices. The main screen then says until when it waits. If there is not enough time, it already plans with expected prices.

**Expected prices** are made from your own prices of the last two weeks and tomorrow's sun. That gets better by itself:

- **The first day:** there is no forecast yet. The safety net still makes sure the car is ready.
- **After one full day:** a rough estimate.
- **After three days:** an average of those days.
- **After two weeks:** an average of two full weeks.

A known price goes first. An expected price only wins when it is at least 2 cents per kWh lower. Once the real prices are there, the plan uses those.

**Cheap moments.** With **Settings › Charging › Cheap moments** the car also charges outside your planning, as soon as the price drops below your limit. By default this is off. If the sun covers it later that day, EV-Control Pro skips the chance.

**Example.** Your limit is 5 cents. On Sunday at 13:00 power costs 3 cents and it is cloudy. The car charges to the percentage at which it counts as full.

Do you have a fixed contract? Then EV-Control Pro mainly chooses sun, and with a dual rate the cheap hours.

## Home battery

Only if you have a home battery. EV-Control Pro never controls the home battery itself. It only reads how full it is and whether it charges.

**The problem.** On a sunny morning the home battery takes all the sun first. The charger then sees nothing left and waits.

**The solution.** Switch on **Settings › Charging › Home battery and car (kickstart)**. If there is enough sun today for both, EV-Control Pro gives the charger a nudge. The home battery makes room and the car charges on sun. If later in the day there is only just enough sun left for the home battery, the car stops. That way the battery is full in the evening.

**Example.** It is 10:00. The home battery still needs 4 kWh and 15 kWh of sun is still to spare today. The car may start.

- During the nudge the home battery may give the car a little power for a moment. That is normal.
- By default this happens at most once a day. You can set that number higher. There is always half an hour in between.
- It does not happen while a charge plan is charging, and not after sunset.
- Does EV-Control Pro switch the solar mode of your charger, as with a Wallbox? Then it always works this way, also when this setting is off. In that case fill in your home battery completely. If it is only half filled in, the car does not charge on sun.

Fill in the charge level, the power and the size at **Settings › Home battery**.

**Experiment:** **Car from home battery**. The car then charges from the home battery at night, when Batterijplan Pro gives room for it. You switch it on at **Settings › Experiments**.

## Costs

**What will it cost?** That is on the main screen, at the expected charging cost. The amount only counts the power from the grid that is really planned.

**What did it cost?** Tap **Costs**. You choose days, weeks, months, quarters or a year. You see how much went into the car, how much of it came from the sun and how much from the grid, and what it cost.

- **From the grid:** the price of that quarter, with your own contract.
- **From the sun:** what you would have got for that power if you had fed it in.

**Example.** You charge 10 kWh: 4 from the sun and 6 from the grid. The grid costs 20 cents and feeding in pays 5 cents. Then the charge cost € 1.20 from the grid and € 0.20 from the sun.

With **Export to spreadsheet (CSV)** at the bottom you put the chosen period in a file for Excel, for example. The amounts are in the currency of your prices.

Is an amount wrong? Then first look at **Settings › Contract and prices**.

## Charger control and energy contract

**Charger control.** With a start/stop switch and a solar mode, EV-Control Pro switches both in a fixed order: solar mode first, then start; solar mode off, then pause. Charging from the grid runs with the solar mode off, at night at full current. Outside charging by EV-Control Pro the charger is paused. Switching it on by hand is respected until the car is unplugged or the next planned quarter. A pause or resume that does not work is retried and reported on your phone.

**Charging on sun** with such a charger is released by EV-Control Pro; the Kickstart switch is not needed for it. The switch *Charge on solar* (on by default) turns it off; the plan then counts no sun. With a home battery: when the sun left today is more than the home battery still needs and the forecast for now reaches the start threshold (*Settings › Charging › Start thresholds for solar*); at most as many releases a day as you set at *Home battery and car (kickstart)* (default 1). Without a home battery (no sensors and no size set): as soon as that forecast reaches the start threshold, with no daily maximum. There are always 30 minutes between two releases. Without any solar forecast (all forecast fields empty) and without a home battery, EV-Control Pro goes by the measured solar power, or by the irradiance of your weather station. With a home battery the forecast for today is needed. If you chose a forecast for today, choose *Expected power now* too (*Settings › Meter and solar*).

**Energy contract** (*Settings › Contract and prices*): dynamic or fixed, supplier profiles and feed-in rules. All prices in planning and costs are what you really pay. With Batterijplan Pro and the EMS connection on both, you enter and change the contract in Batterijplan Pro only; EV-Control Pro shows it.

## Your data

Planning and steering happen in your own Home Assistant. EV-Control Pro never sends a report or error message to the maker by itself: with **Report something** you see beforehand what goes along, and you send it yourself.

Next: [04 · Maintenance and updating](04-maintenance.md)
