---
{
  "id": "forecasting",
  "slug": "forecasting",
  "number": "3",
  "title": "Forecasting, observation and tracking",
  "sourceVersion": "1.0.3",
  "revision": "2026-12-22",
  "kind": "chapter",
  "sourceFolios": [
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    44,
    45,
    46
  ]
}
---

Early warning gives you time to prepare before weather reaches you. This chapter covers visual observation, Weather Stations and their radio links, arrival estimates, the weather satellite and the weather map. It supports the Survey conditions and Remain alert steps of [[=SECURE]].

## 3.1 Visual observation and early warning {#3-1-visual-observation-and-early-warning}

Start with what you can see from your base. As your equipment develops, add local instruments, remote Weather Stations and a weather satellite. Each source gives different information:

- Visual observation shows changes in the landscape around you.
- A Weather Station measures conditions at its own location.
- A weather satellite forecasts the next expected event. Through the weather map, it also shows where active weather is in the surveyed area.

Before you install monitoring equipment, your own observation is the first warning of an approaching front.

### Approaching fronts {#approaching-fronts}

If you see these signs, stop outdoor work and go to shelter:

- increased wind
- airborne particles
- decreased visibility

A change in outside temperature shows that a storm is active in the surveyed area, not that the front is near. Check the forecast and remote stations.

A front can appear as a broad curtain that moves across the landscape. You may see it at a distance. Tall terrain, darkness or a position near the edge of the surveyed area can hide it, so visual observation alone cannot predict its arrival.

The size and density of the curtain do not indicate the category of the front.

[Figure 3.1](#figure-3-1) shows fronts on each world. Look for distant terrain that loses definition while nearer ground stays visible. Existing haze can make the curtain hard to see.

::: figure figure-3-1

### Limits of observation {#limits-of-observation}

Higher ground gives a longer view. Ridges and valley walls can hide a front. Darkness or existing low visibility removes the warning that an open horizon gives.

::: warning

Wind and airborne particles build in the leading edge before the curtain arrives. If you wait for the curtain, you can be caught outside. Go to shelter at the first signs of change.

:::

### Departing fronts {#departing-fronts}

As a front passes your location, wind and airborne particles decrease and visibility improves. Where terrain and light permit, you can see the rear curtain move away. Conditions in the trailing edge can remain unsettled after the curtain passes.

Look for sustained improvement and a rear curtain that moves away. Before you resume outdoor work, confirm departure ([Section 3.5](#3-5-arrival-and-departure)).

### Events without a curtain {#events-without-a-curtain}

Haze decreases visibility across the area and has no front to track. Solar events have no visual warning signs. For these events, compare local readings with the forecast ([Section 3.6](#3-6-weather-satellite)).

## 3.2 The Weather Station {#3-2-the-weather-station}

A Weather Station measures weather conditions at its installed location. Its readings describe that location only.

::: figure figure-3-2

### Install and check the station {#install-and-check-the-station}

- Complete the Weather Station.
- Connect power.
- Place the station outdoors.
- Record its location.
- Keep it accessible for inspection.

Before you connect the station to alarms or remote monitoring, confirm its condition and data output.

::: warning

An incomplete, damaged, unpowered or indoor station goes dark and reports zero in every field. If you read a zero as clear weather, you can be caught outside in a storm. Check the station condition before you trust a zero reading.

:::

### Status indicator {#status-indicator}

The indicator shows the local weather at a glance. Each color identifies a condition or phase ([Table 3.1](#table-3-1-weather-station-status-indicators)). Colors do not indicate category.

::: caption Table 3.1. Weather Station status indicators {#table-3-1-weather-station-status-indicators}

| Indicator | Meaning at the station |
| --- | --- |
| {signal:green} Green | No weather event |
| {signal:yellow} Yellow | Leading or trailing edge of a front |
| {signal:red} Red | Core of a front, outside a surge |
| {signal:pink} Pink | Surge, including its buildup and recovery |
| {signal:blue} Blue | Haze |
| {signal:purple} Purple | Solar event |
| {signal:dark} Dark | Station unavailable. Check power, condition and placement. |

Yellow shows both the leading edge and the trailing edge. Use the sequence to identify which one:

- Green, then yellow: the leading edge has arrived.
- Red, then yellow: the core has passed and the trailing edge has arrived.

### Measurements {#measurements}

Three fields describe the weather event:

- `Mode` gives the event type.
- `Size` gives the category, where applicable.
- `Progress` gives the local phase of a front.

Read the three fields together. Haze and solar events have no front phase, so `Progress` is 0 during them.

::: caption Table 3.2. Weather Station measurements and reported states {#table-3-2-weather-station-measurements-and-reported-states}

| Reading | Logic field | Unit or value |
| --- | --- | --- |
| Temperature | `Temperature` | K (kelvin) |
| Pressure | `Pressure` | Pa (pascals) |
| Wind speed | `VelocityMagnitude` | m/s; local wind speed |
| Wind heading | `Orientation` | Degrees around a full circle (360°); direction that the wind travels toward |
| Event type | `Mode` | 0 none, 1 front, 3 haze, 4 solar |
| Category | `Size` | Fronts: 1–5. No event or solar event: 0. See the haze note below. |
| Front phase | `Progress` | 0 none or not applicable, 1 edge, 2 core, 3 surge |

Wind heading uses 0° for south (+Z), 90° for west (+X), 180° for north (−Z) and 270° for east (−X). This differs from a north-zero compass bearing ([Section 2.1](mission-environment.html#the-surveyed-area)).

Wind outputs are zero outside a front, including during haze and solar events.

**Note:** During haze, `Size` reports the haze category from 1 to 5. Haze has no storm wind, so this category does not indicate wind. Use `Mode` to identify haze before you interpret `Size`.

Both edges report phase 1. A lull reports phase 2. Phase 3 covers the whole surge, including its buildup and recovery.

The Weather Station gives current readings, with no event countdown. See [Section 3.6](#3-6-weather-satellite) for forecasts, [Appendix A](device-reference.html) for fields and [Appendix C](ic10-examples.html) for alarm and control examples.

## 3.3 Remote Weather Stations {#3-3-remote-weather-stations}

Mission Control has provided communication equipment to make Weather Station readings available remotely. A remote Weather Station (WS) can warn you before a front reaches your base. A Weather Data Transmitter (TX) connected to a WS sends its readings by radio to a Weather Data Receiver (RX) at the base.

### Observation sites {#observation-sites}

Place stations where the front reaches them before it reaches your base. A station that the front reaches after your base gives no warning for that passage.

Fronts can travel in different directions, so one remote site does not give equal warning for every front. Seasonal tendencies can help you choose sites ([Section 2.3](mission-environment.html#seasonal-patterns)).

Choose a site to suit your base, the possible approach directions and the cost of supply and maintenance. [Figure 3.3](#figure-3-3) shows possible sites. Start with one.

Install the equipment in clear weather, with no storms forecast.

::: figure figure-3-3

### The weather radio link {#the-weather-radio-link}

The WS measures the weather. The TX sends the WS readings by radio, and the RX makes them available to the base data network.

- The TX and RX must use the same channel. Channels run from 1 to 7, and dial position 0 is OFF.
- The TX antenna must point at the RX. The RX is omnidirectional and has no antenna to adjust.
- The RX has six input screws, labeled **TX1–TX6**. Each input selects one transmitter. The input numbers are not radio channels.

To read remote Weather Station data with a Logic Reader or IC10, connect the RX data port to their network. [Figure 3.4](#figure-3-4) identifies the equipment.

::: figure figure-3-4

### Controls and indications {#controls-and-indications}

[Table 3.3](#table-3-3-weather-radio-controls) lists the controls on each radio.

::: caption Table 3.3. Weather radio controls {#table-3-3-weather-radio-controls}

| Control | TX | RX |
| --- | --- | --- |
| Power switch | Turns the transmitter on or off. | Turns the receiver on or off. |
| **CH** dial and digit | Selects the radio channel. Right side increases; left side decreases. | Same control. Match the TX channel. |
| Status light | Shows station availability, aiming and link state. | One light above each input screw shows that input's link state. |
| **SIGNAL** bars | Fill as the antenna approaches the receiver bearing. Use the light to confirm alignment. | Not fitted. |
| Mast adjuster | Use a wrench on the upper ring to turn the antenna. The lower ring changes the adjustment step. | No antenna adjustment required. |
| **TX1–TX6** screws | Not fitted. | Use a screwdriver to select a transmitter by name. |

### Install and operate a remote Weather Station system {#install-and-operate-a-remote-weather-station-system}

Follow these steps in order to install a remote Weather Station, link it to the base and confirm its readings.

### Equipment and tools {#equipment-and-tools}

- two weather communication kits from the Electronics Printer: one for the RX and one for the TX
- one Weather Station kit
- materials to complete all three structures
- cable and a power supply for the remote equipment
- a wrench, a screwdriver and construction tools

### Prepare the RX {#prepare-the-rx}

Complete the base equipment before you travel to the remote site.

1. Place and complete a Weather Data Receiver at the base.
2. Connect power and turn the RX on.
3. Name the RX by location and channel, for example `Weather Data Receiver - Central Base - CH 1`.
4. Set the RX channel to 1.

Leave the RX on so that the remote TX can find it.

### Install and aim the TX {#install-and-aim-the-tx}

The names below use NE for a site northeast of the base. Use your own location.

5. At the remote site, place and complete a Weather Station outdoors.
6. Place and complete a Weather Data Transmitter.
7. Name them `Weather Station - NE - CH 1` and `Weather Data Transmitter - NE - CH 1`. The channel in the WS name is a label only; the WS has no channel control.
8. Connect the WS and TX to the same local data cable network.
9. Supply power to both and turn the TX on.
10. Confirm that the WS is operating. A red TX light indicates a problem with the WS or its connection.
11. Set the TX channel to 1. When the TX finds the RX, its light changes to solid yellow until aligned.
12. Turn the antenna with a wrench on the mast adjuster and watch the **SIGNAL** bars fill. Use smaller adjustments near alignment.
13. Continue until the TX light flashes green. An audible signal mixes with the radio static. The antenna is now aligned.

Leave the TX and WS on.

### Pair and verify at the base {#pair-and-verify-at-the-base}

After alignment, return to the base to assign the transmitter.

14. With a screwdriver, turn the RX input screw **TX1** to select `Weather Data Transmitter - NE - CH 1`.
15. Leave the other five inputs unassigned.
16. Confirm that the **TX1** input light is solid green. At the remote site, the TX light also turns solid green. The static changes to a low hum with periodic data chirps.
17. Connect the RX data port to the network of your Logic Reader or IC10.
18. On the reader or an IC10 device pin, select `Weather Station - NE - CH 1`.
19. Read a station field, such as `Temperature` or `Mode`, to confirm that readings reach the base.

A green input light confirms radio reception only. A `Mode` or `Progress` value of 0 is correct in clear weather, so also confirm the station name and the green input light.

### Transmitter status light {#transmitter-status-light}

The TX light shows whether the station data is valid and the state of the radio link. [Table 3.4](#table-3-4-transmitter-status-light) follows the setup sequence. A diagonally divided symbol means a flashing light.

::: figure transmitter-panel

::: caption Table 3.4. Transmitter status light {#table-3-4-transmitter-status-light}

|  | Light | Meaning | Action |
| --- | --- | --- | --- |
| {signal:dark} | Dark | TX is off, unpowered, incomplete or damaged. | Check its switch, power and construction. |
| {signal:red flashing} | Flashing red | No valid local WS data; no RX has this TX assigned. | Check the WS condition, outdoor placement, power and data cable to the TX. |
| {signal:red} | Solid red | No valid local WS data; an RX still has this TX assigned. | Restore the station or its local connection. A saved assignment does not guarantee data. |
| {signal:yellow flashing} | Flashing yellow | Valid WS data, but no receiver found for aiming. | Set a nonzero matching channel and check that the RX is complete, powered and on. |
| {signal:yellow} | Solid yellow | Receiver found, but the antenna is not aligned. | Turn the antenna with a wrench; watch the SIGNAL bars. |
| {signal:green flashing} | Flashing green | Aligned, but not yet receiving through an assigned RX input. | Return to the RX and select this TX on an input screw. |
| {signal:green} | Solid green | A selected RX is receiving valid WS data. | Verify the readings on the base data network. |

### Receiver input lights {#receiver-input-lights}

Each RX input has its own steady light ([Table 3.5](#table-3-5-receiver-input-lights)). Unused inputs stay dark.

::: figure receiver-panel

::: caption Table 3.5. Receiver input lights {#table-3-5-receiver-input-lights}

|  | Light | Meaning | Action |
| --- | --- | --- | --- |
| {signal:dark} | Dark | No TX selected, or the RX is off, unpowered, incomplete or damaged. | Check the RX, then select a TX on this input. |
| {signal:red} | Red | The assigned TX is missing or unavailable, or it has no valid local WS data. | Check the remote TX, station, power and local data cable. |
| {signal:yellow} | Yellow | A TX is assigned and has valid WS data, but the radio link is not active. | Check matching channels and antenna alignment. |
| {signal:green} | Green | Receiving valid WS data. | If the reader has no station data, check the RX output cable and the reader's device selection. |

An input screw can select any operating TX on the same channel, even one outside the antenna beam. If that TX has valid WS data, the input shows yellow, which identifies a link that needs realignment. Transmitters on other channels do not appear in the list.

After you move or replace an RX, restore its channel and reselect the TX. If the input stays yellow, realign the TX at the remote site. A new device name does not change the channel or repair the link.

## 3.4 Networked Weather Stations {#3-4-networked-weather-stations}

A network of Weather Stations enhances your observations beyond one remote site. Stations at known positions show where a front has arrived, which areas are clear and the order of change. A moving front reaches separate stations at different times, so their readings differ.

One remote station gives useful warning without an arrival calculation. Three stations can also give an estimate of core arrival ([Section 3.5](#3-5-arrival-and-departure)).

::: figure figure-3-5

### Extend the remote coverage {#extend-the-remote-coverage}

For each additional remote site, repeat the procedure in [Section 3.3](#3-3-remote-weather-stations):

- Set each TX to the RX channel.
- Aim each TX at the RX.
- Select each TX on a separate input screw. One RX accepts six transmitters.

One TX can send readings from several Weather Stations on its own local data cable network ([Figure 3.6](#figure-3-6)).

Give every WS and TX a unique name. Record the X and Z coordinates of each WS ([Section 2.1](mission-environment.html#the-surveyed-area)). Compare observations by station name and location, not by RX input number. Readings that arrive by radio keep the identity of the remote WS.

::: figure figure-3-6

## 3.5 Arrival and departure {#3-5-arrival-and-departure}

Once your base receives readings from remote stations, you can use them to estimate when a front will reach you.

Three moments are easy to confuse: the event start, when the front enters the surveyed area; leading-edge arrival at your base; and core arrival at your base. Label each display and alarm with the moment that it uses.

### Arrival from observations {#arrival-from-observations}

When one boundary crosses several stations, the crossing times record the movement of the front. Three stations in a triangle give the direction and speed of the front. From these, you can estimate when the boundary will reach a chosen location.

The estimate has three requirements:

- The three stations must not lie on one straight line.
- All three stations must observe the same passage.
- The front must reach the triangle before it reaches the target.

If the target is inside or behind the triangle, the front can reach it before the estimate is ready.

[Figure 3.7](#figure-3-7) shows the geometry, and [Appendix C](ic10-examples.html) describes the arrival program.

::: figure figure-3-7

The [Appendix C](ic10-examples.html) example estimates core arrival from the time that each station moves from the leading edge into the core. When its countdown reaches zero, the estimated core arrival has passed. The front continues after that point.

::: warning

Leading-edge conditions arrive before the estimated core arrival. If you use the countdown as a deadline, you can be caught outside. Complete shelter and protection before the leading edge arrives.

:::

### Uncertainty {#uncertainty}

Arrival estimates are planning aids. These factors decrease their accuracy:

- stations close together, which gives crossing times close together
- interruptions to the observing system
- large distance between the network and the target

Use the estimate to organize preparations and issue warnings, and keep time in reserve. Compare it with local observations where available. If the estimate fails or is incomplete, prepare as if the front will reach your base.

### Confirm departure {#confirm-departure}

Departure requires evidence that the trailing edge has passed. Decreased wind or a stopped arrival timer is not enough.

- Check the condition and event report of the local Weather Station.
- Review the recent phase sequence ([Table 3.1](#table-3-1-weather-station-status-indicators)).
- If the weather map is available, compare it with the station report.

After a front leaves your base, it can still cover other parts of the surveyed area. Start inspection and recovery according to local conditions, and continue to monitor exposed remote sites. Apply the Examine and repair step of [[=SECURE]] before you restore normal operation.

## 3.6 Weather satellite {#3-6-weather-satellite}

A weather satellite gives you two kinds of information. It tracks the current weather event across the whole surveyed area: where the front is, how it is moving and which locations it covers. It also forecasts the next event, with its type, category, expected start, duration and direction of travel. Together, these give you warning before a front is visible or reaches a Weather Station. Weather Stations then confirm the conditions that actually reach your base and observation sites.

From an orbital station, you can watch a front cross the planet. For forecasts and weather map data, use a weather satellite fitted with a Rocket Weather Scanner Head.

::: figure figure-3-8

### Establish the weather link {#establish-the-weather-link}

1. Build a rocket with Rocket Avionics, a Rocket Data Downlink and a Rocket Scanner.
2. Fit a Rocket Weather Scanner Head to the Rocket Scanner.
3. Supply power to the rocket.
4. Charge the rocket batteries.
5. Put the satellite in home orbit.
6. Select **WEATHER SCAN** from the rocket action panel.
7. At the ground station, open the weather map and confirm that weather information is available. Read the Rocket Scanner forecast fields through the ground-to-orbit data link ([Appendix A](device-reference.html)).

**Note:** With a Rocket Weather Scanner Head fitted, the scanner head, Rocket Data Downlink and Rocket Avionics use 5 W in total. With a standard scanner head, they use their normal power. Other equipment adds to the total.

Weather monitoring continues while the scanner, avionics and downlink operate. If you select **Idle** or another action, weather monitoring stops. The Rocket Weather Scanner Head does not replace the equipment for surface scanning or charting.

### Forecast {#forecast}

The forecast describes the next scheduled event only:

- event type
- category, where applicable
- expected start
- total duration
- front travel direction, where available

The event-start countdown reaches zero when the event begins. A front enters the surveyed area within seconds, then can take several minutes to reach your base, depending on its direction and your position. Haze begins across the area at once. The total duration covers the whole event, until it has cleared the surveyed area. It is not a countdown, and it is longer than the local passage duration at your base ([Section 2.2.1](mission-environment.html#fronts)).

For automation, read the Rocket Scanner through the ground-to-orbit data link. The scanner head is not a separate reporting device. Check forecast availability before you read its values. [Appendix A](device-reference.html) lists the forecast fields.

## 3.7 The weather map {#3-7-the-weather-map}

An operating weather satellite supplies weather data to the Map Motherboard. To view active weather, enable **Weather Overlay** in the map options. The map shows where the front is, how it moves and which locations it covers.

### Weather display {#weather-display}

The map uses two color schemes. Shaded weather shows intensity on the Storm Intensity key, with plum and pale rose at the surge end. Weather Station markers use the status colors in [Table 3.1](#table-3-1-weather-station-status-indicators). The same color can mean different things in each. For example, red shading is a high-intensity part of the front, while a red marker means that station is in the core.

[Figure 3.9](#figure-3-9) shows a front that enters from the upper right. Conditions increase through the leading edge into the core, and a pale region marks the surge. The rear of the front is outside the view.

::: figure figure-3-9

Compare station markers with the surrounding weather pattern. A weaker band inside the core can indicate a lull ([Section 2.2.1](mission-environment.html#fronts)).

Haze shows as blue hatching across the area, with no front shape.

### Terrain coverage {#terrain-coverage}

The terrain layer depends on ore-survey coverage:

- No terrain scan: the overlay appears on a black background.
- Partial scan: black areas remain between scanned terrain.
- Complete scan: grayscale terrain fills the display.

Black under the overlay means missing terrain data only. [Figure 3.10](#figure-3-10) shows the same weather over each coverage state.

::: figure figure-3-10

### Follow a passage {#follow-a-passage}

Compare successive scans to follow the movement of the front relative to your base. The map refreshes at intervals and is not an exact measurement at every point. Do not treat small variations in its pattern as safe corridors.

Use the map for the general picture and a valid Weather Station for local conditions. If they disagree, check the observation time, the station location and the weather link before you change protective settings.

### Common misreadings {#common-misreadings}

- A dark indicator, lost contact or an unavailable forecast means missing data, not clear weather. Interpret a zero reading with the station condition and event type.
- The category of a front stays fixed. Map intensity varies within it.
- A lull is part of the front. Full core conditions return after it.
- Local wind speed describes the air at the station, not the travel speed of the front.
- Exposure starts before the estimated core arrival.
- Terrain, darkness or haze can hide an approaching front.
- Clear conditions at your base do not mean the front has left the surveyed area.
- Black areas on the weather map are missing terrain, not gaps in the front.
- Station status colors and map intensity colors have different meanings.
