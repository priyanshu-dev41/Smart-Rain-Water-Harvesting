const $ = (id) => document.getElementById(id);

let demoTimer = null;
let port = null;
let reader = null;
let keepReading = false;

function showReading(value, status = null) {
    const n = Number(value);
    const condition = status || (n >= 907 ? "RAIN DETECTED" : "NO RAIN");

    $("conditionValue").textContent = condition;
    $("sensorValue").textContent = n;
    $("lastUpdate").textContent = new Date().toLocaleTimeString();
}

function stopDemo() {
    if (demoTimer) {
        clearInterval(demoTimer);
        demoTimer = null;
    }
}

$("demoBtn").addEventListener("click", () => {
    stopDemo();

    $("connectionStatus").textContent = "Demo mode active";

    demoTimer = setInterval(() => {
        const value = Math.floor(Math.random() * 1024);
        showReading(value);
    }, 1500);
});

$("connectBtn").addEventListener("click", async () => {
    try {
        stopDemo();

        if (!("serial" in navigator)) {
            alert("Web Serial is not supported. Please use Chrome or Edge on your laptop.");
            return;
        }

        port = await navigator.serial.requestPort();
        await port.open({ baudRate: 9600 });

        $("connectionStatus").textContent = "Arduino connected";

        keepReading = true;
        const decoder = new TextDecoderStream();
        port.readable.pipeTo(decoder.writable).catch(() => {});
        reader = decoder.readable.getReader();

        let buffer = "";

        while (keepReading) {
            const { value, done } = await reader.read();
            if (done) break;

            buffer += value;
            const lines = buffer.split(/\r?\n/);
            buffer = lines.pop();

            for (const line of lines) {
                const raw = line.match(/RAW\s*:\s*(\d+)/i);
                const status = line.match(/STATUS\s*:\s*(RAIN|DRY)/i);

                if (raw) {
                    showReading(
                        raw[1],
                        status ? (status[1] === "RAIN" ? "RAIN DETECTED" : "NO RAIN") : null
                    );
                }
            }
        }
    } catch (error) {
        $("connectionStatus").textContent = "Connection failed";
        alert("Arduino connection failed: " + error.message);
    }
});