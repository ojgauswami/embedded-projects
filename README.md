# Embedded Projects (Arduino Uno)

A beginner-friendly collection of three Arduino Uno projects written in simple, well-commented
C/C++ (`sketch.ino`). Each project folder also contains a **Wokwi `diagram.json`** circuit file
and a **`README.md`** explaining the circuit, the code and the expected Serial Monitor output.

## Projects

| # | Project | Key concepts | Inputs | Outputs |
|---|---|---|---|---|
| 01 | [led-button-alert](01-led-button-alert) | Debounced button, toggle logic, `tone()` buzzer | 1 pushbutton (D2) | LED (D13), buzzer (D8) |
| 02 | [sensor-threshold-monitor](02-sensor-threshold-monitor) | `analogRead()`, threshold `if/else`, zone status | Potentiometer (A0) | Green LED (D12), red LED (D11), buzzer (D10) |
| 03 | [multi-input-status-logger](03-multi-input-status-logger) | Non-blocking `millis()`, debounce, fault detection, periodic logging | 2 pushbuttons (D2, D3) + potentiometer (A0) | Green LED (D12), red LED (D11), Serial status log |

## Quick Pin Summary

| Project | Button(s) | Sensor | LEDs | Buzzer |
|---|---|---|---|---|
| 01 | D2 | - | D13 | D8 |
| 02 | - | A0 (pot) | D11 red, D12 green | D10 |
| 03 | D2, D3 | A0 (pot) | D11 red, D12 green | - |

All buttons use `INPUT_PULLUP` (no external resistors needed). LEDs are driven through 220 Ω resistors.

## Suggested Learning Order

Study the projects **one at a time, in this order**:

1. **`01-led-button-alert`** - Start here. Learn `pinMode`, `digitalRead`, `digitalWrite`, `Serial`,
   and the basic debounce pattern using `millis()`.
2. **`02-sensor-threshold-monitor`** - Next, learn `analogRead()`, threshold comparisons with
   `if / else if / else`, and printing sensor values periodically without blocking.
3. **`03-multi-input-status-logger`** - Finally, combine everything: multiple debounced buttons,
   analog sensing, fault detection, status LEDs and a clean periodic Serial log - all non-blocking.

## How to Use Each Project

- **Real hardware**: open the project's folder in the Arduino IDE, open `sketch.ino`, wire the
  circuit per the README's pin table, and upload to your Arduino Uno.
- **Simulation**: open the project's `diagram.json` at [wokwi.com](https://wokwi.com), paste your
  `sketch.ino` into the editor, and press play.

Each project README contains: What It Does, Components Needed, Pin Connections, Step-by-Step
How It Works, and Expected Serial Monitor Output.

