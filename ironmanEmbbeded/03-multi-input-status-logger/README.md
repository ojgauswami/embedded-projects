# Project 3: Multi-Input Status Logger

## What It Does

The most complete project - it combines several inputs, outputs and concepts:

- **Button 1 (D2)**: toggles monitoring ON/OFF.
- **Button 2 (D3)**: acknowledges (clears) an active fault.
- **Potentiometer (A0)**: acts as a sensor. If the reading is below 10 or above 1013, the program treats it as a **sensor fault** (a realistic check for a broken/wire-disconnected sensor).
- **Green LED (D12)**: ON when monitoring is active and there is no fault.
- **Red LED (D11)**: ON when a fault is active and not yet acknowledged.
- **Serial**: prints a clean status line every 2 seconds (`STATUS | t=... | monitoring=... | pot=... | fault=...`), plus event messages when buttons are pressed or faults appear/clear.

Everything is **non-blocking** - `millis()` is used for debouncing and periodic logging, so `delay()` never appears.

## Components Needed

| Component | Quantity |
|---|---|
| Arduino Uno | 1 |
| Pushbutton | 2 |
| Potentiometer (10 kΩ) | 1 |
| LED - green | 1 |
| LED - red | 1 |
| Resistor 220 Ω (one per LED) | 2 |
| Jumper wires | several |

## Pin Connections

| Component pin | Arduino pin | Notes |
|---|---|---|
| Button 1 contact 1 | **D2** | Monitoring toggle |
| Button 1 contact 2 | **GND** | |
| Button 2 contact 1 | **D3** | Fault acknowledge |
| Button 2 contact 2 | **GND** | |
| Potentiometer SIG | **A0** | Analog input |
| Potentiometer VCC | **5V** | |
| Potentiometer GND | **GND** | |
| Green LED anode (via 220 Ω) | **D12** | Status LED |
| Green LED cathode | **GND** | |
| Red LED anode (via 220 Ω) | **D11** | Fault LED |
| Red LED cathode | **GND** | |

## Step-by-Step How It Works

1. **`setup()`** configures both buttons as `INPUT_PULLUP`, both LEDs as `OUTPUT`, starts Serial at 9600 baud.

2. **`loop()`** runs forever and does five jobs, all without `delay()`:
   - **Read + debounce buttons**: raw `digitalRead()` values are compared to the previous reading; a change resets a `millis()` timer, and the new state is only accepted after 50 ms of stability. Button 1 toggles `monitoring`; button 2 sets `fault_acked = 1`.
   - **Read the sensor**: `analogRead(pot_pin)` gives 0 - 1023.
   - **Fault detection**: if the reading is `< 10` or `> 1013`, `fault_active` is set (and a FAULT message is logged once). When the reading returns to range, the fault clears.
   - **Update LEDs**: red LED on for an unacknowledged fault, green LED on when monitoring is healthy, both off when monitoring is paused.
   - **Periodic logging**: every `log_interval_ms` (2000 ms), a one-line `STATUS` summary is printed showing elapsed time, monitoring state, pot value and fault state.

## Expected Serial Monitor Output

Open Serial Monitor at **9600 baud**:

```
multi input status logger
btn1 (pin2) = monitoring on/off, btn2 (pin3) = ack fault
turn pot to extremes to trigger a fault

STATUS | t=0s | monitoring=ON  | pot=512 | fault=none
STATUS | t=2s | monitoring=ON  | pot=512 | fault=none
btn1 pressed - monitoring OFF
STATUS | t=4s | monitoring=OFF | pot=512 | fault=none
btn1 pressed - monitoring ON
FAULT - reading out of range: 1023
STATUS | t=6s | monitoring=ON  | pot=1023 | fault=ACTIVE
btn2 pressed - fault acknowledged
STATUS | t=8s | monitoring=ON  | pot=1023 | fault=ACKED
fault cleared - reading back in range
```

(Turn the potentiometer fully clockwise to trigger the fault, fully counter-clockwise or back to middle to clear it.)
