// Example profile and recommendations used by the guided demo.
export function getSampleAssessment() {
  const parsedProfile = {
    name: "Alex Mercer",
    email: "alex.mercer@example.com",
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

export function getSampleReport(answers) {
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
