---
{
  "id": "base-protection",
  "slug": "base-protection",
  "number": "5",
  "title": "Base protection, equipment and recovery",
  "sourceVersion": "1.0.3",
  "revision": "2026-12-22",
  "kind": "chapter",
  "sourceFolios": [
    60,
    61,
    62,
    63,
    64,
    65,
    66
  ]
}
---

Your base is your shelter, your life support and the foundation of your mission, and storms can damage it while you shelter inside. This chapter covers base structures, windows and shutters, exposed equipment, and inspection and repair after a storm. It supports the Complete preparations, Use shelter and Examine and repair steps of [[=SECURE]].

[Figure 5.1](#figure-5-1) shows a raised base with enclosed living space and an accessible entrance.

::: figure figure-5-1

## 5.1 Base structures {#5-1-base-structures}

The structural elements of your base are engineered for extreme environments, but some can still be damaged in large storms. Walls, frames and doors withstand storm wind. Ordinary glass and some exposed equipment do not. Pressure, temperature and other hazards still apply.

A base protects you only when it is fully enclosed. A roof or a nearby wall is not enough on its own. Check walls, windows, doors and any unfinished construction, and move vulnerable equipment inside where you can.

An underground base needs the same enclosed living space, life support and reserves. The surrounding rock shelters it from the storm, but assess entrances, shafts and shallow excavations separately ([Section 4.4](outdoor-work.html#4-4-prepare-somewhere-to-wait)).

## 5.2 Windows and shutters {#5-2-windows-and-shutters}

Ordinary windows exposed to category 4 and stronger storms can be damaged. Damage builds during the passage, so exposed panes crack and fail at different times.

You can protect windows with multiple layers, exterior shutters, reinforced windows or Stellite glass.

::: warning

A cracked pane can still hold, but further damage can break it and open the room to the outside. Inspect every window after each storm. Repair cracked panes before the next front arrives.

:::

[Figure 5.2](#figure-5-2) shows the four window options and the glass behind a closed shutter.

::: figure figure-5-2

### Multi-layer windows {#multi-layer-windows}

Layers of glass can be stacked to add extra storm protection. An intact outer pane shields the panes behind it. If the outer pane fails, the next layer becomes exposed.

Assess each layer from the outside in.

Repair a failed outer layer, even if the inner layer still seals the room.

### Window shutters {#window-shutters}

A shutter protects only the glass behind it. Install shutters on the outside face of the window, with the glass on the inside.

If the shutter is on the inside, closing it leaves the glass exposed. Check the orientation of each window.

A closed shutter stops new damage but does not repair cracks. When you open it, the glass is exposed again.

Connect the shutter system to a powered Window Shutter Controller and switch the controller on. Confirm that each connected shutter opens and closes before you depend on it.

You can use IC10 automation to close shutters from storm forecasts or local Weather Station readings. Provide a data connection to the controller. Send the close command before the front arrives and confirm that the shutters have closed.

### Reinforced windows {#reinforced-windows}

Reinforced windows take no storm damage. They have their own frame and construction. Fitting Stellite glass to an ordinary window does not make its frame reinforced.

### Stellite windows {#stellite-windows}

Stellite windows are an upgrade to ordinary windows. They are rated to withstand any storm category.

You can fit Stellite glass to composite, iron, padded and thin padded windows. Integrated shutter windows, reinforced windows and doors cannot take it.

::: warning

Removing a pane opens the room to the outside unless another complete layer seals it. You can be exposed to the outside atmosphere and temperature. Seal off the work area and wear your suit before you remove glass from a pressurized room.

:::

1. **Gather** Stellite Glass Sheets and the tools that the window needs.
2. **Remove** the ordinary glass.
3. **Install** the Stellite Glass Sheets in its place.
4. **Check** that the pane is complete and that the window shows Stellite protection.

If the frame is damaged when you reach the glass stage, select **Repair frame and install Stellite glass**. This option needs enough material to repair the frame and fit the pane. Damage at earlier construction stages needs its normal repair first.

### Repair and replacement {#repair-and-replacement}

Repair ordinary glass with a screwdriver and Glass Sheets. Repair Stellite glass with Stellite Glass Sheets.

If you replace Stellite glass with ordinary glass, the window loses its storm protection.

## 5.3 Exposed equipment {#5-3-exposed-equipment}

Exposed equipment can take damage even while you are underground or away from the base. Some machines are protected by switching them off; others are damaged whether on or off and need shelter ([Table 5.1](#table-5-1-protective-actions-for-exposed-equipment)).

Switch off the first group manually or with IC10 automation, and confirm that each machine has stopped. An idle machine that is still powered remains vulnerable.

::: caption Table 5.1. Protective actions for exposed equipment {#table-5-1-protective-actions-for-exposed-equipment}

| Equipment | Protective action |
| --- | --- |
| Industrial machines with shutdown protection | Switch off before the front arrives. Shelter permanent installations where possible. |
| Batteries, computers, transformers and Omni Power Transmitters | Shelter them. |
| Silos | Shelter them. |
| Ordinary solar panels, including tracking panels | Protect the installation from exposure. Switching off does not protect the panels. |
| Rotatable radiators | Close them. Power-off alone does not provide protection. |
| Wind turbines | Set `Activate` to 0 early. Allow up to 30 s for a small turbine or 60 s for a large turbine to stop before unsafe wind ([Table 6.1](power-trading.html#table-6-1-turbine-wind-speeds-m-s)). |
| Loose equipment and supplies | Move them into sheltered storage. |

[Appendix B](equipment-vulnerability.html) lists the storm vulnerability of each item.

::: warning

Some exposed machines supply cooling, power or gas to your life support. If you switch one off without a replacement, life support can fail while you shelter. Arrange a replacement before you switch off any machine that life support depends on.

:::

Equipment that keeps working during a storm can still take damage. Inspect it after each exposure.

## 5.4 Before the front arrives: checklist {#5-4-before-the-front-arrives-checklist}

Complete these tasks while you can still work outside safely, and leave enough time to reach shelter before the front arrives.

- **Inspect** the enclosure and repair damaged windows.
- **Close** exterior shutters.
- **Move** loose equipment and supplies into storage.
- **Set** turbine `Activate` to 0 early. Confirm that the rotors have stopped.
- **Switch** off exposed machines that are protected when off ([Table 5.1](#table-5-1-protective-actions-for-exposed-equipment)).
- **Close** rotatable radiators. If needed, prepare other cooling.
- **Confirm** that life support can continue with exposed equipment switched off.

## 5.5 Inspect, repair and restore {#5-5-inspect-repair-and-restore}

Confirm local departure ([Section 3.5](forecasting.html#3-5-arrival-and-departure)). Check your suit and reserves before you leave shelter, then apply the Examine and repair step of [[=SECURE]] ([Section 1.2](weather-survival.html#secure-method)). Work in this order:

1. **Check the enclosure.** Inspect windows, shutters, doors and other openings. Repair damage that threatens the occupied space first.
2. **Check life support.** Confirm cooling, power and gas supply from their actual readings.
3. **Inspect exposed equipment.** Check glass, generators, radiators and machinery for damage before use.
4. **Restore systems.** Restart life support first, then other equipment. Before you add each load, confirm that power can supply it ([Chapter 6](power-trading.html)).
5. **Replenish reserves.** Replace used gas, filters, battery charge and repair materials.
6. **Restore monitoring.** Check weather readings and communications, and reset any alerts.

Record any equipment that is still out of service, and adjust your next work plan.

Repeat these steps at each remote site.
