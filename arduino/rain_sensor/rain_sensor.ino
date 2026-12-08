const int RAIN_PIN = A0;
const int WET_THRESHOLD = 907;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int rawValue = analogRead(RAIN_PIN);

  Serial.print("RAW:");
  Serial.print(rawValue);

  Serial.print(",STATUS:");
  Serial.println(rawValue >= WET_THRESHOLD ? "RAIN" : "DRY");

  delay(500);
}