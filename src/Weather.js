import { useState } from "react";

function Weather() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Change back to:
    const API_KEY = process.env.REACT_APP_WEATHER_KEY;

    const fetchWeather = async () => {
        if (!city) return;
        setLoading(true);
        setError("");
        setWeather(null);

        try {
            const res = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
            );
            const data = await res.json();

            if (data.cod === "404" || data.cod === 401) {
                setError("City not found! Try again.");
            } else {
                setWeather(data);
            }
        } catch (err) {
            setError("Something went wrong!");
        }
        setLoading(false);
    };

    return (
        <div style={{ padding: "30px", maxWidth: "500px", margin: "0 auto" }}>
            <h1>🌤️ Weather App</h1>

            <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
                <input
                    type="text"
                    placeholder="Enter city name..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && fetchWeather()}
                    style={{ padding: "10px", fontSize: "16px",
                             flex: 1, borderRadius: "8px",
                             border: "1px solid #ccc" }}
                />
                <button
                    onClick={fetchWeather}
                    style={{ padding: "10px 20px", fontSize: "16px",
                             background: "#4CAF50", color: "white",
                             border: "none", borderRadius: "8px",
                             cursor: "pointer" }}>
                    Search
                </button>
            </div>

            {loading && <h3>Loading...</h3>}

            {error && <h3 style={{ color: "red" }}>{error}</h3>}

            {weather && weather.sys && (
                <div style={{ border: "1px solid #ccc", borderRadius: "12px",
                              padding: "20px", textAlign: "center",
                              background: "#f0f8ff" }}>
                    <h2>{weather.name}, {weather.sys.country}</h2>
                    <img
                        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                        alt="weather icon"
                    />
                    <h1 style={{ fontSize: "48px", margin: "0" }}>
                        {Math.round(weather.main.temp)}°C
                    </h1>
                    <h3>{weather.weather[0].description}</h3>
                    <div style={{ display: "flex", justifyContent: "space-around",
                                  marginTop: "20px" }}>
                        <div>
                            <p style={{ color: "gray" }}>Humidity</p>
                            <h3>{weather.main.humidity}%</h3>
                        </div>
                        <div>
                            <p style={{ color: "gray" }}>Wind Speed</p>
                            <h3>{weather.wind.speed} m/s</h3>
                        </div>
                        <div>
                            <p style={{ color: "gray" }}>Feels Like</p>
                            <h3>{Math.round(weather.main.feels_like)}°C</h3>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Weather;