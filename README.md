# truck-planner

## What it does

Decide where to park my truck. Pick from 3 cities (Greensboro, Charlotte, or Charleston) where `A Truckload of Juicy Remedies` is offered to see the week's forecast. Add the number of days from 1 to 16 to see the date, high temperature, and chance of rain.

## What each input changes

- **City**: sets `latitude` and `longitude` in the request
- **Days**: sets `forecast_days` (1 to 16). More days = more rows.

## API

Open-Meteo forecast: https://open-meteo.com/en/docs

## Live site

https://developin-jrc.github.io/truck-planner/
