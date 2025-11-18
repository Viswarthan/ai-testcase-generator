# 🤖 AI Test Case Generator

An intelligent web application that automatically generates comprehensive test cases using AI. Simply provide a website URL or upload a specification document, and get professional test cases in simple English within seconds.

![Node.js](https://img.shields.io/badge/Node.js-v24.11.1-green)
![Express](https://img.shields.io/badge/Express-v4.18.2-blue)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-orange)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- 🌐 **URL Analysis**: Automatically analyze any website and generate test cases
- 📄 **Document Upload**: Upload PDF, Word, or text files with specifications
- 🤖 **AI-Powered**: Uses OpenAI GPT-4 for intelligent test case generation
- 📊 **Excel Export**: Download test cases as formatted Excel spreadsheets
- 🎨 **Modern UI**: Beautiful, responsive interface with smooth animations
- 📝 **Simple English**: Test cases written in clear, non-technical language
- ⚡ **Fast**: Generate 10-15 test cases in under 30 seconds

## 🛠️ Technology Stack

**Backend:**
- Node.js & Express.js
- OpenAI API (GPT-4 Mini)
- Playwright (Web scraping)
- Multer (File uploads)
- pdf-parse & mammoth (Document processing)
- xlsx (Excel generation)

**Frontend:**
- HTML5, CSS3, JavaScript
- Modern gradient design
- Responsive layout

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)
- OpenAI API key ([Get one here](https://platform.openai.com/account/api-keys))

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ai-testcase-generator.git
cd ai-testcase-generator
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Playwright Browsers

```bash
npx playwright install chromium
```

**Windows Users:** If blocked by group policy, run as Administrator

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
```

Replace `your_openai_api_key_here` with your actual OpenAI API key.

### 5. Start the Server

```bash
npm start
```

Or:

```bash
node src/server.js
```

### 6. Open in Browser

Navigate to: **http://localhost:5000**

## 💡 How to Use

### Method 1: Website URL Only
1. Enter a website URL (e.g., https://example.com)
2. Click "Generate Test Cases"
3. Download as Excel

### Method 2: Specification Document Only
1. Click the upload area
2. Select a PDF, Word, or TXT file
3. Click "Generate Test Cases"
4. Download results

### Method 3: URL + Specification
1. Enter both URL and upload/type specification
2. Get comprehensive test cases combining both sources

## 📁 Project Structure

```
ai-testcase-generator/
├── src/
│   ├── server.js              # Main Express server
│   └── services/
│       ├── aiService.js       # OpenAI integration
│       └── playwrightService.js # Web scraping
├── uploads/                   # Temporary file uploads
├── .env                       # Environment variables (not in git)
├── .env.example              # Example env file
├── .gitignore                # Git ignore rules
├── package.json              # Dependencies
├── README.md                 # This file
└── PROJECT_DOCUMENTATION.md  # Detailed documentation
```

## 🔌 API Endpoints

### Generate Test Cases
```
POST /generate-testcases
```

**Request Body:**
```json
{
  "url": "https://example.com",
  "specification": "Test the login functionality"
}
```

**Response:**
```json
{
  "message": "Test cases generated",
  "testCases": "JSON array of test cases"
}
```

### Upload Specification
```
POST /upload-spec
```

**Form Data:** `specFile` (PDF, Word, or TXT)

### Download Excel
```
POST /download-excel
```

**Request Body:**
```json
{
  "testCases": "JSON string",
  "url": "website URL"
}
```

**Response:** Excel file download

## 🐛 Troubleshooting

### "node is not recognized"
Add Node.js to your system PATH or run:
```powershell
$env:Path += ";C:\Program Files\nodejs\"
```

### "Port 5000 already in use"
Change the PORT in `.env` or kill the existing process:
```powershell
Get-Process -Name node | Stop-Process -Force
```

### "401 Incorrect API key"
- Verify your OpenAI API key in `.env`
- Ensure the key starts with `sk-`
- Restart the server after updating `.env`

### Playwright installation blocked
Run PowerShell as Administrator and try again.

## 📚 Documentation

For detailed documentation, see [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- OpenAI for the GPT API
- Playwright team for browser automation
- All open-source contributors

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Made with ❤️ using AI and Node.js**
