# Project 1: LED Button Alert

## What It Does

A pushbutton controls an "alert" on the Arduino Uno:

- **Press the button** -> the alert toggles **ON**: the LED turns on and the buzzer beeps.
- **Press the button again** -> the alert toggles **OFF**: the LED turns off and the buzzer stops.
- Every press is reported on the **Serial Monitor**.
- A simple debounce routine makes sure one physical press is only registered once, even though mechanical buttons "bounce" for a few milliseconds.

## Components Needed

| Component | Quantity |
|---|---|
| Arduino Uno | 1 |
| Pushbutton (tactile switch) | 1 |
| LED (any color, red shown here) | 1 |
| Resistor 220 ohm (for the LED) | 1 |
| Buzzer (active/piezo) | 1 |
| Jumper wires | several |

> No external pull-up resistor is needed for the button - the code uses the Arduino's internal `INPUT_PULLUP`.

## Pin Connections

| Component pin | Arduino pin | Notes |
|---|---|---|
| Pushbutton contact 1 (`1.l`) | **D2** | Digital input |
| Pushbutton contact 2 (`2.l`) | **GND** | Other side of button to ground |
| LED anode (through 220 ohm resistor) | **D13** | Digital output (also the built-in LED pin) |
| LED cathode | **GND** | |
| Buzzer positive (`2`) | **D8** | Driven with `tone()` |
| Buzzer negative (`1`) | **GND** | |

## Step-by-Step How It Works

1. **`setup()`** runs once:
   - `button_pin` is set to `INPUT_PULLUP`, so it reads `HIGH` when the button is open and `LOW` when pressed.
   - `led_pin` and `buzzer_pin` are set to `OUTPUT`.
   - `Serial.begin(9600)` opens the serial port for messages.

2. **`loop()`** runs forever:
   - `digitalRead(button_pin)` reads the raw button state.
   - The **debounce** block compares the raw reading with the previous one. If it changed, it records the time with `millis()`. Only after the reading has been stable for `debounce_ms` (50 ms) is it accepted as a real press.
   - When a press is accepted (`button_read == LOW`), `alert_on` is flipped (`!alert_on`).
   - If the alert is now ON: `digitalWrite(led_pin, HIGH)` lights the LED and `tone(buzzer_pin, 1000)` starts the buzzer.
   - If the alert is now OFF: `digitalWrite(led_pin, LOW)` and `noTone(buzzer_pin)` silence everything.
   - A message is printed to the Serial Monitor describing the new state.

## Expected Serial Monitor Output

Open the Serial Monitor at **9600 baud**. You should see:

```
led button alert - press the button
alert ON - led on, buzzer beeping
alert OFF - led off, buzzer silent
alert ON - led on, buzzer beeping
```

(One line per press, alternating ON/OFF.)
