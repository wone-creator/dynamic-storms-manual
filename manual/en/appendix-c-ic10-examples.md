---
{
  "id": "ic10-examples",
  "slug": "ic10-examples",
  "number": "C",
  "title": "IC10 procedures and examples",
  "sourceVersion": "1.0.3",
  "revision": "2026-12-22",
  "kind": "appendix",
  "sourceFolios": [
    86,
    87,
    88,
    89,
    90,
    91,
    92
  ]
}
---

This appendix covers a local weather indicator, a forecast warning and a three-station core-arrival estimate. Power the IC housing, indicators and monitoring equipment from a supply that stays on during a storm.

## C.1 Local weather indicator and alarm {#c-1-local-weather-indicator-and-alarm}

Assign `d0` to a Weather Station, `d1` to a powered light that supports `Color` and `On`, and, optionally, `d2` to an alarm controlled by `On`. For a radio link, select the remote station itself ([Section 3.3](forecasting.html#3-3-remote-weather-stations)).

The light follows [Table A.4](device-reference.html#table-a-4-weather-indicator-mapping). The alarm sounds briefly when a front arrives, enters its core or begins a surge. A missing or invalid reading also triggers one brief alert. Each alert lasts ten IC updates (about five seconds at normal simulation speed); change `AlertTicks` to adjust it. The alarm stays quiet while the same condition persists and does not retrigger as the front weakens. Haze and solar events change the light but do not sound the alarm. The IC housing's `Setting` reports the color value, or −1 for a missing or unrecognized reading.

[Download C.1 — local weather indicator and brief alarm](../assets/downloads/ManualLocalWeather.ic10)

::: caption Listing C.1. Local indication {#listing-c-1-local-indication}

```ic10
define AlertTicks 10
move r4 0
move r5 0
start:
move r2 -1
move r3 1
bdns d0 output
l r0 d0 Temperature
blez r0 output
l r0 d0 Mode
l r1 d0 Progress
move r2 2
move r3 0
beq r0 0 output
beq r0 3 haze
beq r0 4 solar
bne r0 1 invalid
blt r1 1 invalid
bgt r1 3 invalid
move r3 1
move r2 5
beq r1 1 output
move r2 4
beq r1 2 output
move r2 10
j output
haze:
move r2 0
j output
solar:
move r2 11
j output
invalid:
move r2 -1
move r3 1
output:
s db Setting r2
bdns d1 alarm
bltz r2 lightoff
s d1 Color r2
s d1 On 1
j alarm
lightoff:
s d1 On 0
alarm:
move r6 r3
bltz r2 faultlevel
bne r2 4 surgelevel
move r6 2
surgelevel:
bne r2 10 alert
move r6 3
j alert
faultlevel:
move r6 4
alert:
bne r4 4 compare
beq r6 4 compare
move r4 0
compare:
bgt r6 r4 trigger
j countdown
trigger:
move r5 AlertTicks
countdown:
move r4 r6
beq r6 0 quiet
move r3 0
blez r5 writealarm
move r3 1
sub r5 r5 1
j writealarm
quiet:
move r5 0
move r3 0
writealarm:
bdns d2 wait
s d2 On r3
wait:
yield
j start
```

The light is live and resets when the input changes. The alarm remembers the previous condition to identify escalation, but does not identify the leading and trailing edges separately. Re-exporting during a front gives a fresh alert. [Section 3.5](forecasting.html#3-5-arrival-and-departure) describes how to confirm departure.

### Test the circuit {#test-the-circuit}

1. Confirm green in clear weather, yellow at an edge, red in the core and pink during a surge.
2. Confirm blue during haze and purple during a solar event.
3. Disconnect `d0`. Confirm that the light goes dark, the alarm sounds briefly and `Setting` reads −1.
4. Reconnect `d0` and confirm recovery.
5. Hold each front phase for more than five seconds. Confirm that its alert stops, retriggers on escalation, and stays quiet on weakening.

## C.2 Forecast preparation warning {#c-2-forecast-preparation-warning}

Assign `d0` to the Rocket Scanner fitted with a Rocket Weather Scanner Head, through the ground-to-orbit data link. Assign `d1` to a warning light or alarm controlled by `On`.

Start WEATHER SCAN and confirm that `Error` is 0 before testing.

The warning turns on when the next event will start within 300 seconds. Change `WarningSeconds` to suit your base. The countdown measures time to event start, not arrival at your base ([Section 3.6](forecasting.html#3-6-weather-satellite)). The example covers fronts, haze and solar events.

[Download C.2 — forecast preparation warning](../assets/downloads/ManualForecastWarning.ic10)

::: caption Listing C.2. Forecast preparation warning {#listing-c-2-forecast-preparation-warning}

```ic10
define WarningSeconds 300
start:
move r2 -1
bdns d0 output
l r0 d0 Error
bnez r0 output
l r0 d0 Mode
beq r0 0 none
beq r0 1 forecast
beq r0 3 forecast
bne r0 4 output
forecast:
l r0 d0 NextWeatherEventTime
bltz r0 output
move r2 0
bgt r0 WarningSeconds output
move r2 1
j output
none:
move r2 0
output:
s db Setting r2
bdns d1 wait
move r1 1
bnez r2 write
move r1 0
write:
s d1 On r1
wait:
yield
j start
```

`Setting` reports 0 outside the warning period or when an available forecast has `Mode` = 0, 1 inside the warning period, and −1 when the forecast is unavailable. Both 1 and −1 turn the warning on. The warning resets when a valid forecast is outside the warning period or reports `Mode` = 0.

### Test the circuit {#test-the-circuit-2}

1. With a valid forecast, set `WarningSeconds` above and below the countdown, and confirm the warning turns on and off.
2. Stop WEATHER SCAN or disconnect the scanner. Confirm that the warning turns on and `Setting` reads −1.
3. Restore the link and confirm recovery.
4. If an available forecast reports `Mode` = 0, confirm that the warning is off and `Setting` reads 0.

## C.3 Three-station core-arrival estimate {#c-3-three-station-core-arrival-estimate}

Three stations record when the same leading edge enters the core. Their positions and crossing times give an estimate of core arrival at a target location ([Section 3.5](forecasting.html#3-5-arrival-and-departure)). Enter the X and Z coordinates of each station and the target in the arrival program.

The full program is intended for import rather than transcription. The [sample program](../assets/downloads/WeatherFrontArrivalWeatherComms.ic10) and [setup instructions](#arrival-setup) accompany this manual.

Assign `d0`, `d1` and `d2` to the three measuring Weather Stations, either directly wired or available through Weather Data TX/RX links. Select the stations themselves. Enter each station's X/Z coordinates and the target's X/Z coordinates in the program before exporting it. A fourth station at the target provides an independent arrival check.

The housing's `Setting` shows estimated seconds to core arrival after all three stations have recorded a leading buffer-to-core crossing. Leading-edge conditions arrive earlier. Zero means estimated core arrival has been reached; it does not mean the weather is clear. Negative values identify waiting or a fault; the setup instructions list them.

Use a broad station triangle and a target beyond it in the front's direction of travel. Check the estimate against the target station before relying on it. Start the program in clear conditions. It rearms between fronts when valid all-clear readings and the completed countdown permit. After a power interruption, save reload or station move, re-export it in clear conditions to discard stored measurements.

### Set up the arrival estimate {#arrival-setup}

1. Place three powered, outdoor Weather Stations in a broad triangle. They must not lie on one straight line.
2. Bring all three stations onto the IC housing's data network, directly or through the Weather Data Transmitter and Receiver link ([Section 3.3](forecasting.html#3-3-remote-weather-stations)).
3. Assign `d0`, `d1` and `d2` to the Weather Stations themselves. A transmitter or receiver is not the measuring device.
4. Edit `X1/Z1`, `X2/Z2` and `X3/Z3` in the downloaded program to match those stations. Edit `TX/TZ` to the target location. The supplied coordinates are examples, not your station locations; use whole-number map coordinates.
5. Export the program in clear weather. The housing's `Setting` is the output; an optional display can read it. Place a fourth Weather Station at the target to check actual core arrival.

The estimate uses the transition from an edge into the core at each measuring station. All three crossings must be recorded during the same front. It does not predict the arrival of leading-edge conditions.

#### Arrival-program outputs {#arrival-outputs}

| Housing `Setting` | Meaning | Action |
| --- | --- | --- |
| Positive number | Estimated seconds remaining to core arrival, rounded up. | Continue preparing and compare local observations. |
| 0 | Estimated core arrival has been reached. | This is not an all-clear signal. |
| −1 | Waiting for valid crossings. | Leave the program running through the next front. |
| −2 | A device or radio reading is missing, unreadable or invalid. | Check power, pin assignments and the radio link. |
| −3 | Haze, solar or another unsupported event. | Wait for clear conditions and a front. |
| −4 | Invalid station geometry. | Correct the coordinates and use a broader triangle. |
| −5 | A core crossing was missed. | Re-export in clear conditions before the next front. |
| −6 | Crossings were too close together for a useful estimate. | Increase station spacing along the direction of travel. |
| −7 | The measurement window timed out. | Check the stations and restart in clear conditions. |

After loss of a receiver or transmitter, restore the link. The program waits for valid all-clear readings at all three stations before collecting a new set of crossings; it cannot recover a crossing that happened while data was unavailable. After a save reload, power interruption or station move, re-export in clear conditions. Do not reuse an old fit as a forecast for a new front.

## C.4 Commission and maintain the circuits {#c-4-commission-and-maintain-the-circuits}

Check every assigned device and output. Test loss of input, loss of output power and recovery. A working IC housing does not show whether a remote station is operating, so check the station separately ([Section 3.3](forecasting.html#3-3-remote-weather-stations)).

Each listing fits within the IC10 limit of 128 lines. Keep arrival-estimation programs separate from these circuits.

### Check turbine controls {#check-turbine-controls}

Test in safe wind with the rotor turning. Supply life support from a separate source. Assign `d0` to the turbine.

The program copies turbine `Progress` to the IC housing's `Setting` field. Use a Logic Writer to change `Activate` and a Logic Reader to read `Time`. The display can lag by one IC update.

```ic10
loop:
yield
l r0 d0 Progress
s db Setting r0
j loop
```

1. Confirm that `Setting` reads 0 and the turbine generates power.
2. Set `Activate` to 0. Output stops immediately. During braking, `Setting` reads 1 and `Time` counts down.
3. When `Setting` reads 2, the rotor has stopped. `Time` now shows the remaining cooldown.
4. If wind remains safe, set `Activate` to 1 during cooldown. `Setting` stays at 2.
5. When cooldown ends, `Setting` changes to 4 as the turbine starts. It returns to 0 when startup ends.

To check the parked state, repeat the test with `Activate` at 0 throughout cooldown. Confirm that `Setting` reads 3 and `Time` reads 0. When wind is safe, set `Activate` to 1 to restart.
