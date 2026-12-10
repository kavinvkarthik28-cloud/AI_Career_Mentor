export async function readResumeText(input) {
  if (input.resumeText) return input.resumeText;
  const bytes = Uint8Array.from(atob(input.resumeFile), character => character.charCodeAt(0));
  if (input.resumeMimeType !== 'application/pdf') {
    const { default: mammoth } = await import('mammoth/mammoth.browser.min.js');
    const result = await mammoth.extractRawText({ arrayBuffer: bytes.buffer });
    return result.value;
  }
  const [pdfjs, worker] = await Promise.all([
    import('pdfjs-dist/build/pdf.min.mjs'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
  ]);
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  const task = pdfjs.getDocument({ data: bytes, isEvalSupported: false });
  try {
    const pdf = await task.promise;
    const pages = [];
    for (let index = 1; index <= pdf.numPages; index++) {
      const page = await pdf.getPage(index);
      const content = await page.getTextContent();
      pages.push(content.items.map(item => (item.str || '') + (item.hasEOL ? '\n' : ' ')).join(''));
    }
    return pages.join('\n');
  } finally {
    await task.destroy();
  }
}
