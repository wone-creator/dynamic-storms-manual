---
{
  "id": "power-trading",
  "slug": "power-trading",
  "number": "6",
  "title": "Power and trading",
  "sourceVersion": "1.0.1",
  "revision": "2026-11-29",
  "kind": "chapter",
  "sourceFolios": [
    67,
    68,
    69,
    70,
    71,
    72,
    73
  ]
}
---

Power keeps your life support running through a storm and while you repair equipment afterward. Trading brings supplies to the base, but weather can interrupt arrivals and exchanges. This chapter covers generation, reserve capacity, power restoration and trading through changing conditions. It supports the Complete preparations, Remain alert and Examine and repair steps of [[=SECURE]].

## 6.1 Wind generation {#6-1-wind-generation}

Power output from turbines increases with wind speed until it reaches the maximum output for that turbine type. Winds above the maximum operating speed can damage the turbine.

Small upright turbines produce up to 1 kW during a front, and large turbines up to 10 kW. Storm generation starts above 3 m/s local wind and rises steeply toward maximum output. Output depends on local wind, world, turbine size and placement. Turbines do not generate below 1 kPa outside pressure.

[Figure 6.1](#figure-6-1) shows the two turbine types.

::: figure figure-6-1

[Figure 6.2](#figure-6-2) compares both turbines on Europa. Small turbines reach full output earlier and withstand higher wind than large turbines.

::: figure figure-6-2

[Table 6.1](#table-6-1-turbine-wind-speeds-m-s) gives wind speeds for full output and damage onset. Full-output speeds are rounded to the nearest 1 m/s. Damage starts above the listed damage speed and increases with stronger wind. Pressure and temperature changes do not shift these wind limits.

::: caption Table 6.1. Turbine wind speeds (m/s) {#table-6-1-turbine-wind-speeds-m-s}

| World | Small full output | Large full output | Small damage | Large damage |
| --- | --- | --- | --- | --- |
| Mars | 41 | 55 | 80 | 72 |
| Europa | 15 | 20 | 33 | 30 |
| Vulcan | 14 | 18 | 27 | 24 |
| Venus | 9 | 12 | 20 | 18 |

Shut down turbines before the local wind reaches their damage thresholds, and allow a margin for gusts. Monitor wind with a Weather Station near the turbines. A distant station can be in a different part of the front, and category alone does not establish a safe operating limit.

### Shutting down turbines {#shutting-down-turbines}

Use a Logic Writer or IC10 to set the turbine's `Activate` field:

- **0:** Shut down the turbine and prevent further storm-wind damage.
- **1:** Enable operation.

Test this control before a storm. Confirm that the turbine shuts down and that life support still receives power. Shutting down a turbine does not repair existing damage.

If you cannot monitor local wind reliably, shut down the turbines before severe weather arrives and run on your reserves.

## 6.2 Solar generation {#6-2-solar-generation}

Fronts and haze reduce the light that reaches solar panels. Output can fall to zero in category 3 and stronger fronts, and in fully developed haze.

Plan for the loss of solar power, even in daylight. If the front clears after nightfall, generation will not resume until morning.

Ordinary solar panels, including tracking panels, take storm damage from category 3 and above. Reinforced panels resist storm wear, but their output still falls when weather blocks the light.

[Figure 6.3](#figure-6-3) compares ordinary and reinforced solar panels.

::: figure figure-6-3

After the storm, inspect exposed panels. Check their condition, orientation and actual output before you rely on them to recharge the base.

## 6.3 Backup generation {#6-3-backup-generation}

Solid Fuel Generators, Gas Fuel Generators and Stirling Engines can help cover lost wind and solar output. Prepare and test the backup supply before the front arrives.

Store enough fuel for fuel-burning generators and maintain their required operating conditions. Stirling Engines use a temperature difference: arrange a sustained heat source and cooling. Confirm that the backup can supply essential loads.

Exposed backup generators take storm wear while running in category 4 and stronger fronts. Install them in an enclosed shelter that meets their operating requirements so they can supply power through the storm ([Section 5.3](base-protection.html#5-3-exposed-equipment)).

## 6.4 Power transmission {#6-4-power-transmission}

Power must reach the equipment that depends on it. Check the entire supply route, including cables, transformers and wireless links. Keep local reserves wherever a remote connection is the only supply.

### Cables and pylons {#cables-and-pylons}

Ordinary cables, heavy cables and pylon structures do not take storm-wind wear. During a superstorm surge, exposed suspended super-heavy cable spans can snap. The pylons remain standing, but a broken span can interrupt power to the site it supplies. Electrical overload and other causes of damage still apply.

Monitor incoming power and battery charge at sites supplied through pylon cables. Set an alarm for loss of supply, and keep the monitoring and alarm powered from local reserves.

Provide enough local battery reserves or backup generation to run essential equipment until repairs are safe. After the front, inspect the route and reconnect missing spans. Confirm that supply has returned and reserves are recharging.

### Wireless power {#wireless-power}

Directional Power Transmitters are exempt from storm-wind wear. Keep their power supply and receiving equipment protected and check that the link still delivers the required load.

Omni Power Transmitters take storm wear when exposed, even when switched off. Install them inside an enclosed shelter. Wireless transmission does not replace stored reserves at the receiving site.

## 6.5 Reserve capacity and continuity {#6-5-reserve-capacity-and-continuity}

List the equipment that must stay powered while you shelter. Include life support, heating or cooling, critical pumps, weather monitoring and the controls for protective equipment.

Measure the combined demand with those systems running. Allow for equipment that cycles on and off or works harder as conditions change. Stop production and other nonessential loads before they draw on your reserve.

Size your reserve from the expected local passage duration ([Section 2.2.1](mission-environment.html#fronts)), possible delays and the time needed to restore generation.

Place batteries, transformers and other vulnerable power equipment inside an enclosed shelter ([Section 5.3](base-protection.html#5-3-exposed-equipment)).

::: warning

If you stop generation without enough stored energy, life support can fail while you shelter. Confirm your reserves before you shut down any generation that life support depends on.

:::

## 6.6 Shutdown and restoration {#6-6-shutdown-and-restoration}

Before the front arrives:

1. **Charge reserves.** Confirm that stored energy covers essential demand plus a recovery margin.
2. **Reduce demand.** Stop nonessential production and other optional loads.
3. **Check controls.** Test turbine shutdown and loss-of-supply alarms. Confirm that weather monitoring stays powered.
4. **Protect generation.** Shut down turbines before the wind exceeds their limits.
5. **Monitor reserves.** Watch stored energy and actual consumption throughout the passage.

After the front leaves your base ([Section 3.5](forecasting.html#3-5-arrival-and-departure)):

1. **Inspect exposed equipment.** Check turbines, solar panels and power connections for damage.
2. **Repair faults.** Complete repairs before you return equipment to service.
3. **Restore generation.** Enable turbines when local wind permits, and check solar output.
4. **Confirm supply.** Check that generation supports life support and starts to recharge reserves.
5. **Restore other loads gradually.** Check the power balance as each machine restarts.
6. **Reset protection.** Restore automatic controls and alerts for the next event.

## 6.7 Trading through weather {#6-7-trading-through-weather}

Plan essential supplies before weather closes the landing site. Keep enough reserves to wait through the interruption; an expected trader is not a substitute for stored breathing gas, food, water or power.

### Arrivals and departures {#arrivals-and-departures}

Ordinary shuttles cannot begin an approach while a front covers their landing pad. A front elsewhere in the surveyed area does not close a clear pad. Space planes can land during fronts if their landing pad and runway meet the craft's requirements.

An approach already accepted can finish if the front reaches the pad. Departures remain available during fronts. Haze prevents new landings and departures for all craft until the haze clears; it does not interrupt a flight already underway.

### Traders taking shelter {#traders-taking-shelter}

In category 3 and stronger fronts, exposed traders withdraw aboard and suspend trading. This applies to traders from space planes as well as ordinary shuttles. Exchanges resume when local conditions permit.

An enclosed, protected hangar allows traders to remain outside their craft and continue trading. The hangar must also meet the trader's normal atmospheric requirements. Hangar shelter does not remove restrictions on landing or departure through the weather outside.

Trading with a landed craft can continue during haze if the trader's other requirements are met. Keep its supporting power and control equipment protected, and maintain reserves for the wait.

## 6.8 Continuing the mission {#6-8-continuing-the-mission}

You now know how weather behaves on your world, how to track it and how to protect yourself, your base and its power. With that knowledge, storms become a condition of the mission to plan around rather than a threat that ends it.

Keep shelter, power and supplies ready before you commit to work outside. After each storm, inspect exposed structures and equipment, restore damaged systems and replenish reserves.

Keep a record of conditions at your site. Compare observations over time, and adjust your plans as you learn how weather affects your base and routes. The procedures in this manual are a starting point, and your own observations will make them more reliable.

Use [[=SECURE]] before, during and after every storm. Keep things [[=SECURE]], and complete your mission.
