// project 1: led button alert
// this project lets you turn an alert on and off with a button
// when alert is on: led lights up and buzzer beeps
// when alert is off: led is off and buzzer is silent

// pins
const int button_pin = 2;   // pushbutton - when you press this, alert toggles
const int led_pin = 13;     // led - shows if alert is on (on) or off (off)
const int buzzer_pin = 8;   // buzzer - makes sound when alert is on

// timing
const unsigned long debounce_ms = 50;  // ignore button noise for 50ms

// variables to remember state
int alert_on = 0;                 // 0 = alert off, 1 = alert on
int last_button_read = HIGH;      // button reading from last loop
int button_read = HIGH;           // stable reading after debounce
unsigned long last_change_time = 0; // when button last changed

void setup() {
  // configure pins
  pinMode(button_pin, INPUT_PULLUP); // button uses internal resistor - no extra resistor needed
  pinMode(led_pin, OUTPUT);          // led is an output we control
  pinMode(buzzer_pin, OUTPUT);       // buzzer is an output we control

  // start serial for messages
  Serial.begin(9600);
  Serial.println("led button alert - press the button");
}

void loop() {
  unsigned long now = millis(); // get current time in milliseconds
  int reading = digitalRead(button_pin); // read button: LOW = pressed, HIGH = not pressed

  // debounce - wait until the reading is stable for 50ms
  if (reading != last_button_read) {
    last_change_time = now; // remember when it changed
  }

  // if the reading stayed the same for 50ms, it's real
  if (now - last_change_time > debounce_ms && reading != button_read) {
    button_read = reading; // update the stable reading

    // if button is pressed (LOW), toggle the alert
    if (button_read == LOW) {
      alert_on = !alert_on; // flip: 0 becomes 1, 1 becomes 0

      if (alert_on) {
        // alert on - turn led on and start buzzer
        digitalWrite(led_pin, HIGH);      // led on
        tone(buzzer_pin, 1000);          // buzzer beeps at 1000 hz
        Serial.println("alert ON - led on, buzzer beeping");
      } else {
        // alert off - turn led off and stop buzzer
        digitalWrite(led_pin, LOW);       // led off
        noTone(buzzer_pin);               // buzzer off
        Serial.println("alert OFF - led off, buzzer silent");
      }
    }
  }

  last_button_read = reading; // save for next loop
}
