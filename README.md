# Birth chart app · Presagiora Astrology API example

A small web app that calculates a natal chart (birth chart) and shows each planet's sign, house and a short reading, in English or Spanish. Copy it, change the design and ship your own astrology feature.

![Screenshot](screenshot.png)

It uses the [Presagiora Astrology API](https://rapidapi.com/Presagiora/api/presagiora-astrology-api1) on Rapid: natal charts, rising sign, solar returns, yearly transits and synastry, with NASA-grade precision.

## Run it

You need Node.js 18 or newer. There are no dependencies to install.

1. Get a free key: subscribe to the BASIC plan (100 requests a month, no card) on [Rapid](https://rapidapi.com/Presagiora/api/presagiora-astrology-api1).
2. Start the server with your key:

```bash
RAPIDAPI_KEY=your_key node server.js
```

3. Open http://localhost:3000, type a birth date, time and place, and press **Calculate**.

## How it works

- `index.html` is the page: a form and the results.
- `server.js` receives the form, turns the place into coordinates with OpenStreetMap, and calls `POST /natal-chart`. The key stays on the server, never in the browser.
- If the birth time is empty, it sends `"time_accuracy": "unknown"`: the API returns the planets without houses or ascendant, plus a warning.

The request is this simple:

```bash
curl -X POST "https://presagiora-astrology-api1.p.rapidapi.com/natal-chart" \
  -H "Content-Type: application/json" \
  -H "X-RapidAPI-Key: YOUR_KEY" \
  -H "X-RapidAPI-Host: presagiora-astrology-api1.p.rapidapi.com" \
  -d '{"date":"1990-06-15","time":"14:30","latitude":40.4168,"longitude":-3.7038}'
```

## Ideas to go further

- Add `"wheel": true` to get the chart wheel as an SVG image (PRO, ULTRA and MEGA plans).
- Use `/rising-sign` for a light "find your rising sign" tool.
- Use `/transits` for a personal horoscope of the year.
- Use `"text_style": "astrologer"` for technical notes.

## Documentation

- Developer documentation (English): https://www.presagiora.com/en/developers
- Documentación para desarrolladores (español): https://www.presagiora.com/es/developers

## En español

Una app sencilla que calcula la carta natal y muestra el signo, la casa y un texto corto de cada planeta, en inglés o en español. Necesitas Node.js 18 o más reciente y una clave gratis del plan BASIC en [Rapid](https://rapidapi.com/Presagiora/api/presagiora-astrology-api1). Arráncala con `RAPIDAPI_KEY=tu_clave node server.js` y abre http://localhost:3000. Elige "Español" en el formulario para recibir los textos en español.

## Credit and license

The code in this repository is MIT licensed: use it freely. The astrology data and readings come from the API and follow its [terms of use](https://www.presagiora.com/en/terminos#api), which ask you to show the credit "Astrology by Presagiora" with a link to presagiora.com (the example already does).
