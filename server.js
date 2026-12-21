// Birth chart example for the Presagiora Astrology API (via Rapid).
// No dependencies: needs Node.js 18 or newer.
//
//   RAPIDAPI_KEY=your_key node server.js
//
// Then open http://localhost:3000

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const PORT = process.env.PORT || 3000;
const KEY = process.env.RAPIDAPI_KEY;
const HOST = "presagiora-astrology-api1.p.rapidapi.com";

if (!KEY) {
  console.error("Missing RAPIDAPI_KEY. Get a free key at https://rapidapi.com/Presagiora/api/presagiora-astrology-api1");
  process.exit(1);
}

// Turns a place name into coordinates with OpenStreetMap (free, please keep the request rate low).
async function findPlace(query) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { "User-Agent": "presagiora-astrology-example/1.0" } });
  const [place] = await res.json();
  if (!place) return null;
  return { latitude: Number(place.lat), longitude: Number(place.lon), name: place.display_name };
}

// Calls the API. The key stays on the server: never put it in the browser.
async function natalChart(body) {
  const res = await fetch(`https://${HOST}/natal-chart`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-RapidAPI-Key": KEY, "X-RapidAPI-Host": HOST },
    body: JSON.stringify(body),
  });
  return { status: res.status, json: await res.json() };
}

function send(res, status, type, body) {
  res.writeHead(status, { "Content-Type": type });
  res.end(body);
}

createServer(async (req, res) => {
  try {
    if (req.method === "GET" && (req.url === "/" || req.url === "/index.html")) {
      return send(res, 200, "text/html; charset=utf-8", await readFile(new URL("./index.html", import.meta.url)));
    }
    if (req.method === "POST" && req.url === "/chart") {
      let raw = "";
      for await (const chunk of req) raw += chunk;
      const { date, time, place, language } = JSON.parse(raw || "{}");
      if (!date || !place) return send(res, 400, "application/json", JSON.stringify({ error: "Date and place are required." }));

      const where = await findPlace(place);
      if (!where) return send(res, 404, "application/json", JSON.stringify({ error: "Place not found. Try adding the country." }));

      const body = {
        date,
        time: time || "12:00",
        time_accuracy: time ? "exact" : "unknown",
        latitude: where.latitude,
        longitude: where.longitude,
        language: language === "es" ? "es" : "en",
      };
      const { status, json } = await natalChart(body);
      return send(res, status, "application/json", JSON.stringify({ place: where.name, ...json }));
    }
    send(res, 404, "text/plain", "Not found");
  } catch (err) {
    console.error(err);
    send(res, 500, "application/json", JSON.stringify({ error: "Something went wrong." }));
  }
}).listen(PORT, () => console.log(`Open http://localhost:${PORT}`));
