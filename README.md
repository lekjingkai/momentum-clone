# Momentum Clone

## Overview

The is a React-based project I took up to learn React JS as well as further improving on my HTML, CSS and Javascript skills.

You can visit it at https://lekjingkai.github.io/momentum-clone/

This project is based on the Google Chrome browser extension called Momentum (https://momentumdash.com/). It's a custom home page that replaces new tabs and the home page with a personal productivty app that provides a personal space where you can have main goal, a todo app, store links and a weather app. The purpose of this app is to increase productivity and beat procastination with todo reminders. One touch I added is adding a mobile view for the app.

The purpose of this project is to create a clone of the Momentum app with the following features:

• Keep track of all your tasks with todo app

• A bookmark app to add and store your favourite links.

• Check the time

• Add a main focus goal

• Google search

• Check the current weather based on your location

• A quote and image on each load

# Built with:
• [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)

• [Vite](https://vite.dev/) for the dev server and builds

• [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) for tests

Node.js 20.19+ is needed to run the Momentum Clone app.

## Installing
Clone the project

The API keys are held by a small Cloudflare Worker in `worker/`, so they never reach the browser.

### Run locally
1. `npm install`
2. Copy `worker/.dev.vars.example` to `worker/.dev.vars` and fill in your keys
3. Copy `.env.example` to `.env`
4. Run `npm run worker:dev` in one terminal and `npm run dev` in another

The app still works without the Worker: it shows a placeholder background and no quote or weather.

### Deploy
1. `npx wrangler login`
2. `npm run worker:deploy`, then note the URL it prints
3. Add each key: `npx wrangler secret put PEXELS_KEY -c worker/wrangler.jsonc` (repeat for `RAPID_KEY` and `OPENWEATHER_KEY`)
4. Set `VITE_API_BASE` in `.env` to the Worker URL
5. `npm run deploy`

The Worker only answers the sites in `ALLOWED_ORIGINS` (`worker/wrangler.jsonc`) and limits each IP to 30 requests a minute. A script can fake the origin, so keep usage limits on your keys.

## Scripts
| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server |
| `npm test` | Run the tests in watch mode |
| `npm run lint` | Lint with ESLint |
| `npm run build` | Type-check and build to `dist/` |
| `npm run deploy` | Build and publish `dist/` to GitHub Pages |

# API used:
[Pexels](https://www.pexels.com/api/)
RapidAPI-[Quotes](https://rapidapi.com/martin.svoboda/api/quotes15)
[OpenWeather](https://openweathermap.org/current)

# Screenshots

Attached below are the images of the app:
![momentum_screenshot_1](https://user-images.githubusercontent.com/53485796/119124017-c7686100-ba62-11eb-9902-753db62e345c.png)

You can add your name and enter a main focus 
![momentum_screenshot_2](https://user-images.githubusercontent.com/53485796/119124247-0991a280-ba63-11eb-9c92-a01cb9535e9a.png)

You can store saved links and add todos
![momentum_screenshot_3](https://user-images.githubusercontent.com/53485796/119124254-0b5b6600-ba63-11eb-82ce-a002ad68cbce.png)

Horizontal Mobile View
![momentum_screenshot_4](https://user-images.githubusercontent.com/53485796/119126811-1c59a680-ba66-11eb-9e77-82ded4531f05.png)

Vertical Mobile View  
![momentum_screenshot_5](https://user-images.githubusercontent.com/53485796/119126815-1d8ad380-ba66-11eb-8fce-c9c0e476424f.png)

# Acknowledgements
Placeholder Photo by [Michael Block](https://www.pexels.com/@michael-block-1691617) (https://www.pexels.com/photo/photo-of-stream-during-daytime-3225517/)

