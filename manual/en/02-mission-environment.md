---
{
  "id": "mission-environment",
  "slug": "mission-environment",
  "number": 2,
  "title": "The mission environment and its weather",
  "sourceVersion": "1.0.3",
  "revision": "2026-12-22",
  "sourceFolios": [
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22
  ]
}
---

Every mission takes place within a surveyed area, and each world brings its own weather. This chapter covers the surveyed area and its coordinates, the types of weather you will encounter, and how conditions vary between seasons and worlds. It supports the Survey conditions step of [[=SECURE]].

## 2.1 The surveyed area {#the-surveyed-area}

Mission Control has defined a surveyed area for your mission. It is the reference for your operations, position reports and weather observations. Storms form outside the surveyed area and travel into it.

Positions in the surveyed area use [[=x]] and [[=z]] coordinates. The center of the surveyed area is [[=(x, z) = (0, 0)]]. Your landing site and base can be at any position. This manual does not use elevation ([[=y]]) in position or front-travel calculations.

[Figure 2.1](#survey-coordinates) shows the axes and their cardinal directions.

::: figure survey-coordinates

Front travel directions in this manual give the direction that a front moves toward. For example, a front that travels toward [[=+x]] moves west.

## 2.2 Weather types {#weather-types}

You will encounter several types of weather during your mission. Each type needs different preparation.

- Fronts bring wind and low visibility. They appear as dust storms on Mars, blizzards on Europa, ash storms on Vulcan and violent storms on Venus.
- Haze decreases visibility without storm wind.
- Solar events increase solar intensity and temperature.

### 2.2.1 Fronts {#fronts}

A front is a broad band of weather that moves across the surveyed area. It forms outside the surveyed area and travels in a fixed direction. It spans the full width of the surveyed area, so every location experiences its passage.

A front travels at a constant speed, normally [[=5 m/s]] to [[=7 m/s]]. This front speed is the speed of the weather system. Wind speed is the speed of the air inside it. Wind direction can differ from the direction of front travel.

An approaching front has a characteristic storm wall that is visible from a distance ([Section 3.1](forecasting.html#3-1-visual-observation-and-early-warning)).

#### Front structure {#front-structure}

A front has three regions: the leading edge, the core and the trailing edge. [Figure 2.2](#front-anatomy) shows these regions as a front approaches a base.

The leading edge reaches you first. Wind increases and visibility decreases. You are inside the front at this point, although the core has not arrived.

The core is the main body of the front. Conditions can continue to worsen after you enter it.

The trailing edge follows the core. Conditions improve as it passes your location.

After the trailing edge passes, a period of settled weather follows. Use it to inspect, repair and replenish ([Section 1.2](weather-survival.html#secure-method)).

::: figure front-anatomy

#### Bands within the core {#bands-within-the-core}

The core can contain a band of different conditions. The band moves with the front.

- A surge is a band of increased conditions. Every category 5 front has one (see [Superstorms](#superstorms)).
- A lull is a band of decreased conditions. Some fronts have one.

At a fixed location, the sequence is: clear, leading edge, core, trailing edge, clear. A surge or lull passes during the core.

#### Superstorms {#superstorms}

A superstorm is a category 5 front. Superstorms are rare, but you will face them.

Every superstorm has a surge: a band of the most dangerous conditions in any front. The surge builds and decreases gradually. It can damage structures quickly.

After the surge passes, the ordinary core of the superstorm continues. Core conditions remain dangerous.

::: danger
Surge conditions quickly damage structures and can kill an exposed Stationeer. Protective equipment does not remove this risk. Do not go outside during a superstorm.
:::

From shelter, monitor reserves and local conditions. Delay inspection until conditions permit it.

#### Lulls {#lulls}

During a lull, conditions decrease, stay low for a period, then increase to the previous core conditions.

::: warning
A lull is a temporary decrease in core conditions. When it passes, full core conditions return and can strand you outside. Leave shelter during a lull only for a short, necessary task.
:::

Before you leave shelter in a lull, check local conditions and your reserves.

#### Local passage duration {#local-passage-duration}

Local passage duration is the time from leading-edge arrival to trailing-edge departure at one location. It is shorter than the time the front takes to cross the whole surveyed area.

Duration depends on the depth of the front and its speed. Long fronts can last more than two local days. Category does not indicate duration.

Plan reserves for a longer passage than average. Compare the forecast with local observations to follow the progress of the front.

#### Category, wind and visibility {#category-wind-and-visibility}

Category describes the severity of a front or haze event on a scale from 1 to 5. Mission Control assigns it. The category of a front does not change after onset.

Category is a guide to severity. Use measured conditions to make decisions.

::: caption Table 2.1. Categories and typical conditions {#table-2-1-categories-and-typical-conditions}

| Category | Wind | Visibility | Equipment damage |
| --- | --- | --- | --- |
| 1 | Light | Moderate | None |
| 2 | Moderate | Low | None |
| 3 | Strong | Zero | Solar panels and rotatable radiators |
| 4 | Dangerous | Zero | Windows and equipment |
| 5 | Extreme | Zero | Severe, to windows and equipment |
| Haze (1–5) | None | Moderate to low | None |

Conditions vary within each category. Equipment responds differently to wind, exposure and operating state. [Chapters 4–6](outdoor-work.html) give the limits for personal protection, equipment and power.

Haze has categories from 1 to 5. These describe haze intensity, not wind strength. It has no storm wind and causes no storm-wind wear.

#### Wind {#wind}

Wind speed depends on the world, the category and local conditions. Gusts change the wind speed during the passage.

[Table 2.2](#table-2-2-reference-core-wind-speed-by-category) gives reference wind speeds for the core of a front. Gusts and partial exposure can give readings outside these ranges. The same category gives different wind speeds on different worlds.

::: caption Table 2.2. Reference core wind speed by category {#table-2-2-reference-core-wind-speed-by-category}

| Category | Mars ([[=m/s]]) | Europa ([[=m/s]]) | Vulcan ([[=m/s]]) | Venus ([[=m/s]]) |
| --- | --- | --- | --- | --- |
| 1 | 5–21 | 5–10 | 5–9 | 5–7 |
| 2 | 21–31 | 10–14 | 9–12 | 7–9 |
| 3 | 31–46 | 14–19 | 12–15 | 9–11 |
| 4 | 46–72 | 19–30 | 15–24 | 11–18 |
| 5 | 72–90 | 30–38 | 24–30 | 18–22 |

To assess current wind, use a valid Weather Station reading. Do not use [Table 2.2](#table-2-2-reference-core-wind-speed-by-category) to set equipment operating limits ([Chapters 5–6](base-protection.html)). Wind turbines have their own limits ([Table 6.1](power-trading.html#table-6-1-turbine-wind-speeds-m-s)).

#### Visibility {#visibility}

Visibility limits outdoor work separately from wind. The distance that you can navigate depends on weather, light, terrain and route markers.

Low visibility can reduce or stop solar generation at the surface. Fronts do not shade orbital panels ([Section 6.2](power-trading.html#6-2-solar-generation)). Visibility varies by world and category.

#### Temperature and pressure {#temperature-and-pressure}

Storms also change the outside temperature. This change applies across the world, including locations outside the front. It can begin before the leading edge reaches you and continue after the trailing edge passes.

- Mars: storms cool the day and warm the night.
- Europa: storms bring colder conditions during both day and night.
- Vulcan: ash storms bring strong daytime cooling and warmer nights.
- Venus: storms bring cooling during both day and night.

These changes are relative to the conditions without the storm. A cooler day on Vulcan or Venus can still be dangerously hot. The amount of change varies between storms and with the time of day.

Outside pressure can fall as the atmosphere cools and rise as it warms. Temperature and pressure changes alone do not show whether the front has reached or left your location. Check local wind, visibility and front position as well.

Monitor outside temperature and the heating or cooling demand on your suit and base. Confirm conditions before you resume outdoor work.

#### Daily temperature reference charts {#daily-temperature}

The solid line shows a clear-weather reference. The dashed line shows a typical storm. The amount of change varies between storms.

::: figure temperature-mars

::: figure temperature-europa

::: figure temperature-vulcan

::: figure temperature-venus

### 2.2.2 Haze {#haze}

Haze is a low-visibility event without storm wind. It occurs on Mars, Europa, Vulcan and Venus. Haze has no leading edge, core or trailing edge.

Low visibility can hide routes. Haze suspends all microwave links to orbit as soon as it begins. Surface panels can still generate during the fades. At full haze, exposed surface panels produce no power. Wind turbines produce no power throughout haze.

- Before extended outdoor work in haze, check stored power and supplies.
- Keep a reliable way to find your shelter.

### 2.2.3 Solar events {#solar-events}

Solar events increase solar intensity and atmospheric temperature. They do not travel across the surveyed area and have no front structure. The main hazard is the added heat load on your suit and base cooling.

Of the four worlds covered here, only Vulcan experiences solar events. Prepare for them as well as ash fronts and haze.

- Check cooling capacity.
- Check suit condition.
- Make sure that life support and other critical systems can stay within their operating conditions.

Solar generation still depends on the installation and its operating limits.

## 2.3 Seasonal patterns {#seasonal-patterns}

Seasons follow each world's orbit around its star. On Mars, Europa and Vulcan, seasons affect the frequency, severity or travel direction of fronts. Fronts on Venus have no seasonal bias.

Seasonal changes are gradual. They change the probability of different conditions. A severe front can occur in any season, and a series of weak fronts does not predict that the next front will also be weak.

On Mars and Europa, the season affects the direction that fronts travel. Use the seasonal direction to choose observation sites ([Section 3.3](forecasting.html#3-3-remote-weather-stations)). Each front still has its own direction, so confirm it with the forecast.

Use seasonal information as background to the current forecast and local observations.

### Identify the season {#identify-the-season}

Summer is the high-solar part of each world's seasonal cycle, and winter is the low-solar part. [Table 2.3](#table-2-3-seasonal-reference-cycles) gives the reference reading and cycle length for each world.

True anomaly (TA) is a body's position in its orbit. It is measured in degrees from the body's closest approach to the body it orbits. Summer is near TA [[=0°]] and winter is near TA [[=180°]]. Conditions change gradually between these points.

**Europa**

Europa's season follows Jupiter's orbit around Sol. Europa's own orbit around Jupiter is short and does not set the season.

Aim an operable Ground Telescope at Jupiter.
Align the telescope to within [[=2°]] of Jupiter.
Read Jupiter's **True Anomaly**.

Weather can block telescope observations.

**Mars and Vulcan**

The Ground Telescope cannot report the TA of the planet that you stand on. Use solar irradiance instead.

Aim the Ground Telescope at the primary light source: Sol on Mars, Janus on Vulcan.
Record the **Solar Irradiance** reading.
Repeat the reading at intervals.

Higher readings indicate summer, and lower readings indicate winter. Increasing readings show that the cycle is moving toward summer. Decreasing readings show that it is moving toward winter.

::: caption Table 2.3. Seasonal reference cycles {#table-2-3-seasonal-reference-cycles}

| World | Reference reading | Cycle length (days) | Summer | Winter |
| --- | --- | --- | --- | --- |
| Mars | Sol Solar Irradiance | 668 | ~720 [[=W/m²]] | ~495 [[=W/m²]] |
| Europa | Jupiter True Anomaly | 1,220 | Near [[=0°]] | Near [[=180°]] |
| Vulcan | Janus Solar Irradiance | 124 | ~3,405 [[=W/m²]] | ~985 [[=W/m²]] |
| Venus | None needed | 2.93 | — | — |

Summer and winter readings are approximate high- and low-solar reference points, not thresholds. An intermediate irradiance reading can occur on either side of the cycle. Compare repeated readings to identify the trend. Cycle lengths assume a standard local day.

## 2.4 Planetary profiles {#planetary-profiles}

Each world has its own storm environment and seasonal pattern. [Table 2.4](#table-2-4-seasonal-tendencies-of-fronts) compares the seasonal tendencies of fronts. These tendencies do not limit the category or direction of an individual front. They do not apply to haze or solar events.

::: caption Table 2.4. Seasonal tendencies of fronts {#table-2-4-seasonal-tendencies-of-fronts}

| World | Frequency | Severity | Travel direction |
| --- | --- | --- | --- |
| Mars | Winter bias | Summer bias | Summer westward; winter eastward |
| Europa | Winter bias | Winter bias | Summer northward; winter southward |
| Vulcan | Winter bias | Winter bias | None |
| Venus | None | None | None |



### Mars {#mars}

Expect dust fronts and haze. In summer, fronts are stronger. In winter, fronts are more frequent and generally weaker.

Winter interrupts outdoor work more often. Summer puts more demand on protection during each passage.

In summer, fronts tend to travel westward. In winter, they tend to travel eastward. Use this tendency to place Weather Stations, but monitor all approaches.

### Europa {#europa}

Expect snow fronts and haze. In winter, fronts are more frequent and stronger. Summer is generally less active but can still bring severe fronts.

Blizzards hide familiar terrain and route markers. In winter, shorter intervals between fronts give less time for inspection and repair.

In summer, fronts tend to travel northward. In winter, they tend to travel southward.

### Vulcan {#vulcan}

Expect ash fronts, haze and solar events. In winter, fronts are more frequent and generally stronger. Season has no effect on travel direction, so monitor all approaches equally.

Ash fronts and haze decrease visibility and solar generation. Solar events increase the thermal load. A period with few fronts can still bring haze or solar events that load your cooling and power systems.

### Venus {#venus}

Expect fronts with thunder and lightning, and haze. Season has no effect on front frequency, severity or travel direction.
