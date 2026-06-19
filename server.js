import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json({ limit: '10mb' }));
app.use(cors({ origin: '*' }));

// Helper function to call Gemini API
async function callGemini(apiKey, parts, responseMimeType = "application/json") {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: {
        responseMimeType
      }
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Gemini API error: ${response.status} - ${text}`);
  }

  const result = await response.json();
  const textContent = result.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!textContent) {
    throw new Error("Empty response from Gemini API");
  }
  return textContent;
}

// Mock data generator for offline testing
function getMockParseAndQuestions() {
  const parsedProfile = {
    name: "Alex Mercer",
    email: "alex.mercer@gmail.com",
    summary: "CS Graduate with strong foundations in React, Python, and PyTorch. Built image classifiers and worked on web dashboards.",
    education: [
      { school: "State Engineering University", degree: "B.S.", fieldOfStudy: "Computer Science", gradYear: "2025" }
    ],
    experience: [
      { company: "NextGen Software", role: "Software Engineering Intern", duration: "3 months", description: "Created dashboard widgets using React and set up Python API endpoints." }
    ],
    projects: [
      { title: "ResNet Image Classification API", description: "Trained a ResNet-18 model on image datasets and deployed it via Flask and Docker.", techStack: ["PyTorch", "Python", "Flask", "Docker"] }
    ],
    skills: ["Python", "PyTorch", "JavaScript", "React", "SQL", "Docker", "Flask", "Git"],
    workingStyleClues: ["Combines web development and machine learning", "Appreciates containerization", "Motivated by user-facing product outcomes"]
  };

  const questions = [
    {
      id: "q1",
      question: "Since you have experience both training a ResNet model and building React UI elements, did you enjoy configuring the training parameters and loss function more, or constructing the dashboard interfaces and APIs?",
      type: "multiple-choice",
      options: [
        "A) I found the model training, dataset curation, and parameter adjustments most satisfying.",
        "B) I loved containerizing the Flask API, Docker setup, and planning deployments.",
        "C) I preferred designing the React user interface and integrating the model via APIs."
      ],
      context: "Comparing your project's ML training tasks vs. Web/Ops tasks."
    },
    {
      id: "q2",
      question: "When evaluating machine learning algorithms, what level of math and research paper reading are you most comfortable with?",
      type: "multiple-choice",
      options: [
        "A) Highly comfortable. I enjoy reading research preprints and implementing new loss formulas from scratch.",
        "B) Comfortably practical. I prefer using established frameworks (like PyTorch/Hugging Face) and optimizing execution.",
        "C) High-level orchestrator. I prefer consuming APIs (OpenAI, Gemini) to build complex agent workflows."
      ],
      context: "Aligning your mathematical comfort with Research vs. Applied Engineering."
    },
    {
      id: "q3",
      question: "When building software, what is the ultimate outcome that keeps you motivated?",
      type: "multiple-choice",
      options: [
        "A) Achieving a 2% increase in model accuracy and solving complex optimization problems.",
        "B) Creating a scalable, fault-tolerant ingestion pipeline that moves millions of data rows.",
        "C) Shipping a functional, delightful application that users can interact with immediately."
      ],
      context: "Probing your intrinsic professional motivation."
    }
  ];

  return { parsedProfile, questions };
}

function getMockReport(answers) {
  // Try to customize the mock report slightly based on answers
  const isProductHeavy = answers.some(a => a.selectedAnswer.includes("React") || a.selectedAnswer.includes("UI") || a.selectedAnswer.includes("API") || a.selectedAnswer.includes("shipping"));
  const isOpsHeavy = answers.some(a => a.selectedAnswer.includes("Docker") || a.selectedAnswer.includes("containerizing") || a.selectedAnswer.includes("ingestion"));
  
  let primary = "ML Engineer";
  let summary = "You are a strong candidate for Core ML Engineering. You have hands-on experience training models in PyTorch and possess a solid foundation in computer science, making you well-suited for fine-tuning, training pipelines, and core model integration roles.";
  let scores = {
    "ML Engineer": { "score": 85, "rationale": "Strong PyTorch fundamentals and experience training neural networks (ResNet-18) make you highly alignable with ML engineering teams." },
    "MLOps/Infra": { "score": 60, "rationale": "You have used Docker, which is a good start, but your primary motivation is model execution and development rather than kubernetes deployments." },
    "Applied Researcher": { "score": 50, "rationale": "While you can read research papers, you prefer shipping practical code over pure theoretical math exploration." },
    "AI Product Builder": { "score": 75, "rationale": "Your React skills make you capable of building apps, but your experience with model training represents a core ML value." },
    "AI Safety/Research Engineer": { "score": 45, "rationale": "You understand validation loops, but have not focused on alignment techniques or security audits." },
    "Data Engineer for ML": { "score": 55, "rationale": "You have database skills, but prefer training and tuning models over writing raw ETL pipelines." }
  };

  if (isProductHeavy) {
    primary = "AI Product Builder";
    summary = "You are an excellent candidate for an AI Product Builder. You excel at bridging the gap between machine learning capabilities and user experiences. You can leverage your full-stack React background to combine multiple models, optimize prompt structures, and build responsive, AI-native products.";
    scores["AI Product Builder"].score = 90;
    scores["ML Engineer"].score = 70;
  } else if (isOpsHeavy) {
    primary = "MLOps/Infra";
    summary = "You align strongly with MLOps and Infrastructure Engineering. You enjoy containerizing models and creating deployment pipelines. In the industry, this is one of the highest demand areas—making models reliable, scalable, and responsive in production environments.";
    scores["MLOps/Infra"].score = 92;
    scores["ML Engineer"].score = 72;
  }

  const skillGaps = [
    {
      skill: "Model API Optimization & Streaming",
      importance: "high",
      details: "Building products requires handling latency. Learn Server-Sent Events (SSE) for streaming model text, and caching tools like Redis to avoid redundant API cost."
    },
    {
      skill: "Vector Databases & Semantic Search",
      importance: "high",
      details: "Retrieval-Augmented Generation (RAG) is central to AI products. Master vector database indices (Chroma, Pinecone, pgvector) and search chunking algorithms."
    },
    {
      skill: "Agentic Orchestration Frameworks",
      importance: "medium",
      details: "Learn how to build complex multi-agent flows using tools like LangChain, Vercel AI SDK, or LlamaIndex."
    }
  ];

  const projectIdeas = [
    {
      title: "Autonomous Code-Auditing Agent",
      description: "An agentic web application that integrates with GitHub, pulls pull-requests, runs static analysis, and uses a local model (via Ollama) or Gemini API to write feedback comments.",
      architecture: "React + Node.js + Octokit SDK + Gemini API + Vector DB (Chroma) for indexing project documentation.",
      skillsAcquired: ["Github APIs", "LlamaIndex / LangChain", "Agent loops", "Context window management"]
    },
    {
      title: "Real-time AI Video Summarization Dashboard",
      description: "An application that accepts video/audio files, clips them, sends chunks to a speech-to-text service, and creates an interactive semantic video search index.",
      architecture: "Vite + Tailwind CSS + Whisper API + Pinecone DB + SSE streaming.",
      skillsAcquired: ["Chunking strategies", "Semantic search", "Vector indexing", "Audio/video preprocessing"]
    }
  ];

  const learningResources = [
    {
      title: "Practical Deep Learning for Coders",
      provider: "Fast.ai",
      description: "The gold standard for learning machine learning practically. Teaches top-down training, fine-tuning, and model concepts in PyTorch.",
      type: "course"
    },
    {
      title: "Deep Learning Specialization",
      provider: "DeepLearning.AI / Andrew Ng",
      description: "Excellent, mathematically sound, foundational sequence covering Neural Networks, backpropagation, and sequence models.",
      type: "course"
    },
    {
      title: "Designing Machine Learning Systems",
      provider: "Chip Huyen (O'Reilly)",
      description: "An outstanding and highly practical book covering data engineering, pipeline design, deployments, and systems thinking in ML.",
      type: "book"
    }
  ];

  return {
    primaryArchetype: primary,
    executiveSummary: summary,
    archetypesScores: scores,
    skillGaps,
    projectIdeas,
    learningResources
  };
}

app.post('/api/analyze-career', async (req, res) => {
  let apiKey = process.env.GEMINI_API_KEY;
  const isMockMode = !apiKey || apiKey === 'your_gemini_api_key_here' || apiKey.trim() === '';

  const {
    step,
    resumeFile,
    resumeMimeType,
    resumeText,
    parsedProfile,
    answers
  } = req.body;

  if (isMockMode) {
    console.log(`[Backend] Mode: SIMULATED/MOCK (No valid GEMINI_API_KEY found)`);
    // Introduce artificial latency for premium UX feel
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (step === 'parse') {
      console.log("[Backend] Returning mock parsed resume and questions.");
      return res.json(getMockParseAndQuestions());
    } else if (step === 'analyze') {
      console.log("[Backend] Returning mock career recommendation report.");
      return res.json(getMockReport(answers || []));
    } else {
      return res.status(400).json({ error: "Invalid step." });
    }
  }

  // Live API flow (Gemini)
  try {
    if (step === 'parse') {
      console.log("[Backend] Step 1: Parsing Resume via Gemini...");
      const parseParts = [];
      if (resumeFile && resumeMimeType) {
        parseParts.push({
          inlineData: {
            mimeType: resumeMimeType,
            data: resumeFile
          }
        });
      }
      
      let textPrompt = "Extract all relevant information from the uploaded resume. You must return a JSON object with the following fields:\n" +
        "- name: string\n" +
        "- email: string\n" +
        "- summary: brief summary of candidate's career stage and key theme (e.g. 'CS Student focused on web dev wanting to shift to ML')\n" +
        "- education: array of objects containing school, degree, fieldOfStudy, gradYear\n" +
        "- experience: array of objects containing company, role, duration, description\n" +
        "- projects: array of objects containing title, description, techStack (array of strings)\n" +
        "- skills: array of strings\n" +
        "- workingStyleClues: array of strings (extract any hints about what motivates them, like 'prefers shipping products quickly' or 'deep math focus' or 'enjoys system optimizations')\n\n" +
        "Ensure the output matches this schema exactly. Return ONLY valid JSON.";

      if (resumeText) {
        textPrompt = `Resume text content:\n${resumeText}\n\n` + textPrompt;
      }
      
      parseParts.push({ text: textPrompt });

      const parsedProfileText = await callGemini(apiKey, parseParts);
      let parsedProfileJSON;
      try {
        parsedProfileJSON = JSON.parse(parsedProfileText.trim());
      } catch (e) {
        console.error("JSON parsing failed for resume parser response:", parsedProfileText);
        throw new Error("Failed to parse resume into structured JSON. Please ensure the file contains legible text.");
      }

      console.log("[Backend] Step 2: Generating Clarifying Questions via Gemini...");
      const step2Prompt = `Based on the following parsed resume profile, generate exactly 3 to 5 highly personalized clarifying questions to help determine their ideal AI career path (ML Engineer, MLOps/Infra, Applied Researcher, AI Product Builder, AI Safety/Research Engineer, Data Engineer for ML).
Do NOT ask generic questions like 'Do you like math?'. Instead, reference specific projects, experiences, or skills in their profile to dig deeper into their motivations, work style, and mathematical comfort.
For example, if they have a project using PyTorch and another doing full-stack React, ask a question that contrasts the design/product focus vs. the algorithmic/training focus. Make the options very specific.

Format your response as a JSON array of objects, where each object has:
- id: unique string (e.g. "q1", "q2")
- question: the question text
- type: "multiple-choice"
- options: array of 3-4 options (e.g. ["A) Tuning the model parameters...", "B) Setting up the Docker containers...", "C) Designing the user experience..."])
- context: a brief note explaining why this is asked based on their resume (e.g. "Since you have both ML research and Full-Stack web projects...")

Resume Profile:
${JSON.stringify(parsedProfileJSON, null, 2)}

Ensure the output matches this schema exactly. Return ONLY valid JSON.`;

      const questionsText = await callGemini(apiKey, [{ text: step2Prompt }]);
      let questionsJSON;
      try {
        questionsJSON = JSON.parse(questionsText.trim());
      } catch (e) {
        console.error("JSON parsing failed for questions generator response:", questionsText);
        throw new Error("Failed to generate clarifying questions.");
      }

      return res.json({
        parsedProfile: parsedProfileJSON,
        questions: questionsJSON
      });

    } else if (step === 'analyze') {
      if (!parsedProfile || !answers) {
        return res.status(400).json({ error: "Missing parsedProfile or answers in request." });
      }

      console.log("[Backend] Step 3: Analyzing Fit via Gemini...");
      const step3Prompt = `You are an expert AI Career Coach. Analyze the candidate's resume and their answers to the clarifying questions to score their fit against the following 6 AI career archetypes:
1. ML Engineer (focuses on training, evaluation, and scaling ML models)
2. MLOps/Infra (focuses on deployment, orchestration, CI/CD, pipelines, and ML systems engineering)
3. Applied Researcher (focuses on adapting cutting-edge research, custom architectures, reading papers, and experimenting)
4. AI Product Builder (focuses on building apps, API integration, prompt engineering, UX, and bringing AI to users)
5. AI Safety/Research Engineer (focuses on alignment, security, testing models for vulnerabilities, ethics, and evaluation)
6. Data Engineer for ML (focuses on data pipelines, ETL, databases, feature stores, and clean data preparation)

For each archetype, calculate a match score from 0 to 100 based on their experience, answers, skills, and working style. Also provide a detailed, specific rationale explaining why they scored that way.

Format your response as a JSON object, where the keys are the EXACT archetype names:
{
  "ML Engineer": { "score": number, "rationale": "string" },
  "MLOps/Infra": { "score": number, "rationale": "string" },
  "Applied Researcher": { "score": number, "rationale": "string" },
  "AI Product Builder": { "score": number, "rationale": "string" },
  "AI Safety/Research Engineer": { "score": number, "rationale": "string" },
  "Data Engineer for ML": { "score": number, "rationale": "string" }
}

Candidate Profile:
${JSON.stringify(parsedProfile, null, 2)}

Clarifying Question Answers:
${JSON.stringify(answers, null, 2)}

Ensure the output matches this schema exactly. Return ONLY valid JSON.`;

      const scoresText = await callGemini(apiKey, [{ text: step3Prompt }]);
      let scoresJSON;
      try {
        scoresJSON = JSON.parse(scoresText.trim());
      } catch (e) {
        console.error("JSON parsing failed for fit analyzer response:", scoresText);
        throw new Error("Failed to analyze career fit.");
      }

      console.log("[Backend] Step 4: Generating Mentoring Report via Gemini...");
      const step4Prompt = `You are a world-class AI Career Mentor. Combine the candidate's profile, their answers, and their archetype scores to generate a comprehensive, highly actionable career report.

You MUST follow these constraints:
1. Pick the primary matching archetype as 'primaryArchetype' (must match one of the 6 archetypes exactly).
2. Generate an 'executiveSummary' explaining why this path fits them best.
3. Identify 3-5 critical 'skillGaps' they need to fill to succeed in this role. Each gap should have a skill name, importance ('high' | 'medium' | 'low'), and specific details/context.
4. Suggest 2-3 concrete, unique, and non-generic 'projectIdeas' that would serve as proof-of-work on their resume. For each project, include a title, description, architecture/tech stack details, and what skills they will acquire.
5. List 3-4 real, verified 'learningResources' (courses, books, or documentation) that are highly regarded in the industry. DO NOT INVENT COURSE NAMES. Use real, high-quality resources (e.g., DeepLearning.AI's "Deep Learning Specialization", Fast.ai "Practical Deep Learning for Coders", Hugging Face NLP Course, Stanford CS229, Chip Huyen's "Designing Machine Learning Systems" book, etc.). Provide the title, provider/author, a clear description, and the resource type ('course' | 'book' | 'documentation').

Format your response as a JSON object with this exact structure:
{
  "primaryArchetype": "string",
  "executiveSummary": "string",
  "archetypesScores": ${JSON.stringify(scoresJSON)},
  "skillGaps": [
    { "skill": "string", "importance": "high" | "medium" | "low", "details": "string" }
  ],
  "projectIdeas": [
    { "title": "string", "description": "string", "architecture": "string", "skillsAcquired": ["string"] }
  ],
  "learningResources": [
    { "title": "string", "provider": "string", "description": "string", "type": "course" | "book" | "documentation" }
  ]
}

Candidate Profile:
${JSON.stringify(parsedProfile, null, 2)}

Clarifying Question Answers:
${JSON.stringify(answers, null, 2)}

Ensure the output matches this schema exactly. Return ONLY valid JSON.`;

      const reportText = await callGemini(apiKey, [{ text: step4Prompt }]);
      let reportJSON;
      try {
        reportJSON = JSON.parse(reportText.trim());
      } catch (e) {
        console.error("JSON parsing failed for report generator response:", reportText);
        throw new Error("Failed to generate career report.");
      }

      return res.json(reportJSON);

    } else {
      return res.status(400).json({ error: "Invalid step parameter." });
    }
  } catch (error) {
    console.error("[Backend Error]:", error);
    return res.status(500).json({ error: error.message || "An unexpected error occurred during analysis." });
  }
});

app.listen(PORT, () => {
  console.log(`[Backend Server] Running on http://localhost:${PORT}`);
  console.log(`[Backend Server] API Key Loaded: ${process.env.GEMINI_API_KEY ? 'YES' : 'NO (Mock Mode Activated)'}`);
});
