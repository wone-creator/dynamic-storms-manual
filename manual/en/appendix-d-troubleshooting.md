---
{
  "id": "troubleshooting",
  "slug": "troubleshooting",
  "number": "D",
  "title": "Troubleshooting and field reference",
  "sourceVersion": "1.0.3",
  "revision": "2026-12-22",
  "kind": "appendix",
  "sourceFolios": [
    93,
    94,
    95,
    96
  ]
}
---

Use these tables when an observation or protective action does not match what you expect.

## D.1 Observation and communications {#d-1-observation-and-communications}

::: caption Table D.1. Monitoring faults {#table-d-1-monitoring-faults}

| Symptom | Check | Action |
| --- | --- | --- |
| Weather Station is dark or returns zeros | Power, damage, completed construction and outdoor placement | Restore the station and compare several fields before trusting its report. |
| Remote station is missing | WS–TX wiring; TX/RX power and matching channel; antenna aim; selected RX input | Restore the link and reselect the station if necessary. Follow [Section 3.3](forecasting.html#3-3-remote-weather-stations). |
| Forecast is unavailable | Rocket Weather Scanner Head, home orbit, rocket power, downlink and selected action | Restore **WEATHER SCAN** and confirm `Error` = 0 on the Rocket Scanner. |
| Weather map is missing | Satellite link, Map Motherboard and **Weather Overlay** | Restore the link and enable the overlay. Continue local observation. |
| Stations disagree | Their locations and current availability | A front can cover one station before another. Compare location, type, category and phase. |
| Forecast reaches zero before the base is affected | Meaning of the countdown | It marks scheduled event start, not base arrival. Watch the map and local stations. |

## D.2 Exposure and protection {#d-2-exposure-and-protection}

::: caption Table D.2. Unexpected conditions or damage {#table-d-2-unexpected-conditions-or-damage}

| Symptom | Check | Action |
| --- | --- | --- |
| Category 5 but no local surge | Local `Progress`, station condition and surge position on the map | A surge can miss the site. Continue monitoring; category alone does not locate it. |
| Wind drops but the station stays red | Local `Mode` and `Progress` | This can be a lull inside the core. Do not use the wind drop alone to confirm departure. |
| Glass is damaged behind a shutter | Which side the shutter protects, whether it fully closed and previous damage | Put protection on the exposed side and repair the pane. See [Section 5.2](base-protection.html#5-2-windows-and-shutters). |
| Turbine enabled but no output | Turbine `Progress` and `Time`, wind, pressure, wiring and condition | A queued restart waits for braking and cooldown. Check `PowerGeneration` after startup. Wind turbines do not generate during haze. |
| Turbine damaged after stop command | Rotor motion and local wind | The rotor takes time to brake. Set `Activate` to 0 earlier on the next approach. |
| Orbital array generating but no surface power or data | Pylon tooltip, haze and weather at the ground pylon | Use surface reserves. Leave both pylons on. If the link stays suspended after the sky clears, check pairing, cables and supply. |
| Solar output is low after weather improves | Daylight, remaining haze, orientation and damage | Check actual output before adding loads. Nightfall can delay recovery. |
| Suit wear continues during outdoor work | Equipment type, world and local exposure | Reach shelter; inspect suit, helmet and jetpack separately. See [Appendix B](equipment-vulnerability.html). |

## D.3 Terms {#d-3-terms}

::: caption Table D.3. Weather terms {#table-d-3-weather-terms}

| Term | Meaning |
| --- | --- |
| Category | A severity rating from 1 to 5 for a front or haze event. Read the event type with the category. |
| Core | The main body of a front. Reports `Progress` 2 outside a local surge. |
| Edge | The transition into or out of the core. Both edges report `Progress` 1. |
| Exposure | Contact with storm wind at a location. Shelter removes exposure. |
| Forecast | Information about the next scheduled event, supplied by the weather satellite. |
| Front | A moving weather region with leading edge, core and trailing edge. |
| Haze | Weather that reduces visibility without a moving front to track. |
| Local passage duration | Time from leading-edge arrival to trailing-edge departure at one location. Shorter than the total event duration. |
| Lull | A temporary decrease in conditions within the core. The front has not left. |
| Reserve | Energy or supplies actually available for the planned period and recovery margin. |
| Solar event | An event that increases solar intensity and temperature. It has no front phase or visible curtain. |
| Superstorm | A category 5 front. Every superstorm contains a surge. |
| Surge | A band of the strongest conditions within a category 5 front. Its buildup, peak and recovery report `Progress` 3. |
| Surveyed area | The area defined by Mission Control for your mission. It is the reference for positions and weather observations. |

## D.4 Field reminders {#d-4-field-reminders}

::: caption Table D.4. [[=SECURE]] {#table-d-4-secure}

| Step | Reminder |
| --- | --- |
| Survey conditions | Observe weather, instruments, supplies and shelter. |
| Establish a plan | Choose shelter, routes, stop conditions and the services that must stay supplied. |
| Complete preparations | Replenish air, water, food and power, and complete outdoor work. |
| Use shelter | Shelter yourself and critical equipment, close shutters and radiators, and keep life support running. |
| Remain alert | Monitor valid local readings, power and life support. |
| Examine and repair | Confirm departure, inspect damage, restore systems and replenish supplies. |

To interpret a weather reading, identify four things: device availability, event type, category and local phase.

## D.5 Field report {#d-5-field-report}

When a reading or device behaves unexpectedly, record:

- the world and location
- the event type, category and local phase
- the affected device and its condition
- your last action before the problem
- whether the problem repeats

For a communication fault, also record the power, channel and input selections. A record of the readings and the sequence of actions is more useful than the category alone.
