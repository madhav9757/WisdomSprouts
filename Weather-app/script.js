const byId = (id) => document.getElementById(id);

const searchForm = byId("searchForm");
const cityInput = byId("cityInput");
const clearSearchBtn = byId("clearSearchBtn");
const suggestionsDropdown = byId("suggestionsDropdown");
const suggestionsList = byId("suggestionsList");
const quickLabel = byId("quickLabel");
const quickChips = byId("quickChips");
const locationBtn = byId("locationBtn");
const unitCBtn = byId("unitC");
const unitFBtn = byId("unitF");
const loading = byId("loading");
const errorMessage = byId("errorMessage");
const errorText = byId("errorText");
const hourlyForecast = byId("hourlyForecast");
const weeklyForecast = byId("weeklyForecast");

const RECENT_KEY = "weatherly_recent_cities";
const ICON_PATH = "assets/icons/";

const defaultCities = [
  {
    name: "Pune",
    admin1: "Maharashtra",
    country: "India",
    latitude: 18.5204,
    longitude: 73.8567,
  },
  {
    name: "Mumbai",
    admin1: "Maharashtra",
    country: "India",
    latitude: 19.076,
    longitude: 72.8777,
  },
  {
    name: "Bengaluru",
    admin1: "Karnataka",
    country: "India",
    latitude: 12.9716,
    longitude: 77.5946,
  },
  {
    name: "Tokyo",
    admin1: "Tokyo",
    country: "Japan",
    latitude: 35.6762,
    longitude: 139.6503,
  },
  {
    name: "London",
    admin1: "England",
    country: "United Kingdom",
    latitude: 51.5072,
    longitude: -0.1276,
  },
  {
    name: "New York",
    admin1: "New York",
    country: "United States",
    latitude: 40.7128,
    longitude: -74.006,
  },
];

let unit = "C";
let lastData = null;
let lastCity = null;
let suggestions = [];
let activeIndex = -1;
let searchTimer = null;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function makeIcon(file, className, alt = "") {
  const img = el("img", className);
  img.src = ICON_PATH + file;
  img.alt = alt;
  return img;
}

function formatTemp(celsius, showUnit = false) {
  const value = unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°${showUnit ? unit : ""}`;
}

function getWeatherInfo(code, isDay = 1) {
  if (code === 0)
    return { label: "Clear", icon: isDay ? "sun.svg" : "moon.svg" };
  if (code <= 2)
    return {
      label: "Partly Cloudy",
      icon: isDay ? "cloud-sun.svg" : "cloud-moon.svg",
    };
  if (code === 3) return { label: "Overcast", icon: "cloud.svg" };
  if (code === 45 || code === 48)
    return { label: "Fog", icon: "cloud-fog.svg" };
  if (code >= 51 && code <= 57)
    return { label: "Drizzle", icon: "cloud-drizzle.svg" };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82))
    return { label: "Rain", icon: "cloud-rain.svg" };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return { label: "Snow", icon: "cloud-snow.svg" };
  if (code >= 95) return { label: "Thunderstorm", icon: "cloud-lightning.svg" };
  return { label: "Cloudy", icon: "cloud.svg" };
}

function setLoading(show) {
  loading.classList.toggle("d-none", !show);
}

function showError(msg) {
  errorText.textContent = msg;
  errorMessage.classList.remove("d-none");
}

function getRecentCities() {
  try {
    const saved = JSON.parse(localStorage.getItem(RECENT_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveRecentCity(city) {
  if (!city.name || city.name === "Your Location") return;
  const list = getRecentCities().filter(
    (c) => c.name !== city.name || c.country !== city.country,
  );
  list.unshift({
    name: city.name,
    admin1: city.admin1 || "",
    country: city.country || "",
    latitude: city.latitude,
    longitude: city.longitude,
  });
  localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 5)));
  renderQuickChips();
}

function renderQuickChips() {
  const recent = getRecentCities();
  const cities = recent.length ? recent : defaultCities;
  quickLabel.textContent = recent.length ? "Recent:" : "Cities:";

  const buttons = cities.map((city) => {
    const btn = el("button", "btn btn-sm rounded-pill city-chip", city.name);
    btn.type = "button";
    btn.addEventListener("click", () => pickCity(city));
    return btn;
  });
  quickChips.replaceChildren(...buttons);
}

function closeSuggestions() {
  suggestionsDropdown.classList.add("d-none");
  activeIndex = -1;
}

function showStatus(text) {
  suggestionsList.replaceChildren(
    el("li", "list-group-item text-center text-secondary small py-3", text),
  );
  suggestionsDropdown.classList.remove("d-none");
}

function renderSuggestions(items) {
  const rows = items.map((city, i) => {
    const li = el(
      "li",
      `list-group-item list-group-item-action d-flex justify-content-between align-items-center gap-3 py-2 px-3${i === activeIndex ? " active" : ""}`,
    );
    const info = el("div");
    info.append(
      el("div", "small fw-medium", city.name),
      el(
        "div",
        "small text-secondary",
        [city.admin1, city.country].filter(Boolean).join(", "),
      ),
    );
    const coords = el(
      "span",
      "small text-secondary font-monospace text-nowrap",
      `${city.latitude.toFixed(2)}, ${city.longitude.toFixed(2)}`,
    );

    li.append(info, coords);
    li.addEventListener("mousedown", (e) => {
      e.preventDefault();
      pickCity(city);
    });
    return li;
  });

  suggestionsList.replaceChildren(...rows);
  suggestionsDropdown.classList.remove("d-none");
}

async function searchCities(query) {
  showStatus("Searching...");
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en&format=json`,
    );
    if (!res.ok) throw new Error();
    const data = await res.json();

    suggestions = data.results || [];
    activeIndex = -1;
    if (!suggestions.length) {
      showStatus(`No results for "${query}"`);
    } else {
      renderSuggestions(suggestions);
    }
  } catch {
    showStatus("Could not load cities.");
  }
}

function pickCity(city) {
  cityInput.value = city.name;
  clearSearchBtn.classList.remove("d-none");
  closeSuggestions();
  saveRecentCity(city);
  loadWeather(city);
}

async function loadWeather(city) {
  setLoading(true);
  errorMessage.classList.add("d-none");

  try {
    const params = new URLSearchParams({
      latitude: city.latitude,
      longitude: city.longitude,
      current:
        "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m",
      hourly: "temperature_2m,weather_code,is_day",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise",
      timezone: "auto",
      forecast_days: "7",
    });

    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!res.ok) throw new Error("Could not load weather.");
    const data = await res.json();
    if (!data.current || !data.hourly || !data.daily) {
      throw new Error("No weather data for this place.");
    }

    lastData = data;
    lastCity = city;
    renderWeather(data, city);
  } catch (err) {
    showError(err.message);
  } finally {
    setLoading(false);
  }
}

function renderWeather({ current, hourly, daily }, city) {
  const info = getWeatherInfo(current.weather_code, current.is_day);

  byId("cityName").textContent = [city.name, city.country]
    .filter(Boolean)
    .join(", ");
  byId("currentDate").textContent = new Date(current.time).toLocaleString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      hour: "2-digit",
      minute: "2-digit",
    },
  );
  byId("temperature").textContent = formatTemp(current.temperature_2m, true);
  byId("weatherDescription").textContent = info.label;
  byId("highLowToday").textContent =
    `H: ${formatTemp(daily.temperature_2m_max[0])} · L: ${formatTemp(daily.temperature_2m_min[0])}`;
  byId("weatherIcon").src = ICON_PATH + info.icon;
  byId("weatherIcon").alt = info.label;

  byId("feelsLike").textContent = formatTemp(
    current.apparent_temperature,
    true,
  );
  byId("humidity").textContent = `${current.relative_humidity_2m}%`;
  byId("windSpeed").textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  byId("sunrise").textContent = new Date(daily.sunrise[0]).toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
    },
  );

  renderHourly(hourly, current.time);
  renderWeekly(daily);
}

function renderHourly(hourly, nowTime) {
  const found = hourly.time.findIndex((t) => t >= nowTime);
  const start = found === -1 ? 0 : found;
  const cards = [];

  for (let i = start; i < Math.min(start + 8, hourly.time.length); i++) {
    const isNow = i === start;
    const info = getWeatherInfo(hourly.weather_code[i], hourly.is_day[i]);
    const label = isNow
      ? "Now"
      : new Date(hourly.time[i]).toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
        });

    const col = el("div", "col-6 col-sm-3");
    const item = el(
      "div",
      `hourly-item d-flex flex-column align-items-center gap-2 border rounded-3 py-3 px-2 text-center h-100${isNow ? " now" : ""}`,
    );
    item.append(
      el("span", "small text-secondary font-monospace", label),
      makeIcon(info.icon, "icon hourly-icon", info.label),
      el(
        "span",
        "fw-semibold font-monospace",
        formatTemp(hourly.temperature_2m[i]),
      ),
    );
    col.appendChild(item);
    cards.push(col);
  }

  hourlyForecast.replaceChildren(...cards);
}

function renderWeekly(daily) {
  const weekMin = Math.min(...daily.temperature_2m_min);
  const weekMax = Math.max(...daily.temperature_2m_max);
  const span = Math.max(weekMax - weekMin, 1);

  const rows = daily.time.map((dateStr, i) => {
    const info = getWeatherInfo(daily.weather_code[i], 1);
    const minT = daily.temperature_2m_min[i];
    const maxT = daily.temperature_2m_max[i];
    const day =
      i === 0
        ? "Today"
        : new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
          });

    const row = el("div", "weekly-item border rounded-3");
    const track = el("div", "progress temp-bar-track rounded-pill");
    const fill = el("div", "progress-bar temp-bar-fill");
    fill.style.left = `${((minT - weekMin) / span) * 100}%`;
    fill.style.width = `${Math.max(((maxT - minT) / span) * 100, 12)}%`;
    track.appendChild(fill);

    const temp = el(
      "span",
      "small fw-semibold font-monospace text-end text-nowrap",
    );
    temp.append(
      `${formatTemp(maxT)} `,
      el("span", "text-secondary fw-normal", `/ ${formatTemp(minT)}`),
    );

    row.append(
      el("span", "small fw-medium", day),
      makeIcon(info.icon, "icon weekly-icon", info.label),
      el("span", "small text-secondary text-truncate", info.label),
      track,
      temp,
    );
    return row;
  });

  weeklyForecast.replaceChildren(...rows);
}

function setUnit(next) {
  if (unit === next) return;
  unit = next;
  unitCBtn.classList.toggle("active", unit === "C");
  unitFBtn.classList.toggle("active", unit === "F");
  if (lastData && lastCity) renderWeather(lastData, lastCity);
}

cityInput.addEventListener("input", () => {
  const query = cityInput.value.trim();
  clearSearchBtn.classList.toggle("d-none", !query);

  clearTimeout(searchTimer);
  if (query.length < 2) {
    suggestions = [];
    closeSuggestions();
    return;
  }
  searchTimer = setTimeout(() => searchCities(query), 280);
});

cityInput.addEventListener("keydown", (e) => {
  if (suggestionsDropdown.classList.contains("d-none") || !suggestions.length)
    return;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    activeIndex = (activeIndex + 1) % suggestions.length;
    renderSuggestions(suggestions);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    activeIndex = (activeIndex - 1 + suggestions.length) % suggestions.length;
    renderSuggestions(suggestions);
  } else if (e.key === "Enter" && activeIndex >= 0) {
    e.preventDefault();
    pickCity(suggestions[activeIndex]);
  } else if (e.key === "Escape") {
    closeSuggestions();
  }
});

clearSearchBtn.addEventListener("click", () => {
  cityInput.value = "";
  clearSearchBtn.classList.add("d-none");
  suggestions = [];
  closeSuggestions();
  cityInput.focus();
});

document.addEventListener("click", (e) => {
  if (!e.target.closest("#searchForm")) closeSuggestions();
});

searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return showError("Enter a city name.");

  if (activeIndex >= 0 && suggestions[activeIndex]) {
    pickCity(suggestions[activeIndex]);
    return;
  }

  closeSuggestions();
  setLoading(true);
  try {
    const res = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
    );
    if (!res.ok) throw new Error("City search failed.");
    const data = await res.json();
    if (!data.results?.length) throw new Error(`City "${city}" not found.`);
    pickCity(data.results[0]);
  } catch (err) {
    showError(err.message);
    setLoading(false);
  }
});

unitCBtn.addEventListener("click", () => setUnit("C"));
unitFBtn.addEventListener("click", () => setUnit("F"));

locationBtn.addEventListener("click", () => {
  if (!navigator.geolocation) return showError("Geolocation not supported.");

  setLoading(true);
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      loadWeather({
        name: "Your Location",
        country: `${coords.latitude.toFixed(2)}°, ${coords.longitude.toFixed(2)}°`,
        latitude: coords.latitude,
        longitude: coords.longitude,
      });
    },
    () => {
      showError("Location access denied.");
      setLoading(false);
    },
  );
});

renderQuickChips();
loadWeather(defaultCities[0]);
