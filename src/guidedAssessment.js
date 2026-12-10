const paths = [
  ['ML Engineer', 'Compare models and measure prediction errors', 'Compare two models on a held-out dataset and explain their most common errors.'],
  ['MLOps Engineer', 'Deploy a reliable service', 'Deploy a small inference service and track its response time and failures.'],
  ['Applied Researcher', 'Design an experiment to test an idea', 'Test one hypothesis against a baseline and record what changes the outcome.'],
  ['AI Product Builder', 'Build a feature someone can use', 'Prototype one feature and watch two users try it before revising it.'],
  ['ML Data Engineer', 'Improve the quality of the data', 'Build a repeatable data pipeline with checks for missing and inconsistent values.'],
  ['AI Safety Engineer', 'Investigate where a system can fail', 'Document failure cases and check whether a proposed safeguard reduces them.'],
];

export function guidedQuestions(text) {
  const excerpts = text.split(/\n|(?<=[.!?])\s+/)
    .map(line => line.replace(/^[-#*\s]+/, '').trim())
    .filter(line => line.length >= 12 && !/@|https?:|\+?\d[\d ()-]{7,}\d|^(name|location|bio|company):/i.test(line));
  const project = excerpts.find(line => /\b(built|created|developed|trained|designed|led|implemented|managed|analyzed|organised|organized|description)\b/i.test(line)) || excerpts[0];
  if (!project) throw new Error('Please paste a few sentences about a project or skill so we can prepare relevant questions.');
  const focus = project.length > 160 ? project.slice(0, 157) + '…' : project;
  const skill = text.match(/\b(python|sql|java(script)?|react|c\+\+|excel|typescript|tensorflow|figma|pytorch|docker|pandas|leadership|communication)\b/i)?.[0];
  return [
    { id: 'experience', context: 'From your profile: “' + focus + '”', question: 'Which part of this experience would you like to build on?', options: ['Solving a technical problem', 'Working with people', 'Investigating results', 'Creating something from scratch'] },
    { id: 'direction', context: skill ? 'Your profile mentions ' + skill + '.' : 'Think about the experience you selected above.', question: skill ? 'How would you like to apply ' + skill + ' in your next project?' : 'What would you like to try next with this experience?', options: paths.map(path => path[1]) },
  ];
}

export function guidedPlan(answers) {
  const choice = answers.find(answer => answer.questionId === 'direction')?.selectedAnswer;
  const path = paths.find(item => item[1] === choice);
  return { title: path[0], nextStep: path[2] };
}
