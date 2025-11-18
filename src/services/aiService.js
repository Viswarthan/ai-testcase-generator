
import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateTestCases(url, title, html, specification = "") {
  let prompt;
  
  // If URL is provided, include page analysis
  if (url && url !== 'No URL provided') {
    prompt = `
You are a QA tester writing test cases for non-technical people.
Generate clear, simple test cases in PLAIN ENGLISH based on the information below.

### Website
URL: ${url}
Title: ${title}

### Specification
${specification || "No additional specification provided."}

### Page HTML (truncated)
${html.substring(0, 4000)}

IMPORTANT INSTRUCTIONS:
- Write test cases in SIMPLE, EVERYDAY ENGLISH
- Use short, clear sentences that anyone can understand
- Avoid technical jargon and complex terms
- Write steps as if explaining to someone who has never used a computer
- Be specific and clear about what to do

Please return a structured JSON array in this exact format:
[
  { 
    "id": 1, 
    "title": "Check if the login page loads correctly", 
    "steps": [
      "Open your web browser",
      "Type the website address in the address bar",
      "Press Enter to visit the page"
    ], 
    "expectedResult": "The login page should appear with a username field and password field" 
  }
]

Generate at least 10 comprehensive test cases covering different aspects of the page.
`;
  } else {
    // If only specification is provided
    prompt = `
You are a QA tester writing test cases for non-technical people.
Generate clear, simple test cases in PLAIN ENGLISH based on the specification below.

### Specification
${specification}

IMPORTANT INSTRUCTIONS:
- Write test cases in SIMPLE, EVERYDAY ENGLISH
- Use short, clear sentences that anyone can understand
- Avoid technical jargon and complex terms
- Write steps as if explaining to someone who has never used a computer
- Be specific and clear about what to do
- Cover all the requirements mentioned in the specification

Please return a structured JSON array in this exact format:
[
  { 
    "id": 1, 
    "title": "Check if the user can log in successfully", 
    "steps": [
      "Open the application",
      "Enter your username",
      "Enter your password",
      "Click the Login button"
    ], 
    "expectedResult": "User should be logged in and see the home page" 
  }
]

Generate comprehensive test cases covering all aspects mentioned in the specification.
`;
  }

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.4,
    messages: [{ role: "user", content: prompt }],
  });

  return completion.choices[0].message.content;
}
