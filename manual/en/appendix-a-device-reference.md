---
{
  "id": "device-reference",
  "slug": "device-reference",
  "number": "A",
  "title": "Device fields, states and units",
  "sourceVersion": "1.0.3",
  "revision": "2026-12-22",
  "kind": "appendix",
  "sourceFolios": [
    76,
    77,
    78,
    79,
    80
  ]
}
---

This appendix lists weather and turbine logic fields, indicator colors, connections and beacon tracking details. A Weather Station reports conditions at its own location. A Rocket Scanner fitted with a Rocket Weather Scanner Head reports the next forecast event.

## A.1 Weather Station {#a-1-weather-station}

A Weather Station reports valid data only when it is complete, powered and outdoors. A broken, incomplete, unpowered or indoor station returns 0 in every weather field. A remote station that loses its radio link disappears from the receiving network instead of returning a reading.

::: caption Table A.1. Local event fields {#table-a-1-local-event-fields}

| Field | Meaning | Values |
| --- | --- | --- |
| `Mode` | Event type at the station | 0 none; 1 front; 3 haze; 4 solar. Code 2 is unused. |
| `Size` | Category where applicable | Front: 1–5. Haze also reports 1–5; identify it with `Mode` first. None or solar: 0. |
| `Progress` | Local front phase | 0 none or not applicable; 1 leading or trailing edge; 2 core or lull; 3 surge, including buildup and recovery. |

All three fields are read-only. `Size` gives the category of the whole front. `Progress` shows whether a surge is at the station.

::: caption Table A.2. Local measurements {#table-a-2-local-measurements}

| Field | Unit | Meaning |
| --- | --- | --- |
| `Temperature` | K | Outside atmospheric temperature at the station's location. Subtract 273.15 for °C. |
| `Pressure` | Pa | Outside atmospheric pressure. Divide by 1,000 for kPa. |
| `VelocityMagnitude` | m/s | Local storm-wind speed. |
| `VelocityRelativeX` | m/s | Signed world-X wind component. |
| `VelocityRelativeY` | m/s | Zero; this interface supplies no vertical wind component. |
| `VelocityRelativeZ` | m/s | Signed world-Z wind component. |
| `Orientation` | degrees | Direction that the wind travels toward, from 0 to less than 360. |

All measurements are read-only. Wind speed, components and heading are 0 outside a front, including during haze and solar events. During a front, a heading of 0 means wind toward +Z, so read it with `Mode` and wind speed.

The component fields use the X and Z axes of the surveyed area, despite the word "Relative" in their names. The heading uses 0° = south (+Z), 90° = west (+X), 180° = north (−Z) and 270° = east (−X). It describes wind direction, not front travel direction.

The Weather Station has no event countdown and no validity field. It does not report `NextWeatherEventTime`, `NextWeatherHash` or `Setting`.

## A.2 Weather satellite {#a-2-weather-satellite}

Read forecast fields from the Rocket Scanner through the ground-to-orbit data link. The Rocket Weather Scanner Head does not report separately. [Section 3.6](forecasting.html#3-6-weather-satellite) describes setup.

::: caption Table A.3. Forecast outputs {#table-a-3-forecast-outputs}

| Field | Unit or values | Meaning |
| --- | --- | --- |
| `Error` | 0 available; 1 unavailable | Forecast availability with weather hardware fitted. Check this first. |
| `Mode` | 0 none; 1 front; 3 haze; 4 solar | Forecast event type. Code 2 is unused. |
| `NextWeatherHash` | Integer identifier | Identity of the forecast event; not its category. |
| `NextWeatherEventTime` | seconds | Time until scheduled event start. This is not arrival time at your base. |
| `Time` | seconds | Scheduled duration of the whole event, not local passage time. |
| `Size` | 1–5 for front or haze; 0 otherwise | Forecast category where applicable. Interpret with `Mode`. |
| `Orientation` | degrees; −1 if unavailable | Front travel-to heading, using the same world-axis convention as [Table A.2](#table-a-2-local-measurements). |

These fields provide forecast outputs. Writing to them does not change the weather. When no forecast is available, `Error` is 1 and the other fields are 0. Without a Rocket Weather Scanner Head, the Rocket Scanner reports its standard scan values, which are not weather data.

## A.3 Indicators and logic colors {#a-3-indicators-and-logic-colors}

[Table A.4](#table-a-4-weather-indicator-mapping) gives `Color` values for a programmable light that mirrors the station status. The Weather Station's own status light cannot be written. Map intensity colors and radio-link lights have different meanings (Sections 3.3 and 3.7).

::: caption Table A.4. Weather indicator mapping {#table-a-4-weather-indicator-mapping}

| Weather state | Indicator | Programmable `Color` value |
| --- | --- | --- |
| No event, valid station | Green | 2 |
| Front edge | Yellow | 5 |
| Front core or lull | Red | 4 |
| Local surge | Pink | 10 |
| Haze | Blue | 0 |
| Solar event | Purple | 11 |
| Station unavailable | Dark | Set the indicator's `On` to 0. |

Other `Color` values: Gray 1, Orange 3, White 6, Black 7, Brown 8, Khaki 9.

## A.4 Connections and controls {#a-4-connections-and-controls}

- Weather radio channels run from 1 to 7. Channel 0 is off.
- RX inputs `TX1–TX6` select transmitters. They are not channels.
- To read a remote station, select the Weather Station on the logic device. The TX and RX have no weather fields.
- The radio link carries station readings to the base only. It cannot write to the station.
- Use a nearby Weather Station to monitor wind. Connect it by data cable or weather radio.
- Both turbine sizes have separate power and data ports. On the small turbine, the ports are on opposite sides.
- Connect the power port to the generation circuit and the data port to the logic network. Keep the networks separate.

### Wind turbine controls {#wind-turbine-controls}

| Turbine field | Access | Meaning |
| --- | --- | --- |
| `Activate` | Read/write | 0 requests shutdown. 1 requests operation, including a queued restart. |
| `Progress` | Read | 0 running, 1 braking, 2 cooldown, 3 parked, 4 starting. |
| `Time` | Read | Simulation seconds left in this phase, rounded up. Zero when running or parked. |
| `PowerGeneration` | Read | Actual output in watts. |

Turbine `Progress` reports rotor state. Weather Station `Progress` reports the local phase of the front. During cooldown, `Activate` can read 1 while output is zero. The turbine starts when the countdown ends.

## A.5 Beacon tracking {#a-5-beacon-tracking}

[Table A.5](#table-a-5-weather-beacon-signal-bars) gives the Weather Beacon's signal bars by distance.

::: caption Table A.5. Weather Beacon signal bars {#table-a-5-weather-beacon-signal-bars}

| Bars | Range at last reception |
| --- | --- |
| 4 | 100 m or less |
| 3 | Up to 250 m |
| 2 | Up to 375 m |
| 1 | Up to 500 m |

A brief blink marks a received pulse. A Standard Beacon always shows four bars when available; its bars do not indicate distance.

A Weather Beacon reports Signal lost beyond 500 m, or after 30 seconds without reception within range. The selected beacon stays in the list after signal loss; other lost Weather Beacons leave the cycling list.
