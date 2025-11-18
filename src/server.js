
import express from "express";
import dotenv from "dotenv";
import XLSX from "xlsx";
import multer from "multer";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");
import mammoth from "mammoth";
import fs from "fs";
import { analyzePage } from "./services/playwrightService.js";
import { generateTestCases } from "./services/aiService.js";

dotenv.config();
const app = express();
app.use(express.json());

// Configure multer for file uploads
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <title>AI Test Case Generator</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;400&display=swap" rel="stylesheet">
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          min-height: 100vh;
          margin: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          padding: 20px;
        }
        .container {
          max-width: 700px;
          margin: 40px auto;
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 40px 30px;
          text-align: center;
          color: white;
        }
        .header h1 {
          font-size: 2.2rem;
          font-weight: 700;
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
        }
        .header p {
          font-size: 1.1rem;
          opacity: 0.95;
          font-weight: 400;
        }
        .content {
          padding: 40px 35px;
        }
        .form-group {
          margin-bottom: 25px;
        }
        .form-group label {
          display: block;
          font-size: 0.95rem;
          font-weight: 600;
          color: #374151;
          margin-bottom: 8px;
        }
        .optional {
          color: #9ca3af;
          font-weight: 400;
          font-size: 0.85rem;
        }
        input[type="text"], textarea {
          width: 100%;
          padding: 14px 16px;
          border: 2px solid #e5e7eb;
          border-radius: 10px;
          font-size: 1rem;
          font-family: inherit;
          transition: all 0.3s;
          background: #f9fafb;
        }
        input[type="text"]:focus, textarea:focus {
          outline: none;
          border-color: #667eea;
          background: #ffffff;
          box-shadow: 0 0 0 3px rgba(102,126,234,0.1);
        }
        textarea {
          min-height: 100px;
          resize: vertical;
        }
        .file-upload-wrapper {
          margin-top: 15px;
        }
        .file-upload {
          position: relative;
          width: 100%;
          padding: 30px;
          border: 3px dashed #d1d5db;
          border-radius: 12px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s;
          background: #f9fafb;
        }
        .file-upload:hover {
          border-color: #667eea;
          background: #eef2ff;
        }
        .file-upload input[type="file"] {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          opacity: 0;
          cursor: pointer;
        }
        .file-upload-content {
          pointer-events: none;
        }
        .file-icon {
          font-size: 2.5rem;
          margin-bottom: 10px;
        }
        .file-text {
          font-size: 1rem;
          color: #6b7280;
          font-weight: 500;
        }
        .file-name {
          margin-top: 12px;
          padding: 8px 16px;
          background: #eef2ff;
          border-radius: 8px;
          color: #667eea;
          font-weight: 600;
          font-size: 0.9rem;
          display: none;
        }
        .file-name.show {
          display: block;
        }
        .divider {
          text-align: center;
          margin: 20px 0;
          position: relative;
        }
        .divider::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: #e5e7eb;
        }
        .divider span {
          position: relative;
          background: white;
          padding: 0 15px;
          color: #9ca3af;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .btn-primary {
          width: 100%;
          padding: 16px;
          border: none;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 15px rgba(102,126,234,0.4);
          margin-top: 10px;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102,126,234,0.5);
        }
        .btn-primary:active {
          transform: translateY(0);
        }
        .btn-secondary {
          width: 100%;
          padding: 16px;
          border: none;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 15px rgba(16,185,129,0.4);
          margin-top: 15px;
          display: none;
        }
        .btn-secondary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(16,185,129,0.5);
        }
        .loading {
          text-align: center;
          padding: 20px;
          color: #667eea;
          font-weight: 600;
          font-size: 1.05rem;
          display: none;
        }
        .loading.show {
          display: block;
        }
        #result {
          margin-top: 25px;
          padding: 20px;
          background: #f9fafb;
          border-radius: 12px;
          border-left: 4px solid #667eea;
          font-size: 0.95rem;
          line-height: 1.6;
          color: #374151;
          white-space: pre-wrap;
          word-wrap: break-word;
          max-height: 600px;
          overflow-y: auto;
        }
        #result:empty {
          display: none;
        }
        @media (max-width: 768px) {
          .header h1 { font-size: 1.8rem; }
          .content { padding: 30px 25px; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1><span>🤖</span> AI Test Case Generator</h1>
          <p>Generate comprehensive test cases using AI</p>
        </div>
        <div class="content">
          <div class="form-group">
            <label>Website URL <span class="optional">(optional)</span></label>
            <input type="text" id="url" placeholder="e.g., https://example.com or leave empty" />
          </div>
          
          <div class="divider"><span>AND/OR</span></div>
          
          <div class="form-group">
            <label>Test Specification <span class="optional">(optional)</span></label>
            <textarea id="specification" placeholder="Describe what needs to be tested, requirements, user flows, etc..."></textarea>
            
            <div class="file-upload-wrapper">
              <div class="file-upload">
                <input type="file" id="specFile" accept=".pdf,.doc,.docx,.txt" onchange="handleFileUpload(event)" />
                <div class="file-upload-content">
                  <div class="file-icon">📄</div>
                  <div class="file-text">Click to upload specification document<br/><small>(PDF, Word, or TXT)</small></div>
                </div>
              </div>
              <div class="file-name" id="fileName"></div>
            </div>
          </div>
          
          <button class="btn-primary" onclick="generateTests()">✨ Generate Test Cases</button>
          <button class="btn-secondary" id="downloadBtn" onclick="downloadExcel()">📥 Download as Excel</button>
          
          <div class="loading" id="loading">
            <div>⏳ Analyzing and generating test cases...</div>
            <small>This may take a moment</small>
          </div>
          
          <div id="result"></div>
        </div>
      </div>
      <script>
        let testCasesData = null;
        let uploadedFile = null;
        
        function handleFileUpload(event) {
          const file = event.target.files[0];
          if (file) {
            uploadedFile = file;
            const fileNameDiv = document.getElementById('fileName');
            fileNameDiv.textContent = '✓ ' + file.name + ' uploaded';
            fileNameDiv.classList.add('show');
          }
        }
        
        async function generateTests() {
          const url = document.getElementById('url').value.trim();
          let specification = document.getElementById('specification').value.trim();
          const loading = document.getElementById('loading');
          const result = document.getElementById('result');
          
          // Validate: At least URL or specification/file must be provided
          if (!url && !specification && !uploadedFile) {
            alert('Please provide at least one of the following:\\n- Website URL\\n- Test specification\\n- Upload a specification document');
            return;
          }
          
          loading.classList.add('show');
          result.innerHTML = '';
          document.getElementById('downloadBtn').style.display = 'none';
          
          try {
            // If file is uploaded, extract text from it first
            if (uploadedFile) {
              console.log('Processing uploaded file:', uploadedFile.name);
              const formData = new FormData();
              formData.append('specFile', uploadedFile);
              
              const uploadResponse = await fetch('/upload-spec', {
                method: 'POST',
                body: formData
              });
              
              const uploadData = await uploadResponse.json();
              if (uploadResponse.ok) {
                specification = uploadData.text;
                console.log('Extracted text length:', specification.length);
              } else {
                loading.classList.remove('show');
                result.innerHTML = '<strong>❌ Error:</strong> ' + (uploadData.error || 'Failed to process document');
                return;
              }
            }
            
            console.log('Generating test cases for URL:', url || 'No URL provided');
            const response = await fetch('/generate-testcases', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ url: url || null, specification })
            });
            const data = await response.json();
            loading.classList.remove('show');
            if (response.ok) {
              testCasesData = data.testCases;
              result.innerHTML = '<strong>✅ Test Cases Generated Successfully:</strong>\\n\\n' + data.testCases;
              document.getElementById('downloadBtn').style.display = 'block';
            } else {
              result.innerHTML = '<strong>❌ Error:</strong> ' + data.error;
            }
          } catch (error) {
            console.error('Error generating test cases:', error);
            loading.classList.remove('show');
            result.innerHTML = '<strong>❌ Error:</strong> ' + error.message;
          }
        }
        async function downloadExcel() {
          const url = document.getElementById('url').value;
          try {
            const response = await fetch('/download-excel', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ testCases: testCasesData, url })
            });
            const blob = await response.blob();
            const downloadUrl = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = downloadUrl;
            a.download = 'test_cases.xlsx';
            document.body.appendChild(a);
            a.click();
            a.remove();
          } catch (error) {
            alert('Error downloading Excel: ' + error.message);
          }
        }
      </script>
    </body>
    </html>
  `);
});

// File upload endpoint
app.post("/upload-spec", upload.single('specFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filePath = req.file.path;
    const fileExt = req.file.originalname.split('.').pop().toLowerCase();
    let extractedText = '';

    try {
      if (fileExt === 'pdf') {
        // Extract text from PDF
        const dataBuffer = fs.readFileSync(filePath);
        const pdfData = await pdfParse(dataBuffer);
        extractedText = pdfData.text;
      } else if (fileExt === 'docx' || fileExt === 'doc') {
        // Extract text from Word document
        const result = await mammoth.extractRawText({ path: filePath });
        extractedText = result.value;
      } else if (fileExt === 'txt') {
        // Read plain text file
        extractedText = fs.readFileSync(filePath, 'utf8');
      } else {
        return res.status(400).json({ error: "Unsupported file format. Please upload PDF, Word, or TXT files." });
      }

      // Clean up the uploaded file
      fs.unlinkSync(filePath);

      if (!extractedText.trim()) {
        return res.status(400).json({ error: "Could not extract text from the document" });
      }

      console.log(`📄 Extracted ${extractedText.length} characters from ${req.file.originalname}`);
      res.json({ text: extractedText, message: "Document processed successfully" });
    } catch (error) {
      // Clean up file on error
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
      throw error;
    }
  } catch (err) {
    console.error("❌ Error processing document:", err);
    res.status(500).json({ error: "Failed to process document: " + err.message });
  }
});

app.post("/generate-testcases", async (req, res) => {
  try {
    const { url, specification } = req.body;
    
    // Validate: At least URL or specification must be provided
    if (!url && !specification) {
      return res.status(400).json({ error: "Please provide either a URL or specification" });
    }

    let html = '';
    let title = '';
    
    // Only analyze the page if URL is provided
    if (url) {
      console.log(`🔍 Analyzing page: ${url}`);
      const pageData = await analyzePage(url);
      html = pageData.html;
      title = pageData.title;
    } else {
      console.log(`🔍 No URL provided, using specification only`);
    }

    console.log(`🧠 Generating test cases...`);
    const testCases = await generateTestCases(url || 'No URL provided', title, html, specification);

    res.json({ message: "Test cases generated", testCases });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/download-excel", async (req, res) => {
  try {
    const { testCases, url } = req.body;
    
    // Parse test cases from string to array
    let testCasesArray;
    try {
      // Extract JSON from markdown if present
      const jsonMatch = testCases.match(/```json\n([\s\S]*?)\n```/);
      if (jsonMatch) {
        testCasesArray = JSON.parse(jsonMatch[1]);
      } else {
        testCasesArray = JSON.parse(testCases);
      }
    } catch (e) {
      return res.status(400).json({ error: "Invalid test cases format" });
    }

    // Convert to Excel-friendly format with simple English
    const excelData = testCasesArray.map(tc => ({
      "Test Case ID": tc.id,
      "Test Case Title": tc.title,
      "Test Steps": tc.steps.map((step, i) => `${i + 1}. ${step}`).join('\n'),
      "Expected Result": tc.expectedResult
    }));

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(excelData);
    
    // Set column widths
    ws['!cols'] = [
      { wch: 12 },  // ID column
      { wch: 40 },  // Title column
      { wch: 60 },  // Steps column
      { wch: 50 }   // Expected Result column
    ];

    XLSX.utils.book_append_sheet(wb, ws, "Test Cases");

    // Generate buffer
    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

    // Send file
    res.setHeader('Content-Disposition', 'attachment; filename=test_cases.xlsx');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
  } catch (err) {
    console.error("❌ Error generating Excel:", err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
