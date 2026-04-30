import * as pdfjs from 'pdfjs-dist';
import mammoth from 'mammoth';

// Set up worker using a reliable CDN
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export const extractTextFromPDF = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
  let text = '';
  
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const strings = content.items.map(item => item.str);
    text += strings.join('\n') + '\n';
  }

  
  return text;
};

export const extractTextFromDocx = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
};

export const extractText = async (file) => {
  if (file.type === 'application/pdf') {
    return await extractTextFromPDF(file);
  } else if (file.name.endsWith('.docx')) {
    return await extractTextFromDocx(file);
  } else {
    throw new Error('Unsupported file type');
  }
};
