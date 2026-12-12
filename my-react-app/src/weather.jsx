import { useState, useEffect } from "react";
import "./weather.css";

// TS IS VIBECODED IDK JACK SHIT ABOUT APIS YET

// Map Open-Meteo weather codes → human text + emoji
// Full list: https://open-meteo.com/en/docs
const WEATHER_CODES = {
    0:  { label: "Clear sky",            icon: "☀️" },
    1:  { label: "Mainly clear",         icon: "🌤️" },
    2:  { label: "Partly cloudy",        icon: "⛅" },
    3:  { label: "Overcast",             icon: "☁️" },
    45: { label: "Fog",                  icon: "🌫️" },
    48: { label: "Depositing rime fog",  icon: "🌫️" },
    51: { label: "Light drizzle",        icon: "🌦️" },
    53: { label: "Moderate drizzle",     icon: "🌦️" },
    55: { label: "Dense drizzle",        icon: "🌧️" },
    61: { label: "Slight rain",          icon: "🌧️" },
    63: { label: "Moderate rain",        icon: "🌧️" },
    65: { label: "Heavy rain",           icon: "🌧️" },
    71: { label: "Slight snow",          icon: "🌨️" },
    73: { label: "Moderate snow",        icon: "🌨️" },
    75: { label: "Heavy snow",           icon: "❄️" },
    80: { label: "Rain showers",         icon: "🌦️" },
    81: { label: "Moderate showers",     icon: "🌧️" },
    82: { label: "Violent showers",      icon: "⛈️" },
    95: { label: "Thunderstorm",         icon: "⛈️" },
    96: { label: "Thunderstorm + hail",  icon: "⛈️" },
    99: { label: "Severe thunderstorm",  icon: "⛈️" },
};

function Weather() {
    // ---- STATE ----
    const [input, setInput] = useState("");       // raw text in the box
    const [city, setCity] = useState("");          // debounced city to search
    const [data, setData] = useState(null);        // weather result
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // ---- DEBOUNCE: input → city (500ms after last keystroke) ----
    useEffect(() => {
        const timer = setTimeout(() => setCity(input.trim()), 500);
        return () => clearTimeout(timer); // cancel if user keeps typing
    }, [input]);

    // ---- FETCH: run whenever `city` changes ----
    useEffect(() => {
        // If the box is empty, clear everything and skip fetching.
        if (!city) {
            setData(null);
            setError(null);
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        async function load() {
            try {
                setLoading(true);
                setError(null);

                // STEP 1: geocode city name → coordinates
                const geoUrl =
                    "https://geocoding-api.open-meteo.com/v1/search" +
                    `?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

                const geoRes = await fetch(geoUrl, { signal: controller.signal });
                if (!geoRes.ok) throw new Error(`Geocoding failed (HTTP ${geoRes.status})`);

                const geo = await geoRes.json();

                // No matches → empty state, not an error
                if (!geo.results || geo.results.length === 0) {
                    setData(null);
                    setError("City not found");
                    return;
                }

                const { latitude, longitude, name, country } = geo.results[0];

                // STEP 2: fetch current weather at those coordinates
                const wxUrl =
                    "https://api.open-meteo.com/v1/forecast" +
                    `?latitude=${latitude}&longitude=${longitude}` +
                    "&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m";

                const wxRes = await fetch(wxUrl, { signal: controller.signal });
                if (!wxRes.ok) throw new Error(`Weather fetch failed (HTTP ${wxRes.status})`);

                const wx = await wxRes.json();

                // Normalize into one object for easy rendering
                setData({
                    name,
                    country,
                    temp: wx.current.temperature_2m,
                    code: wx.current.weather_code,
                    wind: wx.current.wind_speed_10m,
                    humidity: wx.current.relative_humidity_2m,
                });
            } catch (err) {
                // Ignore the error caused by our own cleanup abort
                if (err.name === "AbortError") return;
                setError(err.message || "Something went wrong");
            } finally {
                setLoading(false);
            }
        }

        load();

        // CLEANUP: cancel in-flight request on unmount or city change
        return () => controller.abort();
    }, [city]);

    // ---- helpers ----
    const weatherInfo = data ? WEATHER_CODES[data.code] || { label: "Unknown", icon: "❓" } : null;

    // ---- RENDER ----
    return (
        <div className="weather">
            <h1>Weather</h1>

            <input
                className="weather-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter a city…"
                autoFocus
            />

            {/* 1. Loading */}
            {loading && <p className="weather-status">Loading…</p>}

            {/* 2. Error */}
            {!loading && error && <p className="weather-status error">{error}</p>}

            {/* 3. Empty (no search yet) */}
            {!loading && !error && !data && (
                <p className="weather-status">Search for a city above.</p>
            )}

            {/* 4. Success */}
            {!loading && !error && data && (
                <div className="weather-card">
                    <h2>
                        {data.name}
                        {data.country ? `, ${data.country}` : ""}
                    </h2>

                    <div className="weather-main">
                        <span className="weather-icon">{weatherInfo.icon}</span>
                        <span className="weather-temp">{data.temp}°C</span>
                    </div>

                    <p className="weather-desc">{weatherInfo.label}</p>

                    <div className="weather-details">
                        <span>💨 {data.wind} km/h</span>
                        <span>💧 {data.humidity}%</span>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Weather;