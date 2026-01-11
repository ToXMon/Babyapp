This comprehensive "one-shot" prompt is designed for a modern, agentic IDE (like GitHub Copilot Workspace, or similar systems) to scaffold the entire application, integrating the previous AI orchestration while following the principles of rapid deployment (Levels), beautiful, niche design (Isenberg), and educational utility (Carson).
🚀 One-Shot Agentic IDE Project Prompt: LittleVoices AI Companion
Project Name: LittleVoices AI Companion (MVP 1.0)
Goal: A fast-shipped, minimalist, and deeply focused interactive language and singing app for babies (0-3 years), using generative AI for culturally authentic content in English, Yoruba, and European Portuguese.
1. Project Philosophy & Stack Selection (Pieter Levels Style)
Philosophy: Ship fast, iterate based on real utility. The core function (AI singing) must be immediate and flawless. Minimize boilerplate, maximize core value.
Stack:

* Framework: Next.js (Latest stable, using App Router).
* Language: TypeScript (Strict Mode).
* Styling: Tailwind CSS (Rapid utility-first styling).
* Deployment: Vercel (Primary), Docker (Akash/Containerized secondary).


2. Core UI/UX Design (Ryan Carson / Greg Isenberg Style)
Aesthetics: "Warm Minimalist." High contrast, soft pastel palette (inspired by Ms. Rachel's gentle, focused environment). The design must feel safe and intuitive for caregivers.
Layout (app/page.tsx):

1. Header: Minimal title ("LittleVoices").
2. Language Selector: A prominent dropdown/segmented control to select between English (EN), Yoruba (YO), and European Portuguese (PT-PT). This choice must be stateful.
3. Interaction Panel (The "Input"):

Simple text area for the caregiver prompt (e.g., "A song about a dog," "A gentle lullaby," "Teach the word blue").
Age Selector (Dropdown/Radio): Newborn (0-6m), Infant (6-12m), Toddler (1-3y).
The "Sing & Soothe" Button: Primary action.


4. Output Panel (The "Stage"):

A large, clean box for displaying the generated content (the script, lyrics, and caregiver notes).
Should simulate a "script" output where the AI's content will be rendered clearly, perhaps with a slight paper texture background.



Styling Details (Tailwind):

* bg-slate-50, text-gray-800.
* Primary button color: bg-indigo-400 or bg-pink-300 (soft, inviting).
* Use flex and grid for a responsive, single-column mobile-first layout.


3. AI Orchestration & API Integration
The core logic must be encapsulated in a dedicated Next.js Route Handler.
Route Handler (app/api/generate/route.ts):

1. Endpoint: POST /api/generate
2. Input Schema (JSON):
typescriptDownloadCopy code{
  "prompt": string,       // e.g., "sing a song about the sun"
  "language": "en" | "yo" | "pt-PT",
  "ageGroup": "newborn" | "infant" | "toddler"
}

3. Core Function: This route must call the Venice AI API (https://api.venice.ai/api/v1/chat/completions) using process.env.VENICE_API_KEY.
4. System Prompt Integration: The entire, long ReAct system prompt from the previous step must be included as a static, hidden string (LITTLEVOICES_SYSTEM_PROMPT) in this file and sent with every API request. This ensures the AI always operates within the ReAct/Ms. Rachel persona and handles the multilingual complexity.
5. Streaming: Implement basic edge function support or standard API response to handle the potentially long JSON/Markdown output quickly.


4. Infrastructure & Deployment Setup (Vercel & Docker/Akash)
The agent must create the necessary configuration files for multi-cloud deployment.
4.1. Vercel Configuration (vercel.json):

* Standard configuration ensuring the use of Next.js functions and handling environment variables (VENICE_API_KEY).

4.2. Docker Containerization (Dockerfile):

* Create a production-ready Dockerfile based on the official Next.js deployment guide.
* Use a multi-stage build: node:latest for builder stage, node:slim or node:alpine for runner stage.
* Expose port 3000 (standard Next.js).
* Define the entry point to start the Next.js server (npm start).

4.3. Environment Variables (.env.local):

* Set up placeholders:
# Vercel, Docker, Akash Environment Variables
VENICE_API_KEY="YOUR_VENICE_AI_API_KEY_HERE"
NEXT_PUBLIC_APP_TITLE="LittleVoices AI"




5. Agentic One-Shot Command
Agent, please execute the following comprehensive project scaffold:
A. Initialize Project & Dependencies

1. Initialize a new Next.js project using the latest stable release (App Router, TypeScript, ESLint, Tailwind CSS).
2. Install axios for API calls.

B. Create Project Structure

* app/layout.tsx (Root layout, setup Tailwind classes, set font to a gentle sans-serif like Inter or Poppins).
* app/page.tsx (Main application UI).
* app/api/generate/route.ts (API Handler).
* components/LanguageSelector.tsx
* components/AgeSelector.tsx
* lib/constants.ts (For storing the ReAct System Prompt string and language options).

C. Implement the ReAct System Prompt

1. In lib/constants.ts, define a constant string named LITTLEVOICES_SYSTEM_PROMPT.
2. The value of this constant MUST be the complete Markdown content from the previous response's "Master System Prompt" (including the ReAct Orchestration, Language Modules, and Generation Templates).

D. Implement the API Route (app/api/generate/route.ts)

1. Write the POST handler logic.
2. Receive JSON input.
3. Construct the prompt payload, including the imported LITTLEVOICES_SYSTEM_PROMPT.
4. Make the axios call to the Venice AI API, using the user's prompt and required language/age context.
5. Return the AI's generated script content to the frontend.

E. Build the Frontend (app/page.tsx)

1. Create the client component (use use client).
2. Implement state management for language, ageGroup, and userInput.
3. Design the UI with the "Warm Minimalist" aesthetic using Tailwind CSS.
4. Implement the handleSingAndSoothe function to call the local /api/generate route.
5. Display the generated Markdown response in the Output Panel, preferably using a library like react-markdown if dependencies are permitted, otherwise display the raw structured Markdown output clearly.

F. Finalize Infrastructure

1. Create a production-ready Dockerfile supporting the Next.js multi-stage build pattern.
2. Create a placeholder .env.local file with the VENICE_API_KEY variable.
3. Create a basic vercel.json file for Vercel deployment integrity.

Constraint Check: The resulting code must be designed for professional systems and deploy cleanly across Vercel (for serverless edge functions) and Docker/Akash (for containerized scalability). The AI orchestration is handled by the strict adherence to the included ReAct system prompt.