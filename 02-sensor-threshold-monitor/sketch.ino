// project 2: sensor threshold monitor
// this project reads a potentiometer (a knob) like a sensor
// it checks if the value is low, ok, or high and shows it with leds
// low (below 340) = green led on
// high (above 680) = red led on + buzzer
// ok (in between) = everything off

// pins
const int pot_pin = A0;      // potentiometer - gives a number 0 to 1023 when you turn the knob
const int green_led = 12;    // green led - on when value is low
const int red_led = 11;      // red led - on when value is high
const int buzzer_pin = 10;   // buzzer - beeps when value is high

// thresholds - where we split low, ok, high
const int low_threshold = 340;   // below this = low
const int high_threshold = 680;  // above this = high

// timing
const unsigned long print_interval_ms = 250; // print reading every 250ms

// variables
int last_zone = -1;                 // last zone we printed (-1 = nothing yet)
unsigned long last_print_time = 0; // last time we printed

void setup() {
  // configure pins
  pinMode(green_led, OUTPUT);   // green led is output
  pinMode(red_led, OUTPUT);     // red led is output
  pinMode(buzzer_pin, OUTPUT);   // buzzer is output

  // start serial for messages
  Serial.begin(9600);
  Serial.println("sensor threshold monitor - turn the pot knob");
  Serial.println("zones: low (<340), ok (340-680), high (>680)");
}

void loop() {
  // read the potentiometer - gives 0 to 1023
  int value = analogRead(pot_pin);

  // figure out which zone the value is in
  int zone;
  if (value < low_threshold) {
    zone = 0; // low zone
  } else if (value > high_threshold) {
    zone = 2; // high zone
  } else {
    zone = 1; // ok zone (middle)
  }

  // set leds and buzzer based on zone
  if (zone == 0) {
    // low - green led on, everything else off
    digitalWrite(green_led, HIGH);  // green led on
    digitalWrite(red_led, LOW);      // red led off
    noTone(buzzer_pin);              // buzzer off
  } else if (zone == 2) {
    // high - red led on + buzzer beeping
    digitalWrite(green_led, LOW);    // green led off
    digitalWrite(red_led, HIGH);    // red led on
    tone(buzzer_pin, 1200);          // buzzer beeps at 1200 hz
  } else {
    // ok - everything off
    digitalWrite(green_led, LOW);    // green led off
    digitalWrite(red_led, LOW);      // red led off
    noTone(buzzer_pin);              // buzzer off
  }

  // print a message only when the zone changes - keeps serial clean
  if (zone != last_zone) {
    if (zone == 0) {
      Serial.print("zone LOW (value=");
      Serial.print(value);
      Serial.println(") - green led on");
    } else if (zone == 2) {
      Serial.print("zone HIGH (value=");
      Serial.print(value);
      Serial.println(") - red led on, buzzer on");
    } else {
      Serial.print("zone OK (value=");
      Serial.print(value);
      Serial.println(") - everything off");
    }
    last_zone = zone; // remember the new zone
  }

  // print the raw value every 250ms using millis() - no delay() needed
  unsigned long now = millis();
  if (now - last_print_time >= print_interval_ms) {
    last_print_time = now;
    Serial.print("reading: ");
    Serial.println(value);
  }
}
