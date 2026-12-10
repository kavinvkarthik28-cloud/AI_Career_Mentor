import { useState, useRef } from 'react';
import { Upload, FileText, X, AlertCircle, GitBranch, Loader2 } from 'lucide-react';

export default function UploadPage({ onUpload, onBack, onSample, requestError }) {
  const [file, setFile] = useState(null);
  const [pastedText, setPastedText] = useState('');
  const [githubUsername, setGithubUsername] = useState('');
  const [githubLoading, setGithubLoading] = useState(false);
  const [githubStatus, setGithubStatus] = useState('');
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('file'); // 'file' | 'text' | 'github'
  const fileInputRef = useRef(null);

  const getMimeType = (filename) => {
    const ext = filename.split('.').pop().toLowerCase();
    if (ext === 'pdf') return 'application/pdf';
    if (ext === 'docx') return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    return '';
  };

  const handleFile = (selectedFile) => {
    setError('');
    if (!selectedFile) return;

    const mimeType = getMimeType(selectedFile.name);
    if (!mimeType) {
      setError('Unsupported file type. Please upload a PDF or DOCX file.');
      return;
    }

    if (selectedFile.size > 7 * 1024 * 1024) {
      setError('File size exceeds the 7 MB limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const base64Data = reader.result.split(',')[1];
        setFile({
          name: selectedFile.name,
          mimeType: mimeType,
          base64: base64Data,
          size: (selectedFile.size / 1024).toFixed(1) + ' KB'
        });
      } catch {
        setError('Error reading file. Please try pasting the text instead.');
      }
    };
    reader.onerror = () => setError('Error reading file. Please try pasting the text instead.');
    reader.readAsDataURL(selectedFile);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const clearFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'file') {
      if (!file) {
        setError('Please upload a resume file first.');
        return;
      }
      onUpload({ resumeFile: file.base64, resumeMimeType: file.mimeType });
    } else if (activeTab === 'text') {
      if (!pastedText.trim()) {
        setError('Please paste your resume text first.');
        return;
      }
      if (pastedText.trim().length < 150) {
        setError('Pasted text seems too short to be a valid resume.');
        return;
      }
      onUpload({ resumeText: pastedText.trim() });
    }
  };

  const handleGithubImport = async (e) => {
    e.preventDefault();
    setError('');
    const username = githubUsername.trim();
    if (!/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(username)) {
      setError('Enter a valid GitHub username.');
      return;
    }

    setGithubLoading(true);
    setGithubStatus('Connecting to GitHub API...');

    try {
      // 1. Fetch user data
      setGithubStatus(`Fetching profile details for "${username}"...`);
      const userRes = await fetch(`https://api.github.com/users/${username}`);
      if (!userRes.ok) {
        if (userRes.status === 404) {
          throw new Error(`GitHub user "${username}" was not found. Please check spelling.`);
        }
        throw new Error(`GitHub API returned error: ${userRes.statusText} (${userRes.status})`);
      }
      const userData = await userRes.json();

      // 2. Fetch repos
      setGithubStatus('Scraping public repository listings...');
      const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=stars&per_page=6`);
      if (!reposRes.ok) {
        throw new Error('Failed to fetch repositories list.');
      }
      const repos = await reposRes.json();

      // 3. Fetch READMEs for top 3 repositories
      let markdownDossier = `# GitHub Profile: ${userData.login}\n`;
      markdownDossier += `Name: ${userData.name || 'N/A'}\n`;
      markdownDossier += `Bio: ${userData.bio || 'N/A'}\n`;
      markdownDossier += `Company: ${userData.company || 'N/A'}\n`;
      markdownDossier += `Location: ${userData.location || 'N/A'}\n`;
      markdownDossier += `Blog/Website: ${userData.blog || 'N/A'}\n`;
      markdownDossier += `Public Repositories count: ${userData.public_repos}\n\n`;
      markdownDossier += `## Pinned & Top Repositories\n\n`;

      for (let i = 0; i < repos.length; i++) {
        const repo = repos[i];
        setGithubStatus(`Downloading README.md for repository "${repo.name}"...`);
        
        markdownDossier += `### ${repo.name}\n`;
        markdownDossier += `- Primary Language: ${repo.language || 'N/A'}\n`;
        markdownDossier += `- Stars: ${repo.stargazers_count}\n`;
        markdownDossier += `- Description: ${repo.description || 'No description provided.'}\n`;
        
        // Fetch README for top 3 repos to avoid API rate limits
        if (i < 3) {
          try {
            const readmeRes = await fetch(`https://api.github.com/repos/${username}/${repo.name}/readme`, {
              headers: {
                'Accept': 'application/vnd.github.v3.raw'
              }
            });
            if (readmeRes.ok) {
              const readmeText = await readmeRes.text();
              const truncatedReadme = readmeText.length > 1500 
                ? readmeText.slice(0, 1500) + "\n...[README truncated for token efficiency]..."
                : readmeText;
              markdownDossier += `- README:\n\`\`\`markdown\n${truncatedReadme}\n\`\`\`\n`;
            } else {
              markdownDossier += `- README: Not found or empty.\n`;
            }
          } catch (readErr) {
            console.warn(`Error fetching README for ${repo.name}:`, readErr);
            markdownDossier += `- README: Not accessible.\n`;
          }
        }
        markdownDossier += `\n`;
      }

      setGithubStatus('Compiling profile summary...');
      onUpload({ resumeText: markdownDossier });
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to import data from GitHub.');
    } finally {
      setGithubLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12 flex flex-col min-h-[80vh] justify-center">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="self-start text-xs font-mono text-editorial-secondary hover:text-editorial-primary uppercase tracking-widest mb-10 transition-editorial cursor-pointer"
        disabled={githubLoading}
      >
        &larr; Back to Home
      </button>

      <div className="space-y-6 mb-8">
        <h2 className="font-serif text-4xl md:text-5xl text-editorial-primary font-normal leading-tight">
          Add your experience
        </h2>
        <p className="text-editorial-secondary text-sm font-light leading-relaxed">
          Upload a résumé, paste your experience, or import your public GitHub profile.
          {' '}When you submit, your profile is sent to the assessment service for analysis with Gemini.
        </p>
        <button type="button" onClick={onSample} disabled={githubLoading} className="text-sm text-editorial-accent underline cursor-pointer">
          Try sample assessment
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-editorial-border mb-8 overflow-x-auto whitespace-nowrap">
        <button
          onClick={() => { if (!githubLoading) { setActiveTab('file'); setError(''); } }}
          className={`pb-3 px-4 font-mono text-xs uppercase tracking-wider border-b-2 transition-editorial cursor-pointer ${
            activeTab === 'file' 
              ? 'border-editorial-accent text-editorial-primary' 
              : 'border-transparent text-editorial-secondary hover:text-editorial-primary'
          }`}
          disabled={githubLoading}
        >
          Document (PDF/DOCX)
        </button>
        <button
          onClick={() => { if (!githubLoading) { setActiveTab('text'); setError(''); } }}
          className={`pb-3 px-4 font-mono text-xs uppercase tracking-wider border-b-2 transition-editorial cursor-pointer ${
            activeTab === 'text' 
              ? 'border-editorial-accent text-editorial-primary' 
              : 'border-transparent text-editorial-secondary hover:text-editorial-primary'
          }`}
          disabled={githubLoading}
        >
          Copy-Paste Text
        </button>
        <button
          onClick={() => { if (!githubLoading) { setActiveTab('github'); setError(''); } }}
          className={`pb-3 px-4 font-mono text-xs uppercase tracking-wider border-b-2 transition-editorial cursor-pointer flex items-center gap-2 ${
            activeTab === 'github' 
              ? 'border-editorial-accent text-editorial-primary' 
              : 'border-transparent text-editorial-secondary hover:text-editorial-primary'
          }`}
          disabled={githubLoading}
        >
          <GitBranch size={12} />
          GitHub Profile Lookup
        </button>
      </div>

      {/* Form Error Display */}
      {(error || requestError) && (
        <div role="alert" className="flex items-start gap-3 bg-red-950/20 border border-red-900/60 p-4 rounded text-red-400 text-sm mb-6 font-light">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <span>{error || requestError}</span>
        </div>
      )}

      {/* Forms Router */}
      {activeTab === 'file' && (
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-4">
            {!file ? (
              <div role="button" tabIndex={0} aria-label="Choose a PDF or DOCX résumé" onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); fileInputRef.current?.click(); }
              }}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border border-dashed p-12 rounded text-center transition-editorial cursor-pointer flex flex-col items-center justify-center min-h-[220px] ${
                  isDragActive 
                    ? 'border-editorial-accent bg-editorial-accent-muted' 
                    : 'border-editorial-border bg-editorial-card/40 hover:bg-editorial-card hover:border-editorial-border-light'
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileInput}
                  accept=".pdf,.docx"
                  className="hidden"
                />
                <Upload size={32} className="text-editorial-secondary mb-4" />
                <p className="font-sans font-medium text-editorial-primary text-sm mb-1">
                  Drag and drop your file here, or <span className="text-editorial-accent underline">browse</span>
                </p>
                <p className="text-[11px] font-mono text-editorial-secondary mt-1">
                  PDF or DOCX, up to 7 MB
                </p>
              </div>
            ) : (
              <div className="border border-editorial-border bg-editorial-card p-6 rounded flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-editorial-border/60 text-editorial-accent rounded">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h4 className="font-sans font-medium text-sm text-editorial-primary truncate max-w-[280px]">
                      {file.name}
                    </h4>
                    <p className="text-[10px] font-mono text-editorial-secondary mt-0.5">
                      {file.size}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={clearFile}
                  className="p-1 text-editorial-secondary hover:text-red-400 rounded transition-editorial cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-editorial-primary hover:bg-white text-editorial-bg font-sans font-medium py-4 rounded transition-editorial cursor-pointer text-sm uppercase tracking-wider"
          >
            Analyze Resume &amp; Generate Questions
          </button>
        </form>
      )}

      {activeTab === 'text' && (
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-2">
            <textarea
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              placeholder="Paste the full text of your resume here, including experience, skills, projects, and education..."
              className="w-full min-h-[260px] p-5 bg-editorial-card border border-editorial-border focus:border-editorial-border-light focus:outline-none rounded text-editorial-primary text-sm font-sans placeholder-editorial-secondary/40 leading-relaxed font-light resize-y"
            />
            <div className="text-[10px] font-mono text-editorial-secondary/80 text-right">
              {pastedText.length} characters pasted
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-editorial-primary hover:bg-white text-editorial-bg font-sans font-medium py-4 rounded transition-editorial cursor-pointer text-sm uppercase tracking-wider"
          >
            Analyze Resume &amp; Generate Questions
          </button>
        </form>
      )}

      {activeTab === 'github' && (
        <form onSubmit={handleGithubImport} className="space-y-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-[11px] font-mono text-editorial-secondary uppercase tracking-wider">
                GitHub Username
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-editorial-secondary font-mono text-sm select-none">
                  github.com/
                </span>
                <input
                  type="text"
                  value={githubUsername}
                  onChange={(e) => setGithubUsername(e.target.value)}
                  placeholder="username"
                  disabled={githubLoading}
                  className="w-full p-4 pl-28 bg-editorial-card border border-editorial-border focus:border-editorial-border-light focus:outline-none rounded text-editorial-primary text-sm font-sans placeholder-editorial-secondary/40 font-light"
                />
              </div>
            </div>

            {githubLoading && (
              <div className="flex items-center gap-3 border border-editorial-border bg-editorial-card/25 p-4 rounded text-xs text-editorial-secondary font-mono">
                <Loader2 size={14} className="animate-spin text-editorial-accent shrink-0" />
                <span>{githubStatus}</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={githubLoading}
            className="w-full bg-editorial-primary hover:bg-white text-editorial-bg font-sans font-medium py-4 rounded transition-editorial cursor-pointer text-sm uppercase tracking-wider flex items-center justify-center gap-2"
          >
            {githubLoading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Fetching Profile...
              </>
            ) : (
              <>
                <GitBranch size={16} />
                Import Profile &amp; Generate Questions
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
