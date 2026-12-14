# Project 2: Sensor Threshold Monitor

## What It Does

A potentiometer is used as a stand-in for a real analog sensor (like a light or temperature sensor).
The Arduino reads its value with `analogRead()` on pin **A0** (range 0 - 1023) and compares it
against two thresholds:

| Zone | Condition | Outputs |
|---|---|---|
| LOW | value < 340 | Green LED ON, red LED OFF, buzzer OFF |
| OK | 340 - 680 | All LEDs OFF, buzzer OFF |
| HIGH | value > 680 | Red LED ON, green LED OFF, buzzer beeping |

Status messages are printed to the Serial Monitor **only when the zone changes** (clean log),
plus the raw reading is printed every 250 ms using non-blocking `millis()` timing.

## Components Needed

| Component | Quantity |
|---|---|
| Arduino Uno | 1 |
| Potentiometer (10 kΩ) | 1 |
| LED - green | 1 |
| LED - red | 1 |
| Resistor 220 Ω (one per LED) | 2 |
| Buzzer (piezo) | 1 |
| Jumper wires | several |

## Pin Connections

| Component pin | Arduino pin | Notes |
|---|---|---|
| Potentiometer SIG | **A0** | Analog input |
| Potentiometer VCC | **5V** | Power |
| Potentiometer GND | **GND** | Ground |
| Green LED anode (via 220 Ω) | **D12** | Digital output |
| Green LED cathode | **GND** | |
| Red LED anode (via 220 Ω) | **D11** | Digital output |
| Red LED cathode | **GND** | |
| Buzzer positive (`2`) | **D10** | Driven with `tone()` |
| Buzzer negative (`1`) | **GND** | |

## Step-by-Step How It Works

1. **`setup()`** sets the LED and buzzer pins as `OUTPUT`, starts `Serial` at 9600 baud, and prints a header.

2. **`loop()`** runs forever:
   - `analogRead(pot_pin)` reads the potentiometer position (0 - 1023).
   - A simple `if / else if / else` picks the zone: LOW (< 340), HIGH (> 680), or OK in between.
   - `digitalWrite()` turns the correct LED on/off and `tone()` / `noTone()` controls the buzzer.
   - If the zone is different from `last_zone`, a status line is printed and `last_zone` is updated.
   - Every 250 ms (`print_interval_ms`) the raw reading is printed using `millis()` - **no `delay()`**, so the board stays responsive.

## Expected Serial Monitor Output

Open Serial Monitor at **9600 baud**. Turning the knob fully counter-clockwise:

```
sensor threshold monitor - turn the pot knob
zones: low (<340), ok (340-680), high (>680)

zone LOW (value=0) - green led on
reading: 0
reading: 3
...
zone OK (value=512) - everything off
reading: 512
...
zone HIGH (value=1023) - red led on, buzzer on
```

(One zone message per change, then "reading:" lines every 250 ms.)
