# AI Career Mentor

[Open AI Career Mentor](https://ai-career-mentor-public.vercel.app)

AI Career Mentor helps software developers and computer science students explore six AI career paths. The assessment compares interests and experience, then suggests skills to build and projects to add to a portfolio.

Choose **Upload my résumé** to start with a PDF, DOCX, pasted text, or a public GitHub profile. The app uses your experience to prepare follow-up questions. If the AI question service is unavailable, guided mode uses readable résumé text and your answers to suggest a career path and portfolio project. **Try a sample profile** opens a separate example.

## Run locally

Install dependencies with `npm ci`. Copy `.env.example` to `.env` and add a Gemini API key for personalized analysis. Keep the key in the server environment.

Start the backend and frontend in separate terminals from the project folder.

```sh
npm run server
```

```sh
npm run dev
```

Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). Choose **Upload my résumé** to provide a résumé, paste your experience, or import a public GitHub profile. The sample assessment is available without setting up Gemini.

The app uses React and Vite for the frontend and Express for the local API. See the [deployment guide](DEPLOYMENT.md) for the Supabase and Vercel setup.
