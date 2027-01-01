# Weather Dashboard

A responsive web page that shows the current weather for a city.

## Features
- Search by city name
- Temperature, conditions, humidity and wind speed
- Messages for unknown cities and network errors
- Works on desktop and mobile screens

## Technologies Used
HTML, CSS, JavaScript and the [Open-Meteo](https://open-meteo.com/) geocoding and forecast APIs.

## Installation
Download or clone the repository. No packages or API key are needed.

## Usage
Open `index.html` in a modern browser, type a city name and press **Search**.
An internet connection is required. The first matching city is shown.

## Example Output
Illustrative values, not a real reading:
```
London, England, United Kingdom
8°C
Overcast
Humidity: 81%
Wind speed: 14.2 km/h
```

## What I Learned
- Calling APIs with `fetch` and `async`/`await`
- Chaining two requests: city to coordinates, then coordinates to weather
- Handling loading, empty and error states

## Possible Future Improvements
- Choose between cities with the same name
- Multi-day forecast
- Celsius and Fahrenheit switch
- Remember the last search

## Credits
Weather data by [Open-Meteo.com](https://open-meteo.com/), licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The free API is for non-commercial use.
