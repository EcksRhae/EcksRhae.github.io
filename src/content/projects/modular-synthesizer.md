---
title: "Modular Synthesizer"
number: 3
category: "Electronics / Audio"
summary: "A long-running personal exploration of synthesis, sound design and the electronics behind them."
image: "/images/modular-synthesizer.svg"
alt: "Illustrative line drawing of Modular Synthesizer, not an actual project photograph"
---

## Getting into synthesis

Out of high school, I apprenticed under Andy Seitz, who worked out of Billings, Montana under the name The Circuit Rider. A teacher of mine in high school had recognized both my passion for music and my interest in technical problem solving, which led me to Andy.

Andy repaired older electronic instruments, including Hammond organs, Leslie speakers and classic synthesizers. This led to a particular interest of mine in synthesis and sound design, and in the circuitry that made such intricate manipulations of audio possible.

## The Circuit Rider

There is relatively little information about Andy still available online, but a few records of his work survive. His [business listing](https://www.bbb.org/us/mt/billings/profile/electronic-equipment-dealers/the-circut-rider-1296-64091665) identifies him as the owner of an electronic musical instrument repair business specializing in organs and electronic pianos. A [July 2016 Montana Lutheran Synod newsletter](https://www.montanasynod.org/uploads/3/0/9/6/30961995/07202016.pdf) also mentions an organ he had serviced around 2008.

Interestingly, some of Andy's own technical writing is still available. In April of 1995 he contributed an article to *Voice of Vision*, a quarterly newsletter published by GW Micro. He discusses his approach to documenting DOS batch files, making them readable for others and avoiding errors. He signed the article with his amateur radio callsign, WA7MDY, and the name The Circuit Rider.

> After trying to decipher other people's handiwork I resolved to document all my batch files to allow others to follow my thoughts.

— Andy Seitz, April 1995

### Surviving references

- [More on Batch Files — Voice of Vision, Vol. 3, No. 2 (April 1995)](https://www.neperos.com/article/ssp630a9fcbcbac9)
- [The Circuit Rider — historical business profile](https://www.bbb.org/us/mt/billings/profile/electronic-equipment-dealers/the-circut-rider-1296-64091665)
- [Montana Lutheran Synod — News of the Week, July 19, 2016](https://www.montanasynod.org/uploads/3/0/9/6/30961995/07202016.pdf)
- [Andy Seitz — memorial page](https://www.billingscremation.com/obituaries/Andy-Seitz?obId=18206986)

## Building my own modules

Modular synthesis was of particular interest to me because I could work with the individual processes that go into manipulating a signal and experiment with the ways they interact. It was also prohibitively expensive for me at the time, so I started building my own modules.

I put together a small electronics lab at home, sourced the individual components and did the soldering and assembly myself. Rather than buying the completed modules, I could put more of my budget toward expanding the instrument itself. This also gave me a reason to get familiar with a variety of circuits that I otherwise might not have had much occasion to work with.

The modules I built were based on existing designs. They varied quite a bit in complexity, from relatively simple signal routing and mixing circuits to programmable digital modules and a fairly involved sequencer. I was interested in the electronics in their own right, but ultimately I wanted an instrument I could use to experiment with sound design and make music.

### Analog circuitry and signal manipulation

A good deal of the usefulness of a modular synthesizer comes from the less immediately interesting modules. Being able to control the amplitude of a signal, distribute it to several other modules or mix it with another signal opens up quite a few possibilities beyond what any individual oscillator or effect can do on its own.

I built the Złob VnIcursal VCA, which gives me six channels of voltage-controlled amplification, and several small Pulp Logic utilities for selecting, splitting and mixing signals. I also built the Befaco Rampage, a dual function generator that can be used for envelopes, slew limiting and a variety of other modulation tasks.

I was interested in manipulating the audio itself as well. The WORNG LRMSMSLR provides a means of working with the mid and side components of a stereo signal. The Feedback 106 Chorus is based on the chorus associated with the Juno synthesizers, and the Recovery Cutting Room Floor provides a means of experimenting with tape-inspired modulation and delay.

### Digital control and sequencing

Two of the more involved modules I built were Ornament & Crime and the Westlicht PER|FORMER. Ornament & Crime is particularly interesting in that the same hardware can serve a number of different purposes depending on the software running on it, including quantization and modulation. The PER|FORMER is an eight-track sequencer designed to control a modular instrument through CV and gate signals.

Both are examples of something I like about modular synthesis: there is no particular need to distinguish between analog and digital electronics when putting together an instrument. Digital circuitry can be very useful for controlling and organizing what is happening in the analog circuitry, and the resulting audio can still be manipulated directly with voltage-controlled processes.

### Modules I assembled

| Module | Function |
| --- | --- |
| [Ornament & Crime](https://ornament-and-cri.me/) | Programmable CV processing and generation |
| [Złob VnIcursal VCA](https://zlobmodular.com/product/vnicursal-vca/) | Six-channel voltage-controlled amplification |
| [Befaco Rampage](https://www.befaco.org/rampage-2/) | Dual function generator |
| Recovery Cutting Room Floor | Tape-inspired delay and modulation |
| WORNG Electronics LRMSMSLR | Mid/side stereo processing |
| Pulp Logic Selecter | Signal selection |
| Pulp Logic Split | Signal distribution |
| Pulp Logic Mix-A | Signal mixing |
| Feedback Modules 106 Chorus | Juno-inspired chorus |
| [Westlicht PER\|FORMER](https://westlicht.github.io/performer/) | Eight-track CV/gate sequencer |

The [PER|FORMER firmware](https://github.com/westlicht/performer) and [hardware design files](https://github.com/westlicht/performer-hardware) are also available publicly for anyone interested in the design of the module.

## The instrument today

Over the years I purchased other modules to complement the ones I built. The idea was less to build every circuit in the synthesizer myself than to put together an instrument that suited the kinds of sounds and music I wanted to experiment with.

My [ModularGrid rack](https://modulargrid.net/e/racks/view/865544) documents the current collection. Although the rack still has its original planning title, I now own the modules shown in it. The [rack data sheet](https://modulargrid.net/e/modules_racks/data_sheet/865544) provides a more detailed inventory, including module dimensions and listed power requirements.

**Tools and methods:** Component sourcing, soldering, bench electronics tools, existing schematics and build documentation, and ModularGrid.

### Current rack reference

[View the complete rack layout and individual module documentation on ModularGrid →](https://modulargrid.net/e/racks/view/865544)

## Sound design and music

Much of the appeal of the instrument for me is being able to work directly with the individual processes that make up a sound. The routing of the audio and control signals is itself a part of the process of making music, rather than something predetermined by the instrument. Having a combination of analog circuitry, digital control, effects and sequencing gives me quite a bit of room to experiment with that relationship.

I spent several years building up the synthesizer and experimenting with sound design and analog synth music. Unfortunately, I no longer have much documentation of the individual module builds. I do still have a few short videos of the instrument in use, which I intend to add here as I recover more of the history of the project.
