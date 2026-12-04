# Weather App

A clean weather app built with **vanilla JavaScript** — search any city and see its live weather, pulled in real time from a public API.

**Live demo:** https://sa03454213346-png.github.io/javascript-practice/weatherapp/

## Features

- Search any city by name — with the button **or** the Enter key
- Live weather from the OpenWeatherMap API: temperature, condition, humidity, wind, and an icon
- Three clear states: **loading**, **result**, and friendly **error** messages
- Input validation — empty input is caught before any request is made
- Full error handling — "city not found" (bad city) and "something went wrong" (network failure) are handled **separately**

## The core idea — API handling

The whole app is one request/response cycle:

> **Send a request to a URL → get a response → turn it into JSON → show the data.**

- `fetch()` returns a **Promise**; `await` pauses the function until the response arrives.
- A second `await response.json()` turns the raw response into a usable object.
- `response.ok` checks whether the city was found *before* reading the data.
- `try / catch` catches the separate case where the request can't reach the server at all.

## Tech

- HTML, CSS, vanilla JavaScript
- `fetch` + `async / await` + `try / catch`
- OpenWeatherMap API
- DOM API — `querySelector`, `textContent`, `addEventListener`

## What I learned

- How APIs work: request → response → JSON → display
- Why `fetch` returns a Promise, and why there are **two** `await`s
- Reading nested JSON (`data.main.temp`, `data.weather[0].description`)
- The difference between an HTTP error (`response.ok`) and a network failure (`try / catch`)
- Managing loading / success / error states in the UI

## Run it yourself

Grab a free API key from [openweathermap.org](https://openweathermap.org/), then replace the key in the API URL inside `script.js`.
