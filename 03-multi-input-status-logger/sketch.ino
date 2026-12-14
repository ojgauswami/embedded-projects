// project 3: multi input status logger
// this is the biggest project - it has 2 buttons, 1 sensor (potentiometer), and 2 leds
// it shows a status line every 2 seconds on serial
// button 1 = turn monitoring on/off
// button 2 = acknowledge (clear) a fault
// potentiometer = if reading is too low or too high, it's a fault
// green led = system is ok (monitoring on, no fault)
// red led = fault is active

// pins
const int button1_pin = 2;   // button 1 - toggle monitoring on/off
const int button2_pin = 3;   // button 2 - acknowledge fault
const int pot_pin = A0;      // potentiometer - acts like a sensor
const int green_led = 12;    // green led - on when system is ok
const int red_led = 11;      // red led - on when there's a fault

// fault thresholds - if pot reading is outside this range, it's a fault
const int fault_low = 10;    // below this = sensor might be broken
const int fault_high = 1013; // above this = sensor might be broken

// timing
const unsigned long debounce_ms = 50;           // button debounce time
const unsigned long log_interval_ms = 2000;     // print status every 2 seconds

// button 1 debounce variables
int btn1_stable = HIGH;              // stable reading after debounce
int btn1_last = HIGH;                // raw reading from last loop
unsigned long btn1_change_time = 0;  // when button last changed

// button 2 debounce variables
int btn2_stable = HIGH;
int btn2_last = HIGH;
unsigned long btn2_change_time = 0;

// system state
int monitoring = 1;   // 1 = monitoring on, 0 = monitoring off
int fault_active = 0; // 1 = fault right now, 0 = no fault
int fault_acked = 0;  // 1 = fault was acknowledged by button 2

unsigned long last_log_time = 0; // last time we printed status

void setup() {
  // configure pins
  pinMode(button1_pin, INPUT_PULLUP); // button 1 uses internal resistor
  pinMode(button2_pin, INPUT_PULLUP); // button 2 uses internal resistor
  pinMode(green_led, OUTPUT);         // green led is output
  pinMode(red_led, OUTPUT);           // red led is output

  // start serial for messages
  Serial.begin(9600);
  Serial.println("multi input status logger");
  Serial.println("btn1 (pin2) = monitoring on/off, btn2 (pin3) = ack fault");
  Serial.println("turn pot to extremes to trigger a fault");
}

void loop() {
  unsigned long now = millis(); // current time in milliseconds

  // ---- read and debounce button 1 ----
  int read1 = digitalRead(button1_pin); // LOW = pressed
  if (read1 != btn1_last) {
    btn1_change_time = now; // remember when it changed
  }
  // if stable for 50ms, update
  if (now - btn1_change_time > debounce_ms && read1 != btn1_stable) {
    btn1_stable = read1;
    if (btn1_stable == LOW) {
      monitoring = !monitoring; // flip monitoring on/off
      Serial.print("btn1 pressed - monitoring ");
      Serial.println(monitoring ? "ON" : "OFF");
    }
  }
  btn1_last = read1;

  // ---- read and debounce button 2 ----
  int read2 = digitalRead(button2_pin);
  if (read2 != btn2_last) {
    btn2_change_time = now;
  }
  if (now - btn2_change_time > debounce_ms && read2 != btn2_stable) {
    btn2_stable = read2;
    if (btn2_stable == LOW) {
      fault_acked = 1; // acknowledge the fault
      Serial.println("btn2 pressed - fault acknowledged");
    }
  }
  btn2_last = read2;

  // ---- read the sensor (potentiometer) ----
  int pot_value = analogRead(pot_pin); // 0 to 1023

  // ---- fault detection ----
  // if reading is at an extreme, the sensor might be broken (fault)
  if (pot_value < fault_low || pot_value > fault_high) {
    if (fault_active == 0) {
      Serial.print("FAULT - reading out of range: ");
      Serial.println(pot_value);
    }
    fault_active = 1;    // fault is active
    fault_acked = 0;      // new fault needs a new acknowledge
  } else {
    if (fault_active == 1) {
      Serial.println("fault cleared - reading back in range");
    }
    fault_active = 0;    // no fault
    fault_acked = 0;
  }

  // ---- update the leds ----
  if (fault_active == 1 && fault_acked == 0) {
    // fault active and not acknowledged - red led on
    digitalWrite(red_led, HIGH);
    digitalWrite(green_led, LOW);
  } else if (monitoring == 1) {
    // monitoring on and no fault - green led on
    digitalWrite(red_led, LOW);
    digitalWrite(green_led, HIGH);
  } else {
    // monitoring paused - both leds off
    digitalWrite(red_led, LOW);
    digitalWrite(green_led, LOW);
  }

  // ---- print status every 2 seconds ----
  if (now - last_log_time >= log_interval_ms) {
    last_log_time = now;

    Serial.print("STATUS | t=");
    Serial.print(now / 1000); // seconds since start
    Serial.print("s | monitoring=");
    Serial.print(monitoring ? "ON " : "OFF");
    Serial.print(" | pot=");
    Serial.print(pot_value);
    Serial.print(" | fault=");
    if (fault_active == 1) {
      Serial.print(fault_acked ? "ACKED" : "ACTIVE");
    } else {
      Serial.print("none");
    }
    Serial.println();
  }
}
