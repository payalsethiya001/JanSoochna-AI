const analyzeBtn = document.getElementById("analyzeBtn");
const complaintInput = document.getElementById("complaint");
const analysisResult = document.getElementById("analysisResult");

analyzeBtn.addEventListener("click", async () => {
    const complaint = complaintInput.value.trim();

    if (!complaint) {
        analysisResult.innerText = "Please enter a complaint first.";
        return;
    }

    analyzeBtn.disabled = true;
    analyzeBtn.innerText = "Analyzing...";
    analysisResult.innerText = "JanSoochna AI is analyzing your complaint...";

    try {
        const response = await fetch("/api/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ complaint })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed");
        }

        analysisResult.innerText = data.analysis;

    } catch (error) {
        console.error("Analysis Error:", error);
        analysisResult.innerText =
            "Sorry! Analysis failed: " + error.message;
    } finally {
        analyzeBtn.disabled = false;
        analyzeBtn.innerText = "Analyze with AI";
    }
});
// ==================================
// 1. PHOTO UPLOAD AND PREVIEW
// ==================================

const complaintPhoto = document.getElementById("complaintPhoto");
const photoPreview = document.getElementById("photoPreview");

complaintPhoto.addEventListener("change", function () {
    const file = this.files[0];

    photoPreview.innerHTML = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        this.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Please select an image smaller than 5 MB.");
        this.value = "";
        return;
    }

    const image = document.createElement("img");
    image.src = URL.createObjectURL(file);
    image.alt = "Complaint photo preview";

    photoPreview.appendChild(image);
});
// ==================================
// 2. VOICE COMPLAINT
// ==================================

const voiceBtn = document.getElementById("voiceBtn");
const voiceStatus = document.getElementById("voiceStatus");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    voiceBtn.addEventListener("click", function () {
        voiceBtn.disabled = true;
        voiceStatus.innerText = "Listening... Speak now";

        try {
            recognition.start();
        } catch (error) {
            voiceBtn.disabled = false;
            voiceStatus.innerText = "Please try again.";
        }
    });

    recognition.onresult = function (event) {
        const spokenText = event.results[0][0].transcript;
        const complaintInput = document.getElementById("complaint");

        complaintInput.value +=
            (complaintInput.value ? " " : "") + spokenText;

        voiceStatus.innerText = "Voice added successfully!";
    };

    recognition.onerror = function (event) {
        voiceStatus.innerText = "Voice error: " + event.error;
    };

    recognition.onend = function () {
        voiceBtn.disabled = false;
    };

} else {
    voiceBtn.disabled = true;
    voiceStatus.innerText =
        "Voice recognition is not supported in this browser.";
}
// ==================================
// 3. COMPLAINT LOCATION
// ==================================

const complaintLocationBtn =
    document.getElementById("complaintLocationBtn");

const complaintLocation =
    document.getElementById("complaintLocation");

complaintLocationBtn.addEventListener("click", function () {

    if (!navigator.geolocation) {
        alert("Location is not supported by this browser.");
        return;
    }

    complaintLocationBtn.innerText = "Getting Location...";
    complaintLocationBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(
        function (position) {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            complaintLocation.value =
    "Latitude: " + latitude + ", Longitude: " + longitude;

            complaintLocationBtn.innerText = "Location Added";
            complaintLocationBtn.disabled = false;
        },

        function (error) {
            alert("Unable to get location. Please allow location permission.");

            complaintLocationBtn.innerText =
                "📍 Use My Current Location";

            complaintLocationBtn.disabled = false;
        }
    );
});
// ==================================
// 3. SMART ROUTE MAP
// ==================================

const mapElement = document.getElementById("map");

if (mapElement && window.L) {
    const map = L.map("map").setView([22.7196, 75.8577], 12);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    L.marker([22.7196, 75.8577])
        .addTo(map)
        .bindPopup("Indore, Madhya Pradesh")
        .openPopup();

    const routeBtn = document.getElementById("routeBtn");
    const startLocation = document.getElementById("startLocation");
    const destination = document.getElementById("destination");
    const routeResult = document.getElementById("routeResult");

    routeBtn.addEventListener("click", function () {
        if (!startLocation.value.trim() || !destination.value.trim()) {
            routeResult.innerText =
                "Please enter both starting location and destination.";
            return;
        }

        routeResult.innerText =
            "Demo mode: Route locations received. Live route calculation is not connected yet.";
    });
}