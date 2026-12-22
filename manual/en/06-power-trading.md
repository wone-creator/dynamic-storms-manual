---
{
  "id": "power-trading",
  "slug": "power-trading",
  "number": "6",
  "title": "Power and trading",
  "sourceVersion": "1.0.3",
  "revision": "2026-12-22",
  "kind": "chapter",
  "sourceFolios": [
    67,
    68,
    69,
    70,
    71,
    72,
    73,
    74,
    75
  ]
}
---

Power keeps your life support running through a storm and while you repair equipment afterward. Trading brings supplies to the base, but weather can interrupt arrivals and exchanges. This chapter covers generation, reserve capacity, power restoration and trading through changing conditions. It supports the Complete preparations, Remain alert and Examine and repair steps of [[=SECURE]].

## 6.1 Wind generation {#6-1-wind-generation}

During a front, the Upright Wind Turbine (small turbine) produces up to 1 kW. The Wind Turbine (large turbine) produces up to 10 kW. Install turbines outdoors. They do not generate below 1 kPa outside pressure.

Storm generation starts above 3 m/s local wind. Output rises steeply to peak output. As wind increases further, output falls in a straight line to 40% of peak at the world's maximum wind speed. Output changes gradually during gusts.

[Figure 6.1](#figure-6-1) shows the two turbine types.

::: figure figure-6-1

[Figure 6.2](#figure-6-2) compares both turbines on Europa. A large turbine reaches peak output at 20 m/s. At 30 m/s it still produces about 6.7 kW. Above 30 m/s, a turning large turbine takes damage during the core of a front. At 38 m/s it still produces 4 kW.

::: figure figure-6-2

Use a Weather Station (WS) near the turbines. A distant WS can be in a different part of the front. Read local wind speed (`VelocityMagnitude`) and watch how fast it rises. Allow time for the rotor to brake, plus a margin for gusts.

If you cannot monitor local wind reliably, stop the turbines before severe weather arrives.

[Table 6.1](#table-6-1-turbine-wind-speeds-m-s) gives the wind speeds for peak output and damage on each world. Peak speeds are rounded to the nearest 1 m/s. Damage speeds are exact. At maximum wind speed, a running small turbine produces 400 W and a large turbine produces 4 kW.

::: caption Table 6.1. Turbine wind speeds (m/s) {#table-6-1-turbine-wind-speeds-m-s}

| World | Small peak | Large peak | Small damage above | Large damage above | Maximum wind |
| --- | ---: | ---: | ---: | ---: | ---: |
| Mars | 41 | 55 | 80 | 72 | 90 |
| Europa | 15 | 20 | 33 | 30 | 38 |
| Vulcan | 14 | 18 | 27 | 24 | 30 |
| Venus | 9 | 12 | 20 | 18 | 22 |

### Turbine shutdown and restart {#shutting-down-turbines}

Before you stop a turbine, confirm that stored energy or backup generation can supply life support.

::: notice

The rotor keeps turning while it brakes. In the core, wind above the limit damages a turning rotor. Start braking early enough to stop before wind exceeds the limit.

:::

To stop the turbine, use a Logic Writer or IC10 to set `Activate` to 0. Output stops immediately. A rotor below full speed stops sooner. Cooldown starts when the rotor stops. [Table 6.2](#table-6-2-shutdown-and-restart-times) also applies in clear weather.

::: caption Table 6.2. Shutdown and restart times {#table-6-2-shutdown-and-restart-times}

| Turbine | Brake from full speed | Cooldown | Start from rest |
| --- | ---: | ---: | ---: |
| Small | 30 s | 30 s | 20 s |
| Large | 60 s | 60 s | 40 s |

::: notice

A queued restart begins when cooldown ends, even in unsafe wind. The turbine can take damage as it starts. Keep `Activate` at 0 through a lull if damaging wind could return.

:::

When wind is safe, set `Activate` to 1. During braking or cooldown, this queues a restart. Set `Activate` to 0 to cancel it and keep the turbine parked.

::: figure turbine-timing

Read `Progress` and `Time` ([Appendix A.4](device-reference.html#a-4-connections-and-controls)). Check `PowerGeneration` before you restore loads.

## 6.2 Solar generation {#6-2-solar-generation}

Fronts and haze reduce surface solar output. Category 3 and stronger fronts can stop it. Fully developed haze stops generation at exposed surface panels.

If the front clears after nightfall, allow for the wait until morning.

At the surface, ordinary panels, including tracking panels, take damage from category 3 and above. Reinforced panels resist wear, but their output still falls when weather blocks the light.

[Figure 6.3](#figure-6-3) compares ordinary and reinforced solar panels.

::: figure figure-6-3

After the storm, inspect exposed panels. Check their condition, orientation and actual output before you rely on them to recharge the base.

### Solar power in low orbit {#solar-power-in-low-orbit}

Fronts and haze do not shade panels or damage equipment in low orbit. Vulcan solar events increase the sunlight reaching orbital panels.

Orbital panels can charge batteries while the base uses local reserves ([Section 6.4](#6-4-power-transmission)).

## 6.3 Backup generation {#6-3-backup-generation}

Solid Fuel Generators, Gas Fuel Generators and Stirling Engines can help cover lost wind and solar output. Prepare and test the backup supply before the front arrives.

Store enough fuel for fuel-burning generators and maintain their required operating conditions. Stirling Engines use a temperature difference: arrange a sustained heat source and cooling. Confirm that the backup can supply essential loads.

Exposed backup generators take storm wear while running in category 4 and stronger fronts. Install them in an enclosed shelter that meets their operating requirements so they can supply power through the storm ([Section 5.3](base-protection.html#5-3-exposed-equipment)).

## 6.4 Power transmission {#6-4-power-transmission}

Power must reach the equipment that depends on it. Check the entire supply route, including cables, transformers and wireless links. Keep local reserves wherever a remote connection is the only supply.

### Cables and pylons {#cables-and-pylons}

Ordinary cables, heavy cables and pylon structures do not take storm-wind wear. During a superstorm surge, exposed suspended super-heavy cable spans can snap. The pylons remain standing, but a broken span can interrupt power to the site it supplies. Electrical overload and other causes of damage still apply.

Monitor incoming power and battery charge. Run the monitors and a loss-of-supply alarm on local reserves.

Provide enough local battery reserves or backup generation to run essential equipment until repairs are safe. After the front, inspect the route and reconnect missing spans. Confirm that supply has returned and reserves are recharging.

### Microwave pylons {#microwave-pylons}

Each Orbital Microwave Pylon connects to one Ground Microwave Pylon at a time. For two simultaneous links, install two pairs.

Keep batteries, life support controls and alarms on the surface. A suspended link cannot supply power or carry data between devices.

[Figure 6.4](#figure-6-4) shows the same pair before and during a front.

::: figure figure-6-4

[Table 6.3](#table-6-3-microwave-transmission) shows when the microwave link is available.

::: caption Table 6.3. Microwave transmission {#table-6-3-microwave-transmission}

| Conditions at the ground pylon | Microwave link |
| --- | --- |
| Clear or solar event alone | Available |
| Category 1–5 front | Suspended from the leading edge through the trailing edge, including lulls and surges |
| Haze | All links suspended throughout the event, including both fades |

During a suspension, leave both pylons on. Check either tooltip. The link resumes when the front or haze clears.

### Wireless power {#wireless-power}

Directional Power Transmitters are exempt from storm-wind wear. Keep their power supply and receiving equipment protected and check that the link still delivers the required load.

Omni Power Transmitters take storm wear when exposed, even when switched off. Install them inside an enclosed shelter. Wireless transmission does not replace stored reserves at the receiving site.

## 6.5 Reserve capacity and continuity {#6-5-reserve-capacity-and-continuity}

List the equipment that must stay powered while you shelter. Include life support, heating or cooling, critical pumps, weather monitoring and the controls for protective equipment.

Measure their combined demand. Allow for equipment that cycles on and off or works harder as conditions change. Stop nonessential loads.

Allow for local passage duration ([Section 2.2.1](mission-environment.html#fronts)), delays and recovery, including turbine braking, cooldown and startup. Count only stored energy that can reach the listed equipment. If you rely on microwave power, check surface batteries separately.

Place batteries, transformers and other vulnerable power equipment inside an enclosed shelter ([Section 5.3](base-protection.html#5-3-exposed-equipment)).

::: warning

If you stop generation without enough stored energy, life support can fail while you shelter. Confirm your reserves before you shut down any generation that life support depends on.

:::

## 6.6 Shutdown and restoration {#6-6-shutdown-and-restoration}

Before the front arrives:

1. **Charge reserves.** Confirm that stored energy covers essential demand plus a recovery margin.
2. **Reduce demand.** Stop nonessential production and other optional loads.
3. **Check controls.** Test the loss-of-supply alarm. Check that weather monitoring and turbine controls run on local reserves.
4. **Protect generation.** Set turbine `Activate` to 0 early. Confirm that the rotors stop before wind exceeds their limits ([Table 6.1](#table-6-1-turbine-wind-speeds-m-s)).
5. **Monitor reserves.** Watch stored energy and actual consumption throughout the passage.

After the front leaves your base ([Section 3.5](forecasting.html#3-5-arrival-and-departure)):

1. **Inspect exposed equipment.** Check turbines, solar panels and power connections for damage.
2. **Repair faults.** Complete repairs before you return equipment to service.
3. **Restore generation.** When wind is safe, set turbine `Activate` to 1. Check turbine and solar output.
4. **Confirm supply.** If you use microwave power, check that the link has resumed. Check life support and battery charge.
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
