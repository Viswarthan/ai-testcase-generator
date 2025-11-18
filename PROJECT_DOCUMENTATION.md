# AI Test Case Generator - Project Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Features](#features)
4. [System Requirements](#system-requirements)
5. [Installation Guide](#installation-guide)
6. [Configuration](#configuration)
7. [Running the Application](#running-the-application)
8. [How to Use](#how-to-use)
9. [Project Structure](#project-structure)
10. [API Endpoints](#api-endpoints)
11. [Troubleshooting](#troubleshooting)

---

## 📖 Project Overview

The **AI Test Case Generator** is an intelligent web application that automatically generates comprehensive test cases for websites and software specifications. It uses AI (OpenAI's GPT-4) to analyze web pages and specification documents, then creates test cases in simple, easy-to-understand English.

### Key Capabilities:
- Generate test cases from website URLs
- Generate test cases from specification documents (PDF, Word, TXT)
- Combine both URL and specifications for comprehensive testing
- Export test cases to Excel format
- AI-powered with natural language output

---

## 🛠️ Technology Stack

### Backend
- **Node.js** (v24.11.1) - JavaScript runtime environment
- **Express.js** (v4.18.2) - Web application framework
- **OpenAI API** (v4.3.1) - AI/GPT integration for test case generation
- **Playwright** (v1.38.0) - Web scraping and browser automation
- **Multer** - File upload handling middleware
- **pdf-parse** - PDF text extraction
- **mammoth** - Word document (.docx) text extraction
- **xlsx** - Excel file generation

### Frontend
- **HTML5** - Markup structure
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - Client-side functionality
- **Fetch API** - Asynchronous HTTP requests

### Other Tools
- **dotenv** (v16.0.0) - Environment variable management

---

## ✨ Features

### 1. **Flexible Input Options**
- Enter website URL only
- Upload specification document only (PDF, Word, TXT)
- Type specification text manually
- Combine URL + specification for enhanced test cases

### 2. **AI-Powered Generation**
- Uses GPT-4 Mini model for intelligent test case creation
- Generates test cases in simple, non-technical English
- Produces structured test cases with:
  - Test Case ID
  - Title
  - Step-by-step instructions
  - Expected results

### 3. **Document Processing**
- **PDF files**: Extracts text using pdf-parse
- **Word documents**: Extracts text using mammoth
- **Text files**: Direct reading
- Maximum file size: 10MB

### 4. **Excel Export**
- Download test cases as formatted Excel spreadsheet
- Includes columns: Test Case ID, Title, Steps, Expected Result
- Auto-adjusted column widths for readability

### 5. **Modern UI Design**
- Responsive design (mobile and desktop)
- Purple gradient theme
- Smooth animations and transitions
- Clear visual feedback
- Professional card-based layout

---

## 💻 System Requirements

### Required Software
- **Operating System**: Windows 10/11, macOS, or Linux
- **Node.js**: Version 14.x or higher (v24.11.1 recommended)
- **npm**: Version 6.x or higher (comes with Node.js)
- **Modern Web Browser**: Chrome, Firefox, Edge, or Safari
- **OpenAI API Key**: Required for AI functionality

### Hardware Requirements
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: 500MB free space
- **Internet Connection**: Required for API calls

---

## 📥 Installation Guide

### Step 1: Install Node.js
1. Download Node.js from https://nodejs.org/
2. Install the LTS (Long Term Support) version
3. Verify installation:
   ```powershell
   node --version
   npm --version
   ```

### Step 2: Add Node.js to PATH (Windows)
If you get "node is not recognized" error:
1. Search for "Environment Variables" in Windows Start menu
2. Click "Edit the system environment variables"
3. Click "Environment Variables" button
4. Under "System variables", find "Path"
5. Click "Edit" → "New" → Add: `C:\Program Files\nodejs\`
6. Click OK on all dialogs
7. Restart your terminal

### Step 3: Download Project Files
Extract the project to your desired location, e.g.:
```
C:\Users\YourName\Desktop\ai-testcase-generator
```

### Step 4: Install Dependencies
Open PowerShell/Terminal in the project directory and run:
```powershell
npm install
```

This will install all required packages:
- express
- playwright
- openai
- dotenv
- xlsx
- multer
- pdf-parse
- mammoth

### Step 5: Install Playwright Browsers
**Important**: This requires Administrator privileges on Windows

Open PowerShell as Administrator:
```powershell
cd "C:\Users\YourName\Desktop\ai-testcase-generator"
npx playwright install chromium
```

If blocked by group policy, run the command in an elevated PowerShell window.

---

## ⚙️ Configuration

### 1. Create .env File
The project includes a `.env` file in the root directory. Configure it as follows:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
```

### 2. Get OpenAI API Key
1. Go to https://platform.openai.com/account/api-keys
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)
5. Paste it in the `.env` file

**Example:**
```env
OPENAI_API_KEY=sk-proj-A2vgWRXTrcC3Ob4afl1UtFKj6dISe...
PORT=5000
```

### 3. Save the File
Make sure to save the `.env` file after adding your API key.

---

## 🚀 Running the Application

### Option 1: Using PowerShell (Windows)
```powershell
# Navigate to project directory
cd "C:\Users\YourName\Desktop\ai-testcase-generator"

# Add Node.js to PATH (if needed)
$env:Path += ";C:\Program Files\nodejs\"

# Start the server
node src/server.js
```

### Option 2: Using npm Script
```powershell
npm start
```

### Expected Output
You should see:
```
🚀 Server running on port 5000
```

### Access the Application
Open your web browser and navigate to:
```
http://localhost:5000
```

---

## 📱 How to Use

### Method 1: Generate from Website URL Only
1. Open http://localhost:5000
2. Enter a website URL (e.g., https://example.com)
3. Leave specification empty
4. Click "✨ Generate Test Cases"
5. Wait for AI to analyze and generate test cases
6. Click "📥 Download as Excel" to export

### Method 2: Generate from Specification Document Only
1. Open http://localhost:5000
2. Leave URL empty
3. Click the file upload area
4. Select a PDF, Word, or TXT file with your specification
5. Click "✨ Generate Test Cases"
6. Download results as Excel

### Method 3: Generate from Manual Specification
1. Open http://localhost:5000
2. Leave URL empty
3. Type your specification in the text area
4. Click "✨ Generate Test Cases"
5. Download results

### Method 4: Combine URL + Specification
1. Enter both a website URL
2. Upload a document OR type specification
3. Click "✨ Generate Test Cases"
4. AI will analyze both and create comprehensive test cases

---

## 📁 Project Structure

```
ai-testcase-generator/
│
├── src/
│   ├── server.js                 # Main Express server
│   └── services/
│       ├── aiService.js          # OpenAI integration
│       └── playwrightService.js  # Web scraping with Playwright
│
├── uploads/                      # Temporary folder for uploaded files
├── node_modules/                 # npm dependencies (auto-generated)
│
├── .env                          # Environment variables (API keys)
├── package.json                  # Project metadata and dependencies
├── package-lock.json             # Locked dependency versions
├── README.md                     # Basic project info
└── PROJECT_DOCUMENTATION.md      # This file
```

### Key Files Explained

#### `src/server.js`
- Main application server
- Handles HTTP requests and responses
- Serves the HTML/CSS/JavaScript frontend
- File upload processing
- Routes to API endpoints

#### `src/services/aiService.js`
- Integrates with OpenAI API
- Constructs prompts for GPT-4 Mini
- Processes AI responses
- Handles both URL-based and specification-only requests

#### `src/services/playwrightService.js`
- Uses Playwright to visit websites
- Extracts HTML content and page title
- Handles browser automation

#### `.env`
- Stores sensitive configuration
- OpenAI API key
- Server port number

---

## 🔌 API Endpoints

### 1. `GET /`
**Description**: Serves the main HTML page with the UI

**Response**: HTML page

---

### 2. `POST /generate-testcases`
**Description**: Generates test cases from URL and/or specification

**Request Body**:
```json
{
  "url": "https://example.com",  // Optional
  "specification": "Test specification text"  // Optional
}
```

**Response**:
```json
{
  "message": "Test cases generated",
  "testCases": "```json\n[{...}]\n```"
}
```

**Error Response**:
```json
{
  "error": "Please provide either a URL or specification"
}
```

---

### 3. `POST /upload-spec`
**Description**: Uploads and processes specification document

**Request**: Multipart form data with file field `specFile`

**Accepts**: `.pdf`, `.doc`, `.docx`, `.txt` (max 10MB)

**Response**:
```json
{
  "text": "Extracted text from document",
  "message": "Document processed successfully"
}
```

**Error Response**:
```json
{
  "error": "Unsupported file format. Please upload PDF, Word, or TXT files."
}
```

---

### 4. `POST /download-excel`
**Description**: Converts test cases to Excel format and downloads

**Request Body**:
```json
{
  "testCases": "Test cases JSON string",
  "url": "https://example.com"
}
```

**Response**: Excel file (application/vnd.openxmlformats-officedocument.spreadsheetml.sheet)

---

## 🐛 Troubleshooting

### Issue 1: "node is not recognized"
**Solution**: Add Node.js to PATH
```powershell
$env:Path += ";C:\Program Files\nodejs\"
```
Or add permanently via System Environment Variables.

---

### Issue 2: "npm is not recognized"
**Solution**: Reinstall Node.js from https://nodejs.org/

---

### Issue 3: Port 5000 Already in Use
**Solution**: Kill existing process or change port in `.env`
```powershell
Get-Process -Name node | Stop-Process -Force
```

---

### Issue 4: Playwright Install Blocked by Group Policy
**Solution**: Run in elevated PowerShell (Administrator)
```powershell
Start-Process powershell -Verb RunAs
npx playwright install chromium
```

---

### Issue 5: "401 Incorrect API key"
**Solution**: 
1. Check `.env` file has correct OpenAI API key
2. Key should start with `sk-`
3. Restart server after updating `.env`

---

### Issue 6: "Executable doesn't exist" (Playwright)
**Solution**: Browser version mismatch
```powershell
# In elevated PowerShell
npx playwright install --force
```

---

### Issue 7: File Upload Not Working
**Solution**: 
1. Check file is under 10MB
2. Ensure file format is PDF, Word, or TXT
3. Check browser console for errors (F12)

---

### Issue 8: Test Cases Not Generating
**Solution**:
1. Check OpenAI API key is valid
2. Verify you have API credits
3. Check console logs for errors
4. Ensure at least URL or specification is provided

---

## 📞 Support & Maintenance

### Logs
Server logs appear in the terminal where you run `node src/server.js`

Look for:
- `🔍 Analyzing page: ...`
- `🧠 Generating test cases...`
- `❌ Error: ...`

### Browser Console
Press F12 in browser to see client-side logs and errors.

### Updating Dependencies
```powershell
npm update
```

### Reinstalling Everything
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

---

## 📄 License & Credits

### Technologies Used
- **Node.js**: Copyright Node.js contributors
- **Express.js**: MIT License
- **OpenAI**: API usage subject to OpenAI terms
- **Playwright**: Apache License 2.0
- **Other packages**: See individual licenses in node_modules

### OpenAI Usage
This application uses OpenAI's GPT-4 API. Usage is subject to:
- OpenAI Terms of Service
- API rate limits
- Billing based on tokens used

---

## 🎯 Best Practices

### 1. Security
- Never commit `.env` file to version control
- Keep API keys secret
- Regenerate API key if exposed

### 2. Cost Management
- Monitor OpenAI API usage at https://platform.openai.com/usage
- Set usage limits in OpenAI dashboard
- Each request costs based on tokens (text length)

### 3. Performance
- Limit specification document size (under 5MB recommended)
- Use clear, concise specifications
- Avoid analyzing very large websites

### 4. Quality
- Provide detailed specifications for better test cases
- Review and refine generated test cases
- Combine URL + specification for best results

---

## 📧 Contact & Support

For issues or questions:
1. Check this documentation
2. Review error logs
3. Check Node.js and npm versions
4. Verify OpenAI API key and credits

---

**Version**: 1.0.0  
**Last Updated**: November 18, 2025  
**Author**: AI Test Case Generator Team

---

## 🎉 Quick Start Summary

```powershell
# 1. Install Node.js from nodejs.org

# 2. Navigate to project
cd "path\to\ai-testcase-generator"

# 3. Install dependencies
npm install

# 4. Install Playwright (as Admin)
npx playwright install chromium

# 5. Add OpenAI API key to .env file
# OPENAI_API_KEY=sk-your-key-here

# 6. Start server
node src/server.js

# 7. Open browser
# http://localhost:5000
```

**Congratulations! Your AI Test Case Generator is ready to use! 🚀**
