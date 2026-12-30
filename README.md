# Mobile Market Alerts

*Feeding neighbors by connecting communities.*

A web app for signing up to get a text when a farmers market, free meal or food shelf is near you. Our team built it at the virtual Hack the Gap hackathon in March 2021.

![Mobile Market Alerts cover image](mobile-market-alerts/src/cover.png)

## How it works

1. Enter your cell phone number and zip code.
2. Choose what you want to hear about: farmers markets, free meals or food shelves.
3. The form sends your choices to the backend, which is meant to text you about food nearby.

This repo is the React frontend. The Python (Flask) backend is in [MobileMarketAlerts-Backend](https://github.com/katekuehl/MobileMarketAlerts-Backend).

## Status

Hackathon prototype from 2021, no longer in development. The form posts to a backend on your own machine (`http://127.0.0.1:5000/api`), so signups only work with the backend running locally.

## Run it locally

Use Node.js 24, the version CI runs. The app is built with [Vite](https://vite.dev) and tested with [Vitest](https://vitest.dev).

```sh
git clone https://github.com/katekuehl/MobileMarketAlerts.git
cd MobileMarketAlerts/mobile-market-alerts
npm install
npm start # http://localhost:3000
```

`npm run dev` does the same as `npm start`. Run the tests once with `npm test -- --run` (plain `npm test` watches for changes), make a production build in `build/` with `npm run build`, and look at that build with `npm run preview`.

To run the backend too, clone it next to this repo, set it up in a virtual environment named `venv`, then run `npm run start-api`.

## Code

The app is in `mobile-market-alerts/src/`. Each part of the page has its own folder in `components/`: `Banner`, `HowThisWorks`, `Form` and `Footer`.

## Team

Built by Jessica McCollum, Kaylin Bittner, Maeling and Kate Kuehl.

## License

[MIT](LICENSE)
