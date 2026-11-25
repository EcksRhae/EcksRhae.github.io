---
title: "Custom Speedometer"
number: 1
category: "Mechanical / Electronics"
summary: "A compact linear motorcycle speedometer with a physical needle, a watch-inspired dial and electronic control from an existing mechanical speedometer cable."
image: "/images/custom-speedometer.svg"
alt: "Illustrative line drawing of a linear speedometer, not an actual project photograph"
---

**Development journal · 2026 · In development**

## 01 / The original concept

I wanted to build a speedometer that would fit the aesthetic of an older motorcycle without necessarily looking like a conventional motorcycle gauge. The idea was to use a linear scale with a physical needle and put some of the detail into the dial itself, much like a mechanical watch.

I also wanted the design to be relatively universal. Both the 1977 CB750 and the 1999 Shadow 600 use mechanical speedometer cables, so I figured it made more sense to work with that input than to develop an entirely new way of measuring speed.

## 02 / Mechanical arrangements

Initially I was looking at using the magnetic mechanism from an existing speedometer. The idea was to build a small gearbox to account for differences in cable ratios between bikes, then adapt the movement to a linear display.

I spent some time investigating different arrangements for transferring that movement to a needle. None of them seemed particularly worthwhile given the size of the mechanism I was trying to achieve. At that point it made more sense to deal with the cable rotation and the movement of the needle as two separate problems.

## 03 / Moving to electronic control

Rather than mechanically adapting the rotation of the cable, I could put a magnet on the end of it and read its rotation with a Hall-effect sensor. This also meant that I could calibrate the speedometer in software and leave the mechanical differences between bikes to an interchangeable cable adapter.

I considered using an LCD for a bit, but the physical needle was really the point of the project. A small stepper motor seemed like a reasonable way to retain that aspect of the design without having to rely on a mechanical speedometer movement.

<figure class="development-figure">
<svg viewBox="0 0 640 160" role="img" aria-label="Conceptual signal path from mechanical cable through sensing and control to physical pointer" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="dev-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7" fill="#9bafbd"/></marker></defs>
<g fill="#222527" stroke="#59636b"><rect x="12" y="42" width="140" height="70"/><rect x="170" y="42" width="140" height="70"/><rect x="328" y="42" width="140" height="70"/><rect x="486" y="42" width="142" height="70"/></g>
<g stroke="#9bafbd" fill="none" marker-end="url(#dev-arrow)"><path d="M152 77H168"/><path d="M310 77H326"/><path d="M468 77H484"/></g>
<g fill="#e7e8e8" font-family="sans-serif" font-size="13" text-anchor="middle"><text x="82" y="72">Mechanical</text><text x="82" y="90">cable</text><text x="240" y="72">Hall-effect</text><text x="240" y="90">sensing</text><text x="398" y="72">Software</text><text x="398" y="90">calibration</text><text x="557" y="72">Motor-driven</text><text x="557" y="90">pointer</text></g>
<g fill="#9bafbd" font-family="monospace" font-size="10"><text x="12" y="29">INPUT</text><text x="486" y="29">PHYSICAL OUTPUT</text></g>
</svg>
<figcaption>FIG. 02 / The shift to electronic measurement with an analog output. Conceptual diagram.</figcaption>
</figure>

## 04 / Packaging the mechanism

I ended up going with a toothed belt to move a small carriage carrying the needle. Initially I was working with a much longer scale, but I wanted to see if I could fit the entire assembly in the 2.5-inch space between a set of Harley-style handlebars. Ideally the mechanism would be about 58 mm wide or less, with enough room for the housing.

I wanted to use an industrial synchronous belt rather than a generic printer belt so I could take belt quality and stretch out of the equation as much as possible. The original 232 mm belt was sized around a much longer display, and the commercial 14-tooth pulley I was looking at cost about $36 on its own. Once the mounting width became a priority, neither was particularly useful as a starting point.

The belt I settled on for the current design is a 124 mm Gates 2MGT belt with 16-tooth pulleys. With two equal pulleys this puts their centers 46 mm apart and the overall pulley arrangement at roughly 56 mm, not including mounting hardware or the housing.

The pitch circumference of a 16-tooth pulley is 32 mm, so with a 124 mm loop the nominal center distance works out to (124 − 32) / 2 = 46 mm. The pitch diameter is about 10.2 mm. That gives me a useful first approximation of the mechanism's width, though the actual flanges, tension adjustment and housing still need to be accounted for.

I'm also considering a third pulley on an adjustable mount. There may be some benefit to arranging the belt in a triangle if I need more flexibility in where I place the motor, though I'd rather keep it to two pulleys if the packaging works out.

<figure class="development-figure">
<svg viewBox="0 0 640 260" role="img" aria-label="Conceptual two-pulley belt layout with 46 mm nominal center distance" xmlns="http://www.w3.org/2000/svg">
<g fill="none" stroke="#9bafbd" stroke-width="1.5"><rect x="125" y="58" width="390" height="78" rx="39"/><circle cx="164" cy="97" r="32"/><circle cx="476" cy="97" r="32"/><circle cx="164" cy="97" r="8"/><circle cx="476" cy="97" r="8"/><path d="M164 97V190M476 97V190M164 180H476M164 180l9 -4m-9 4l9 4m303 -4l-9 -4m9 4l-9 4"/><path d="M125 145V231M515 145V231M125 222H515M125 222l9 -4m-9 4l9 4m381 -4l-9 -4m9 4l-9 4"/></g>
<rect x="287" y="45" width="66" height="25" fill="#30363b" stroke="#9bafbd"/><path d="M320 45V19" stroke="#e7e8e8" stroke-width="2"/>
<g fill="#e7e8e8" font-family="monospace" font-size="13" text-anchor="middle"><text x="320" y="172">46 mm nominal centers</text><text x="320" y="214">~56 mm pulley envelope</text></g><text x="360" y="32" fill="#9bafbd" font-family="monospace" font-size="11">CARRIAGE</text>
</svg>
<figcaption>FIG. 03 / Packaging study: nominal two-pulley arrangement. Illustrative, not a manufacturing drawing.</figcaption>
</figure>

## 05 / Pulleys and carriage

I found a parametric pulley generator for OpenSCAD and have been able to export STL files for the pulley geometry. This gives me a fairly easy way to change the shaft bore, tooth count and belt width as I work out the rest of the assembly.

The current model uses 16 teeth, a 2 mm pitch, a 6 mm belt width and a 4 mm shaft bore. I'd like to use a captured metal nut and set screw rather than rely on a thread printed into the pulley itself. I also generated a flat tooth profile for the carriage clamp so I can work with the same belt geometry in CAD.

<figure class="development-figure">
<iframe src="../../models/pulley-viewer.html" title="Interactive 3D model of the exported GT2 pulley" loading="lazy" style="width:100%;height:460px;border:1px solid #3b4044;display:block;"></iframe>
<figcaption>FIG. 04 / Actual OpenSCAD STL export. Rotate or zoom to inspect the geometry. The model includes a larger outer body than the nominal belt pitch diameter; final fit still needs checking. <a href="../../models/GT2_16T_4mm_pulley.stl" download>Download STL</a>.</figcaption>
</figure>

For the carriage, I want to keep as little weight on the belt as possible. The belt should determine its position along the scale, with a separate low-friction guide keeping it from rotating. I'm planning on a two-piece clamp with a matching tooth profile so I don't have to modify the belt itself. The carriage will also hold the needle and a small magnet for homing.

For now I'm working with ABS. I looked at nylon for some of the moving parts, but until I have a mechanism to test I don't see much reason to complicate the printing process. If wear or friction turns out to be an issue, I can change the material for those particular parts.

## 06 / Electronics

I want to keep the electronics through-hole wherever practical, both for prototyping and for being able to service the instrument later. That narrowed down the options quite a bit, particularly for the motor driver.

### Measuring the cable rotation

I was looking at the Melexis US5881 and Honeywell SS441A for the Hall sensors. Both had the temperature range I was looking for, but the Honeywell part was about $9.33 compared to $0.63 for the Melexis. Given that I'm already planning on a regulated logic supply, I didn't see much benefit in paying for the wider supply range of the Honeywell part. I'd also rather use the same sensor for the carriage home position and the cable.

I have some fairly large N52 magnets on hand that should be useful for testing the sensor. For the actual mechanism I'd prefer something smaller that can be captured in the rotor and carriage. The current choice is a 6.35 × 3.17 × 1.59 mm N42SH block magnet from K&J, primarily for its size and higher temperature rating.

### Choosing the controller

I was initially working around an ATmega328P because of its familiarity and Arduino support. A Nano Every would also be convenient for bench testing, but the board itself uses surface-mount components. Once I had a better idea of what the controller actually needed to do, the 28-pin ATmega seemed unnecessarily large. The ATtiny85 went a little too far in the other direction in terms of available pins, so I settled on the 14-pin ATtiny84A as a candidate for the custom board.

### Motor and driver

The main issue with some of the smaller steppers I looked at was their step angle. The Portescap 20M020D2B is short enough to be attractive for packaging, but its 18° full steps would move the carriage about 1.6 mm at a time with the pulley I'm using. The Nanotec ST2018S0604-A is longer and more expensive, but has a 20 mm frame and a 1.8° step angle.

With the 16-tooth pulley, one revolution moves the belt 32 mm. That works out to 0.16 mm per full step with the Nanotec motor, or 0.08 mm per half step. Those are nominal increments, not measured pointer accuracy. I figured that was a reasonable starting point for the scale without having to introduce another reduction mechanism or a microstepping driver.

The two through-hole drivers I was comparing were the SN754410 and L293D. The SN754410 was less expensive in my original comparison and had a higher nominal output-current capability. Neither provides the winding-current regulation I'd get from a dedicated chopper driver, though, so I still need to establish a suitable motor supply and check voltage drop, winding current and heat dissipation on the bench. The motor is rated at 0.6 A per winding; I can't assume that connecting it to the motorcycle's 12 V supply through the driver will work.

### Power from the motorcycle

I already have relay-switched 12 V and ground available on the bike. I was comparing the L4940V5 and LM2940 for a through-hole 5 V logic regulator. The L4940V5 was the initial choice based on availability and its ratings, with a fuse, TVS and reverse-polarity protection also on the list. The LM2940 has a wider input-voltage range, which may be useful here.

The power circuit still needs some work. In particular, the proposed 18 V TVS cannot be assumed to protect a regulator with a 17 V input limit. I need to revisit the protection network, regulator input limits and thermal behavior before treating this as a vehicle-ready circuit.

## 07 / Current progress

At this point I've narrowed down the main components and the general arrangement of the mechanism. I still need to put the belt and carriage together, establish how well the cable sensing and homing work, and test the calibration against a known speed reference.

I'd like to get the mechanism working reliably before putting much more effort into the enclosure and the actual dial design. The drawings here show the proposed arrangement; the instrument has not yet been validated on the motorcycle.

<details class="development-reference">
<summary>Technical reference / component comparisons and parts list</summary>

### Component comparison — October 2026

These are the alternatives I was looking at, with indicative prices from my original research. Some of the original selections have since changed.

| Function | Options considered | Current direction |
| --- | --- | --- |
| Hall sensing | US5881 ($0.63), SS441A ($9.33) | US5881; inexpensive, wide temperature range |
| Controller | ATmega328P ($2.89), Nano Every ($12.90), ATtiny85, ATtiny84A ($1.62) | ATtiny84A; smaller through-hole package with sufficient I/O |
| Driver | SN754410 ($4.39), L293D ($10.06) | SN754410 candidate; current and thermal checks pending |
| Motor | Nanotec ST2018S0604-A ($62.10), Portescap 20M020D2B (quote) | Nanotec; finer nominal step resolution |
| Belt | Generic 2 mm belt, Gates 232 mm ($9.92), Gates 124 mm ($8.27) | Gates 124 mm; revised mounting width |
| Pulley | Commercial Gates 14T ($36.01), printed 16T | Printed 16T; adaptable bore and geometry |
| Idler | SKF 623-2Z ($12.84), reputable 623ZZ alternatives | Bearing size and mounting still to be verified |
| Magnet | Existing N52 blocks, D21SH discs, B421SH blocks | B421SH for compact high-temperature design |
| Regulator | L4940V5 ($2.68), LM2940 ($2.00) | L4940V5 candidate; protection design unresolved |

### Current purchased-component candidates

| Part | Quantity | October 2026 unit price |
| --- | ---: | ---: |
| [ATtiny84A-PU](https://www.digikey.com/en/products/detail/microchip-technology/ATTINY84A-PU/2774082) | 1 | $1.62 |
| [Melexis US5881LUA-AAA-000-BU](https://www.digikey.com/en/products/detail/melexis-technologies-nv/US5881LUA-AAA-000-BU/431876) | 2 | $0.63 |
| [SN754410NE](https://www.digikey.com/en/products/detail/texas-instruments/SN754410NE/380180) | 1 | $4.39 |
| [Nanotec ST2018S0604-A](https://www.nanotec.com/us/en/products/171-st2018-stepper-motor-nema-8) | 1 | $62.10 |
| [Gates 124-2MGT-06](https://www.motion.com/products/sku/05694818) | 1 | $8.27 |
| [K&J B421SH](https://www.kjmagnetics.com/b421sh-neodymium-high-temp-block-magnet) | 2+ (rotor count TBD) | $0.30 |
| [L4940V5](https://www.digikey.com/en/products/detail/stmicroelectronics/L4940V5/585925) | 1 candidate | $2.68 |
| [1.5KE18A TVS](https://www.digikey.com/en/products/detail/littelfuse-inc/1-5KE18A/688015) | 1 candidate | $1.06 |
| 1N5822 Schottky diode | 1 candidate | $0.71 |
| 623-series shielded bearing | TBD | $12.84 (earlier SKF option) |
| [Total Element N52 blocks](https://totalelement.com/products/1-x-3-16-x-1-16-inch-neodymium-rare-earth-block-magnets-n52-50-pack) | On hand | $27.99 / 50 historically |

The earlier $148.38 parts estimate included a commercial pulley, longer belt and ATmega328P. It is no longer the current estimate. Prices above are historical, not live quotes; the current total is not established.

### Remaining fabricated parts and hardware

| Item | Quantity / status |
| --- | --- |
| Printed 16T GT2 drive and idler pulleys | 2 minimum; optional third for packaging trials |
| Printed two-piece toothed carriage clamp | 1 assembly |
| Carriage, anti-rotation guide, end stop | 1 set; geometry TBD |
| Replaceable needle and dial | 1 each; design pending |
| Cable adapter, rotor and magnet retention | 1 assembly per instrument; bike-specific insert |
| Pulley shafts, captured nuts, set screws, fasteners | TBD after CAD |
| Housing, mounting hardware and weather seals | TBD |
| Fuse, holder, connectors and wiring | TBD after power design |
| Hall pull-ups, decoupling and regulator capacitors, programming header, PCB or protoboard | Values and quantities TBD after circuit review |

### Design references

- [OpenSCAD pulley generator](https://github.com/IanSC/openscad.pulley-generator)
- [ATtiny84A reference](https://www.microchip.com/en-us/product/ATTINY84A)
- [SN754410 datasheet](https://www.ti.com/lit/ds/symlink/sn754410.pdf)

</details>

<style>
.development-figure { margin: 28px 0 36px; border: 1px solid var(--line); background: #222527; padding: 16px; }
.development-figure svg { width: 100%; height: auto; display: block; }
.development-figure figcaption { border-top: 1px solid var(--line); padding-top: 12px; margin-top: 12px; font-family: var(--mono); font-size: 11px; color: var(--accent); }
.development-reference { border: 1px solid var(--line); padding: 16px; margin: 30px 0; }
.development-reference summary { cursor: pointer; color: var(--accent); }
.prose table { width: 100%; border-collapse: collapse; font-size: 14px; }
.prose th, .prose td { text-align: left; padding: 8px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; }
</style>
