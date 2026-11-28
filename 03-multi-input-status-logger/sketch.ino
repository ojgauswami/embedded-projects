// project 3: multi input status logger
// two buttons, one pot, two leds. prints a status line every 2
// seconds. also checks if the pot reading looks broken (fault).
//
// button 1 (pin 2) = turn monitoring on/off
// button 2 (pin 3) = acknowledge the fault
// pot (pin A0) = sensor, fault if reading <10 or >1013

const int button1_pin = 2;   // monitoring toggle
const int button2_pin = 3;   // fault acknowledge
const int pot_pin = A0;      // sensor
const int green_led = 12;    // ok light
const int red_led = 11;      // fault light

const int fault_low = 10;    // below this = broken sensor
const int fault_high = 1013; // above this = broken sensor

const unsigned long debounce_ms = 50;
const unsigned long log_interval_ms = 2000; // status every 2 sec

// button 1 debounce vars
int btn1_stable = HIGH;
int btn1_last = HIGH;
unsigned long btn1_change_time = 0;

// button 2 debounce vars
int btn2_stable = HIGH;
int btn2_last = HIGH;
unsigned long btn2_change_time = 0;

int monitoring = 1;   // 1 = on, 0 = off
int fault_active = 0; // 1 = fault right now
int fault_acked = 0;  // 1 = fault was acknowledged

unsigned long last_log_time = 0;

void setup() {
  pinMode(button1_pin, INPUT_PULLUP);
  pinMode(button2_pin, INPUT_PULLUP);
  pinMode(green_led, OUTPUT);
  pinMode(red_led, OUTPUT);

  Serial.begin(9600);
  Serial.println("multi input status logger");
  Serial.println("btn1 (pin2) = monitoring on/off, btn2 (pin3) = ack fault");
  Serial.println("turn pot to extremes to trigger a fault");
}

void loop() {
  unsigned long now = millis();

  // ---- read and debounce button 1 ----
  int read1 = digitalRead(button1_pin); // LOW = pressed
  if (read1 != btn1_last) {
    btn1_change_time = now;
  }
  if (now - btn1_change_time > debounce_ms && read1 != btn1_stable) {
    btn1_stable = read1;
    if (btn1_stable == LOW) {
      monitoring = !monitoring;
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
      fault_acked = 1;
      Serial.println("btn2 pressed - fault acknowledged");
    }
  }
  btn2_last = read2;

  // ---- read the sensor ----
  int pot_value = analogRead(pot_pin); // 0 to 1023

  // ---- fault check: reading stuck at an extreme means broken sensor ----
  if (pot_value < fault_low || pot_value > fault_high) {
    if (fault_active == 0) {
      Serial.print("FAULT - reading out of range: ");
      Serial.println(pot_value);
    }
    fault_active = 1;
    fault_acked = 0; // new fault needs a new ack
  } else {
    if (fault_active == 1) {
      Serial.println("fault cleared - reading back in range");
    }
    fault_active = 0;
    fault_acked = 0;
  }

  // ---- update the leds ----
  if (fault_active == 1 && fault_acked == 0) {
    digitalWrite(red_led, HIGH);   // fault, not acked yet
    digitalWrite(green_led, LOW);
  } else if (monitoring == 1) {
    digitalWrite(red_led, LOW);
    digitalWrite(green_led, HIGH); // all good
  } else {
    digitalWrite(red_led, LOW);    // monitoring paused
    digitalWrite(green_led, LOW);
  }

  // ---- print status every log_interval_ms ----
  if (now - last_log_time >= log_interval_ms) {
    last_log_time = now;

    Serial.print("STATUS | t=");
    Serial.print(now / 1000);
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
