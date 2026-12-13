# Web manual line-art review

Equipment illustrations use a common stroke hierarchy, measured at a 1,000 px
figure width. Widths scale with the figure, including the nested SVG transforms.

| Role | Displayed weight |
| --- | --- |
| Outer outline | 1.7 px |
| Structural edge | 1.4 px |
| Part boundary | 1.25 px |
| Feature or callout leader | 1.1 px |
| Fine internal detail | 0.75–0.85 px |

Reviewed and normalized: Weather Station (3.2), TX/RX (3.4), weather scanner
(3.8), suits (4.2), rover (4.3), beacons (4.4), windows/shutters (5.2), turbines
(6.1), solar panels (6.3), and the two TX/RX control-panel close-ups. The Weather
Station and scanner previously had hairline strokes because their nested SVG
coordinate systems reduced their weights. TX/RX, rover, turbine, and solar-panel
outlines were heavier than the other equipment at the same displayed width.

Also reviewed: Tracker schematic (4.5), coverage/radio/route diagrams, terrain
contours, front diagrams, and the temperature/power charts. Those retain their
functional hierarchy: fine contour lines, dashed/reference lines, plotted curves,
and boundary emphasis do not serve the same role as equipment outlines. Glazing
patterns and solar-cell grids also remain lighter than equipment edges.

Dense equipment drawings remain text-free 1,600 px PNGs; adjustments were made to
the vector geometry before rasterization, not by blurring or eroding the images.
Callout labels remain live HTML. The PDF and in-game artwork are unchanged.

`tools/normalize-equipment-art.mjs MOD_SOURCE_ROOT` re-exports the nine numbered
equipment illustrations from the release proof. It reads that source without
modifying it and leaves the reviewed web labels/layouts intact. The source hash
and stroke changes are recorded in `equipment-line-weights.json`. The two small
control panels are maintained directly as SVGs in `templates/figures/`.
