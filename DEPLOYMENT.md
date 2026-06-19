# AI Career Mentor - Deployment Guide

This guide details how to deploy the AI Career Mentor application online.

---

## 1. Deploying the Backend (Supabase Edge Functions)

Supabase Edge Functions are Deno-based serverless functions. 

### Prerequisites
- Create a free account and a new project at [Supabase](https://supabase.com).
- Note down your project reference ID (e.g., `abcde12345xyz`).

### Deployment Steps
1.  **Install/Run Supabase CLI**
    Make sure you can run the Supabase CLI in your project directory:
    ```bash
    npx supabase login
    ```
    *(Follow the terminal prompts to authenticate)*

2.  **Link Your Local Project**
    Link your local workspace configuration to your live Supabase project:
    ```bash
    npx supabase link --project-ref <your-supabase-project-ref>
    ```

3.  **Set Your Secrets (Gemini API Key)**
    Supabase Edge Functions retrieve the Gemini API key from environment variables. Set it in your live Supabase environment using:
    ```bash
    npx supabase secrets set GEMINI_API_KEY="AIzaSyYourGeminiApiKeyHere"
    ```

4.  **Deploy the Function**
    Deploy the function named `analyze-career`:
    ```bash
    npx supabase functions deploy analyze-career --no-verify-jwt
    ```
    *Once completed, your function will be available at:*
    `https://<your-project-ref>.supabase.co/functions/v1/analyze-career`

---

## 2. Deploying the Frontend (Vercel)

The React frontend built with Vite and Tailwind CSS can be hosted on Vercel with zero configuration.

### Deployment Steps
1.  **Push Code to GitHub/GitLab/Bitbucket**
    Commit and push your workspace code to a remote repository.

2.  **Connect to Vercel**
    - Go to [Vercel Dashboard](https://vercel.com).
    - Click **Add New** &rarr; **Project**.
    - Import your git repository.

3.  **Configure Environment Variables**
    Before clicking deploy, expand the **Environment Variables** section and add the following variable:
    
    | Key | Value |
    | :--- | :--- |
    | `VITE_API_URL` | `https://<your-project-ref>.supabase.co/functions/v1/analyze-career` |

4.  **Deploy!**
    - Click **Deploy**. Vercel will automatically run `npm run build` and publish your app.
    - Your Vite React app is now live with a secure backend!

---

## 3. Local Verification of Supabase Functions (Optional)

If you wish to test the Supabase Edge Functions *locally* before deploying:
1. Copy `.env` environment variables to `supabase/functions/analyze-career/.env` (or use Deno environment setups).
2. Serve local functions:
   ```bash
   npx supabase functions serve --no-verify-jwt
   ```
3. Update the frontend `VITE_API_URL` in your `.env` to point to the local Supabase functions server:
   ```env
   VITE_API_URL=http://localhost:54321
   ```
