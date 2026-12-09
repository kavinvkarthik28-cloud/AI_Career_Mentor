# AI Career Mentor

AI Career Mentor helps software developers and computer science students explore six AI career paths. The assessment compares interests and experience, then suggests skills to build and projects to add to a portfolio.

[Open the hosted demo](https://ai-career-mentor.unitedpath8.chatgpt.site)

The hosted demo requires the site owner's ChatGPT sign-in. Choose **Try sample assessment** to see the questions and report using an example profile.

## Run locally

Install dependencies with `npm ci`. Copy `.env.example` to `.env` and add a Gemini API key for personalized analysis. Keep the key in the server environment.

Start the backend and frontend in separate terminals from the project folder.

```sh
npm run server
```

```sh
npm run dev
```

Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). Choose **Begin assessment** to provide a résumé, paste your experience, or import a public GitHub profile. The sample assessment is available without setting up Gemini.

The app uses React and Vite for the frontend and Express for the local API. See the [deployment guide](DEPLOYMENT.md) for the Supabase and Vercel setup.
