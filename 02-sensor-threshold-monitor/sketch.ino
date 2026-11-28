// project 2: sensor threshold monitor
// pot on pin A0 works like a sensor. we read it and check
// if the value is low, ok or high, then light the right led.

const int pot_pin = A0;      // potentiometer
const int green_led = 12;    // green led
const int red_led = 11;      // red led
const int buzzer_pin = 10;   // buzzer

const int low_threshold = 340;   // below this = low
const int high_threshold = 680;  // above this = high

const unsigned long print_interval_ms = 250; // how often to print

int last_zone = -1;                 // last zone we printed (-1 = nothing yet)
unsigned long last_print_time = 0; // last time we printed

void setup() {
  pinMode(green_led, OUTPUT);
  pinMode(red_led, OUTPUT);
  pinMode(buzzer_pin, OUTPUT);

  Serial.begin(9600);
  Serial.println("sensor threshold monitor - turn the pot knob");
  Serial.println("zones: low (<340), ok (340-680), high (>680)");
}

void loop() {
  int value = analogRead(pot_pin); // 0 to 1023

  // figure out which zone we're in
  int zone;
  if (value < low_threshold) {
    zone = 0; // low
  } else if (value > high_threshold) {
    zone = 2; // high
  } else {
    zone = 1; // ok
  }

  // set the leds and buzzer
  if (zone == 0) {
    digitalWrite(green_led, HIGH);
    digitalWrite(red_led, LOW);
    noTone(buzzer_pin);
  } else if (zone == 2) {
    digitalWrite(green_led, LOW);
    digitalWrite(red_led, HIGH);
    tone(buzzer_pin, 1200);
  } else {
    digitalWrite(green_led, LOW);
    digitalWrite(red_led, LOW);
    noTone(buzzer_pin);
  }

  // only print when the zone changes so we dont spam the serial monitor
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
    last_zone = zone;
  }

  // print the raw value every print_interval_ms using millis()
  unsigned long now = millis();
  if (now - last_print_time >= print_interval_ms) {
    last_print_time = now;
    Serial.print("reading: ");
    Serial.println(value);
  }
}
