# Smart Rainwater Harvesting

Arduino UNO + rain sensor prototype with a browser dashboard. The Arduino reads the sensor's analog output and sends it to the website over USB serial.

## Hardware
- Arduino UNO compatible board
- Rain sensor plate + LM393 blue comparator module
- Jumper wires
- USB data cable
- Laptop/PC

No LED is required for this version.

## Wiring

| Rain sensor module | Arduino UNO |
|---|---|
| VCC | 5V |
| GND | GND |
| AO | A0 |
| DO | Not connected |

The green sensing plate plugs into the matching 2-pin connector on the blue module. Keep the Arduino and blue module dry; only expose the sensing plate to water. Do not connect a 9V battery directly to the sensor module. USB power from the laptop is enough for this basic setup.

## Observed sensor data and threshold

Readings shared during testing:
- Dry plate: about **904–905**
- Wet plate: about **907–908**

The sketch starts with `WET_THRESHOLD = 906`:
- `A0 >= 906` → Rain detected
- `A0 < 906` → No rain
- ## live website
- [ click here to visit my project ]
- (file:///C:/Users/hp/Downloads/new%20project%20folder/smart-rainwater-harvesting/index.html)

These are prototype-specific readings, not universal sensor values. Check your own dry and wet readings and adjust the threshold if needed. If the ranges overlap, collect more readings and calibrate between their stable averages.

## Upload Arduino code
1. Open `arduino/rain_sensor.ino` in Arduino IDE.
2. Connect UNO using a USB **data** cable.
3. Select **Tools → Board → Arduino UNO**.
4. Select **Tools → Port → your Arduino port** (for example COM5).
5. Click Upload.
6. Optional: open Serial Monitor at **9600 baud** and check for lines like `RAW:905,STATUS:DRY`.
7. Close Serial Monitor before connecting the website; the serial port is usually available to only one app at a time.

## Run the website
- For a quick UI preview, open `index.html` and click **Try Demo**. Demo readings are illustrative, not live sensor data.
- For hardware connection, use desktop Chrome or Edge and serve the site from HTTPS or `localhost`. Click **Connect Arduino** and select the Arduino port. The site uses the browser Web Serial API.

Local preview server (from the project folder):
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Publish on GitHub Pages
1. Create a GitHub repository, e.g. `smart-rainwater-harvesting`.
2. Upload all project files and folders. Keep `index.html` in the repository root.
3. Open **Settings → Pages**.
4. Under Build and deployment choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Open the published HTTPS site. Connect Arduino by USB, click **Connect Arduino**, and select its serial port.

## Serial data format
The sketch sends a line every ~0.5 seconds:
```text
RAW:905,STATUS:DRY
RAW:907,STATUS:RAIN
```

## Project flow
Rain sensor plate → LM393 module → Arduino UNO (A0) → USB serial → website dashboard.

## Current limitations
This prototype detects water on a rain-sensing plate and displays the status. It does not yet measure tank water level, operate a pump, filter/store water, or automatically manage a harvesting tank. Those features require additional hardware and code.

## Repository structure
```text
smart-rainwater-harvesting/
├── index.html
├── style.css
├── script.js
├── arduino/rain_sensor.ino
├── docs/wiring.md
├── README.md
├── LICENSE
└── .gitignore
```
