# Retro Museum AI — Hardware Architecture & Bill of Materials

**Document:** HW-001\
**Version:** 1.0\
**Prepared:** 14 November 2026\
**Project:** Conversational bilingual audio guide for a black IKEA TROFAST retro-computer and console display\
**Companion:** [Voice guide design](../guide/design.md)

Original cabinet plans © Dan Adrian Paraschiv, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Photographs by Dan Adrian Paraschiv are all rights reserved.

## 1. Objective and agreed configuration

Build a compact audio guide that can hear visitors speaking **Romanian or English**, answer through a speaker, and eventually react to the exhibit a visitor selects. The first version is intentionally **cloud-assisted**, not a locally hosted LLM.

**Reuse these devices already owned:**

- **HyperX QuadCast S** — USB microphone; four pickup patterns (cardioid, omnidirectional, stereo, bidirectional), physical gain control, tap-to-mute, RGB lighting, 3.5 mm monitoring output.
- **Google Home Mini (1st generation)** — **Bluetooth A2DP speaker only**, powered by its own original supply. Its internal microphones are **not** exposed to custom Raspberry Pi applications.

**Purchase:** Raspberry Pi 5 (4 GB), official 27 W supply, case *with integrated fan*, and a microSD card. Add a large physical talk button and a front panel only after testing the basic audio pipeline.

> **Important compatibility decision:** The official Raspberry Pi 5 case already includes a cooling fan and heatsink. Do **not** purchase the official Active Cooler as an extra for this configuration. The Active Cooler is a valid *alternative* for an open custom enclosure, not part of the baseline BoM.

## 2. Physical and electrical system

```text
           VISITOR (RO / EN)
                    |
                    v
       HyperX QuadCast S (USB-C)
                    |
               USB data cable
                    |
         Raspberry Pi 5 (4 GB)
          |        |        |
          |        |        +---- GPIO button (optional)
          |        +------------- Wi-Fi / Ethernet to cloud AI
          |
          +---- Bluetooth A2DP ----> Google Home Mini
                                          |
                                    its own PSU

   Pi power: official 27 W USB-C PSU -> mains
```

**Audio direction:** HyperX microphone → Raspberry Pi → cloud voice service → Raspberry Pi → Google Home Mini. There is no wired audio path between the Pi and Home Mini.

**Limitations of the chosen equipment:**

1. The QuadCast S is an excellent desktop microphone but **not a far-field beamforming array**. Plan for one speaking point roughly 0.5–1 m in front of the mic, then validate at greater distances.
2. Google Home Mini Bluetooth playback can add latency and can reconnect unreliably after reboot. For v1, begin with **press-to-start and half-duplex/floor-control** (pause mic-to-cloud while assistant speaks). Enable barge-in only when measured echo performance is acceptable.
3. The QuadCast's HyperX NGENUITY RGB effects are not a dependable programmable status interface on Raspberry Pi/Linux. Use an independent LED/button indicator for the guide's official listening status.
4. Raspberry Pi 5 has **no built-in 3.5 mm analogue audio jack**. If replacing the Mini later, use a USB audio device or a compatible powered output solution. The HyperX headphone output may appear as a USB playback endpoint, but verify it before designing around it.

## 3. Romanian suppliers — purchase-ready BoM

Prices are **snapshots checked 14 November 2026**; exact live product pages and category pages sometimes disagree due to cached stock/price states. Treat this as a procurement estimate, recheck at checkout. RON amounts below include VAT where the retailer lists consumer prices.

### 3.1 Baseline (needed to run the first prototype)

| # | Part | Qty | Romanian supplier / purchase link | Price (RON) | Status / notes |
|---|---|---:|---|---:|---|
| H01 | Raspberry Pi 5, **4 GB** | 1 | [Optimus Digital — Pi 5 4GB](https://www.optimusdigital.ro/en/raspberry-pi-boards/12928-raspberry-pi-5-4gb.html) | **639.00** | Category listing showed 639 lei in stock; individual cached page may show a different price/stock. |
| H02 | Official Raspberry Pi **27 W USB-C** EU power supply | 1 | [Optimus Digital — 27 W PSU](https://www.optimusdigital.ro/en/289-power-supplies) | **66.99** | Official 5.1 V / 5 A output recommended for Pi 5. |
| H03 | Official Pi 5 **black/grey case with built-in fan** | 1 | [Optimus Digital — Pi 5 case](https://www.optimusdigital.ro/en/cases/12943-raspberry-pi-case-for-pi-5-black-grey.html) | **55.99** | **Integrated PWM fan/heatsink included.** |
| H04 | Quality 64 GB microSDXC, A1/A2 preferred | 1 | [Altex — memory cards](https://altex.ro/carduri-memorie-telefon/cpl/) | **65.00 estimate** | Select a reputable brand, UHS-I; no specific currently priced SKU verified. |
| H05 | HyperX QuadCast S + its USB cable | 1 | **Already owned** | **0** | Plug into one Pi USB-A port using USB-C ↔ USB-A data cable. |
| H06 | Google Home Mini + its supply | 1 | **Already owned** | **0** | Bluetooth A2DP sink; first-generation model. |

**Baseline subtotal: 826.98 RON** (excluding shipping, any already-owned microSD/USB cables, and API fees).

### 3.2 Optional museum integration (buy only after audio proof-of-concept)

| # | Part | Qty | Romanian supplier / link | Price (RON) | Notes |
|---|---|---:|---|---:|---|
| H07 | Metal non-latching RGB button, 3–6 V | 1 | [Bitmi — RGB push button](https://www.bitmi.ro/products/buton-metalic-fara-retinere-rgb-3-6v-12616) | **29.04** | **Currently shown unavailable** on the current product page. Substitute another momentary normally-open button if needed. |
| H08 | GPIO hookup wire, connectors, resistors/driver if LED used | 1 set | [Bitmi — components](https://www.bitmi.ro/componente-electronice/bitmi) or [Optimus Digital](https://www.optimusdigital.ro/en/) | **30 estimate** | Button contacts go to 3.3 V GPIO logic; LEDs may need a transistor/driver. |
| H09 | Removable black front fascia / cable grommets / hardware | 1 set | DIY / Romanian local fabrication shop | **80 estimate** | Exact cutout dimensions depend on the mounting method and actual button. |
| H10 | Short USB extension / cable-management accessories | as needed | local electronics retailer | **20–50 estimate** | Avoid long passive extension runs. |

**Baseline + H07–H09: 966.02 RON** before delivery (button availability not guaranteed). With shipping, a USB accessory, and a small contingency, plan **~1,000–1,150 RON**. This is materially below the earlier plan because the ReSpeaker and separate speaker are unnecessary.

### 3.3 Do not purchase for v1

- ReSpeaker array (only reconsider if true far-field pickup is required).
- Separate wired speaker (keep as fallback if Mini Bluetooth latency is unacceptable).
- Official Pi 5 Active Cooler **in addition to** the fan-equipped official case.
- AI HAT, accelerator or 8 GB Pi upgrade (the large LLM runs in the cloud).
- Touchscreen, individual shelf LED drivers or NFC readers (future stages).

## 4. Placement inside the black TROFAST display

The IKEA TROFAST units previously discussed are approximately **44 cm wide × 30 cm deep × 145 cm high**. Measurements should be confirmed on the actual unit before cutting or drilling.

**Proposed layout**

- **Microphone:** place QuadCast S on a small stand or 3/8-inch / 5/8-inch-compatible arm, exposed to the visitor, ideally outside a compartment so fabric, glass and cabinetry do not block sound. HyperX documents mounting-adapter compatibility; inspect the exact adapter you own.
- **Speaker:** keep Google Home Mini **outside a closed cupboard** with its sound outlet unobstructed. Put it away from the microphone's sensitive direction; begin ~50–100 cm apart if the furniture permits.
- **Pi:** inside the rear/side service space in the official case, with airflow on all sides and easy access to power, microSD and USB.
- **Talk button:** on a black front fascia at an accessible visitor height. A single press starts/stops a conversation; physical HyperX tap-to-mute acts as another local control but is not a substitute for software session state.
- **Cable routing:** low-voltage cabling fastened to the rear; no loose wires near retro computers; use strain relief. Keep 230 V power adapters and mains connections in intact approved enclosures/power strips.

**Suggested installation sequence:** bench test first → choose visitor speaking position → test Bluetooth and acoustic feedback → mark the faceplate cutout → mount the button → dress cables → re-test with exhibits in place.

## 5. Button wiring (optional, v2)

Use a momentary normally-open switch and the Pi's internal pull-up:

```text
Pi GPIO17 (physical pin 11) ---- [normally-open button] ---- GND (pin 9)
```

Software: configure `Button(17, pull_up=True)` via `gpiozero`; pressing pulls the input low.

**Safety:** Pi GPIOs are **3.3 V only**. Do not feed 5 V or other external voltages into GPIO17. For an illuminated RGB button, power the LED channels according to their datasheet using appropriate resistors and transistor/MOSFET drivers when necessary; never infer LED pin polarity from the button's appearance. When the RGB model is out of stock, use a basic momentary button and an independent status LED.

## 6. Initial assembly / power-up checklist

1. Fit the Pi in its **official fan-equipped case** following Raspberry Pi's instructions; connect the integrated fan to the Pi 5 fan connector.
2. Flash the current **Raspberry Pi OS Lite 64-bit** image to the microSD using Raspberry Pi Imager. Configure username, SSH and Wi-Fi (or use Ethernet).
3. Connect the HyperX QuadCast S over USB and power the Pi from the official 27 W adapter. Use the Home Mini's existing independent power supply.
4. On Pi, check USB and audio capture: `lsusb`, `arecord -l`, `wpctl status` (depending on installed audio stack).
5. On a separate mobile device, put the Google Home Mini into Bluetooth pairing mode using the Google Home app: speaker tile → Settings → Audio → Paired Bluetooth devices → Enable pairing mode.
6. On Pi, use `bluetoothctl` to `scan on`, `pair <MAC>`, `trust <MAC>`, `connect <MAC>`; then select the Mini's Bluetooth audio sink using PipeWire/WirePlumber or the installed audio manager.
7. Record a 5-second Romanian sample from the QuadCast S and play it through the Google Home Mini. Repeat in English.
8. Confirm operation after **Pi reboot, Home Mini power cycle and Wi-Fi reconnect**. Measure reconnection times rather than assuming persistence.
9. Only after successful audio-loop tests, mount everything in the TROFAST and run the software acceptance tests described in the companion document.

## 7. Audio calibration and acceptance criteria

**Recommended first settings:** QuadCast cardioid pattern, sensitive side toward visitor, modest gain (avoid clipping), Mini at moderate volume, manual press-to-start. Compare with omni if multiple visitors gather around the unit.

| Test | Expected result |
|---|---|
| USB enumeration | Microphone recognized after cold boot |
| Recording quality | RO and EN phrases intelligible from marked visitor position; no clipping |
| Bluetooth pairing | Mini recognized as an audio output device |
| Answer playback | Clear speech without dropouts at normal volume |
| Echo safety | During spoken answer, assistant does not treat its own voice as a new question |
| Tap-to-mute | HyperX mute visibly stops recording; application handles muted input gracefully |
| Network loss | Cloud conversation stops cleanly and a local fallback/status message is available |
| Thermal behavior | No overheating or CPU throttling in prolonged demonstration |
| Serviceability | Pi SD, USB, reset/power and wiring accessible without disturbing exhibits |

## 8. Risks and fallback choices

| Risk | Mitigation / alternative |
|---|---|
| Mini fails to auto-connect after restart | Auto-reconnect service and health check; prefer wired powered speaker if persistent |
| Bluetooth latency hurts interruptibility | Start half-duplex, gate microphone while speaking; later use a wired powered speaker |
| Visitors speak from across the room | Move mic forward, increase signage, or replace with a ReSpeaker-type far-field array |
| RGB status ambiguous | Dedicated software-driven LED/button ring; never equate microphone RGB with model state |
| Pi power warning | Use official supply and avoid unpowered, high-draw USB accessories |
| Enclosure gets warm | Keep vents clear; never box Pi in airtight foam or behind solid fabric |
| Different Pi case/cooler compatibility | Use the official fan case **or** an open custom mount with Active Cooler, not both by default |

## 9. Primary technical and supplier references

Checked 14 November 2026:

- Optimus Digital, Raspberry Pi 5 category and current listing: <https://www.optimusdigital.ro/en/205-raspberry-pi>
- Official 27 W supply from Optimus: <https://www.optimusdigital.ro/en/289-power-supplies>
- Official case listing: <https://www.optimusdigital.ro/en/cases/12943-raspberry-pi-case-for-pi-5-black-grey.html>
- Official Raspberry Pi 5 case with integrated fan: <https://www.raspberrypi.com/products/raspberry-pi-5-case/>
- Official Pi 5 power supply specification: <https://www.raspberrypi.com/products/27w-power-supply/>
- HyperX QuadCast S official specifications: <https://hyperx.com/products/hyperx-quadcast-s-usb-microphone>
- HyperX microphone controls: <https://supportcenter.hyperx.com/articles/quadcast-s/hyperx-quadcast-s-overview/68d6a7121498c079f6b33923>
- Google Home Bluetooth audio from computer: <https://support.google.com/googlehome/answer/7381505?hl=en>
- Google Home Mini first-gen hardware / A2DP profiles: <https://support.google.com/googlehome/answer/7072284>
- Google Nest support community: Mini mic cannot be used as Bluetooth mic: <https://www.googlenestcommunity.com/t5/Speakers-and-Displays/Possible-to-use-Home-Mini-as-bluetooth-speakerphone/m-p/94563>
- Bitmi RGB button (out of stock at check): <https://www.bitmi.ro/products/buton-metalic-fara-retinere-rgb-3-6v-12616>

---

**Hardware purchasing decision:** Buy **H01–H04 only**. Reuse your HyperX microphone and Google Home Mini. Confirm bidirectional cloud dialogue on a bench before paying for cabinetry and controls.
