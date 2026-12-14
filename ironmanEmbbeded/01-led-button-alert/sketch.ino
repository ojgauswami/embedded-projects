// project 1: led button alert
// press the button to toggle the alert.
// button on pin 2, led on pin 13, buzzer on pin 8.

const int button_pin = 2;   // pushbutton
const int led_pin = 13;     // led
const int buzzer_pin = 8;   // buzzer

const unsigned long debounce_ms = 50;  // ignore button noise for 50ms

int alert_on = 0;                 // 0 = off, 1 = on
int last_button_read = HIGH;      // raw reading from last loop
int button_read = HIGH;           // stable reading after debounce
unsigned long last_change_time = 0;

void setup() {
  pinMode(button_pin, INPUT_PULLUP); // no external resistor needed
  pinMode(led_pin, OUTPUT);
  pinMode(buzzer_pin, OUTPUT);

  Serial.begin(9600);
  Serial.println("led button alert - press the button");
}

void loop() {
  unsigned long now = millis();
  int reading = digitalRead(button_pin); // LOW = pressed

  // debounce stuff - wait until the reading is stable
  if (reading != last_button_read) {
    last_change_time = now;
  }

  if (now - last_change_time > debounce_ms && reading != button_read) {
    button_read = reading;

    if (button_read == LOW) {
      alert_on = !alert_on; // flip the state

      if (alert_on) {
        digitalWrite(led_pin, HIGH);
        tone(buzzer_pin, 1000);
        Serial.println("alert ON - led on, buzzer beeping");
      } else {
        digitalWrite(led_pin, LOW);
        noTone(buzzer_pin);
        Serial.println("alert OFF - led off, buzzer silent");
      }
    }
  }

  last_button_read = reading;
}
