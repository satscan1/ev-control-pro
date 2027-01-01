# 06 · Frequently asked questions

*[Back to the README](../README.md) · Nederlands: [06-faq.nl.md](06-faq.nl.md) · Deutsch: [06-faq.de.md](06-faq.de.md)*

Does something go wrong or stay empty? Then look in [05 · Troubleshooting](05-troubleshooting.md).

## 1. Do I need solar panels or a home battery?

No. Without solar panels EV-Control Pro charges from the grid at the cheapest moments. It also works with a fixed or variable contract.

## 2. Can I charge two cars with one charger?

Yes. The main screen says between which times to move the cable, and you get a reminder on your phone. Two chargers is possible too, of the same brand or different.

## 3. Does EV-Control Pro control my home battery?

No. It only reads how full it is and whether it charges. There is more in [03 · How it works](03-how-it-works.md).

## 4. Why is my car not charging now?

Look at the main screen. It says when the car charges and why. There is more in the **Report**, at the top under "Your car".

## 5. Why does my car stop at 80%?

Many cars have a limit of their own. If that is below your goal, the charger stops by itself. Choose a lower goal, or raise the limit in the car.

## 6. The charger does not respond

Some chargers work through the internet and only react after a minute or two. EV-Control Pro checks whether the command worked and otherwise tries again. If pausing still fails after 5 minutes, you get a message. EV-Control Pro keeps trying.

## 7. The car does not start three times

Then EV-Control Pro stops trying for this charge plan and you get a message. Check whether the plug is in properly and whether the car wants to charge. Just before you leave it tries one more time.

## 8. Home Assistant was restarted

That is no problem. EV-Control Pro keeps using the last plan for 10 minutes. Some values are empty at first. After a quarter of an hour everything should be back. If there is still an orange line on the main screen, tap it.

## 9. Where do I see what EV-Control Pro does?

- The main screen: the plan of each car, the price, the sun and the battery.
- **Solar forecast**: how much sun is coming and how much really came.
- **Costs**: what went into the car and what it cost.
- **Report**: everything EV-Control Pro measured and decided.

## 10. I found a mistake or have a wish

Tap **Report something**. You see for yourself what goes with it, and you send it yourself.

## 11. How do I keep my settings?

At **Settings › System › Make and put back a back-up**.

## Situations

**I drive to work every weekday.** Switch on those days in your **Rhythm**. Plug in when you get home. Done.

**On Saturday I go on a trip.** Double-tap Saturday in the **Calendar**. Choose the time and 100%. The rhythm stays as it was.

**Tomorrow I have the day off.** Tap **Skip** at **This time only**.

**The car stays at home for a few days.** You don't have to do anything. The car charges on sun and takes cheap moments if you switched those on.

**I'm going on holiday.** Tap **+ Holiday** in the calendar, then the first and the last day. After that the rhythm goes on by itself. Charging on sun just goes on.

**I come back from holiday and want a full car then.** Let the holiday end a day earlier, or switch that day on in the calendar.

**I get home with an almost empty battery.** Use **Charge now to**, or switch on **Settings › Charging › Minimum charge**.

**I plugged in late. Is there still time?** EV-Control Pro keeps looking at that. If there is only just enough time, it starts at once. If it still doesn't work out, you get a message at the time you leave, saying how far the car got.

**Tomorrow will be sunny.** The plan already counts that sun and buys less from the grid.

**Tomorrow's prices are not there yet.** That is normal before 14:00. See **Prices** in [03 · How it works](03-how-it-works.md).

**My home battery takes all the sun.** See **Home battery** in [03 · How it works](03-how-it-works.md).

**We have two cars.** Each car has its own button and its own rhythm. EV-Control Pro works out which one can charge when. If they share one charger, the main screen says when to move the cable, and you get a reminder.
