# Multi-Agent Text Analyzer

A powerful full-stack web application powered by **Google Gemini AI** and **Node.js Express** that orchestrates multiple specialized AI agents in parallel to perform in-depth text analysis, sentiment classification, grammar & syntax proofreading, and executive report synthesis.

---

##  Key Features

- ** Multi-Agent Parallel Processing**: Runs 3 specialized AI agents concurrently (`Summary Agent`, `Sentiment Agent`, `Grammar Agent`), followed by a `Lead Synthesizer Agent` to integrate all findings.
- ** Text Summarization & Key Insights**: Extracts concise executive summaries and key takeaway bullet points.
- ** Sentiment & Tone Analysis**: Classifies emotional tone (`Positive`, `Negative`, `Neutral`) with detailed contextual explanations.
- ** Advanced Grammar & Proofreading**: Detects subject-verb agreement, verb tense, preposition errors, and structural mistakes with before/after fixes and explanations.
- ** Executive Final Synthesis**: Generates a unified report combining insights from all sub-agents into actionable summary points.
- ** Modern Responsive UI**: Built with React and Vite featuring dynamic progress state, card layout displays, and full dark-theme aesthetics.

---


### 👥 The AI Agents

```mermaid
flowchart TD
    USER(["👤 Client / Postman / Frontend"])
    SERVER["🚀 Express Server<br/>server.js"]
    ROUTER["🔀 Router: POST /api/analyze<br/>routes/analyze.js"]
    VAL{"Is text valid?"}
    ERR400["❌ 400 Bad Request"]

    subgraph PARALLEL["⚡ Parallel Agent Execution - Promise.all"]
        SA["📝 Summary Agent<br/>agents/summaryAgent.js<br/>Generates: summary and keyPoints"]
        SE["🎭 Sentiment Agent<br/>agents/sentimentAgent.js<br/>Generates: sentiment and explanation"]
        GA["🔍 Grammar Agent<br/>agents/grammarAgent.js<br/>Generates: mistakes and corrections"]
    end

    CLIENT_UTIL["🤖 Gemini Client Utility<br/>utils/geminiClient.js<br/>Reads GEMINI_API_KEY from .env<br/>Model Fallback and Retry Logic"]
    GEMINI_API[("☁️ Google Gemini API<br/>gemini-3.6-flash")]
    FA["🧠 Final Synthesis Agent<br/>agents/finalAgent.js<br/>Combines all 3 outputs into executive report"]
    RESP(["📥 JSON Response - 200 OK"])

    USER -->|1. Request JSON payload| SERVER
    SERVER -->|2. Dispatch route| ROUTER
    ROUTER --> VAL
    VAL -->|No| ERR400 --> USER
    VAL -->|Yes| PARALLEL

    SA -->|queryLLM| CLIENT_UTIL
    SE -->|queryLLM| CLIENT_UTIL
    GA -->|queryLLM| CLIENT_UTIL
    CLIENT_UTIL <-->|HTTP POST JSON| GEMINI_API

    PARALLEL -->|3. Agent results ready| FA
    FA -->|4. Final queryLLM| CLIENT_UTIL
    FA -->|5. Unified Analysis| ROUTER
    ROUTER -->|6. Return combined JSON| RESP
    RESP --> USER
```

1. **Summary Agent** (`agents/summaryAgent.js`): Produces a concise summary and extracts major key points.
2. **Sentiment Agent** (`agents/sentimentAgent.js`): Evaluates tone and classifies sentiment into `Positive`, `Negative`, or `Neutral`.
3. **Grammar Agent** (`agents/grammarAgent.js`): Proofreads text for grammatical mistakes, spelling, agreement, prepositions, and syntax rules.
4. **Final Synthesizer Agent** (`agents/finalAgent.js`): Combines the outputs of the 3 prior agents into an executive synthesis and single core takeaway.

---

##  Tech Stack

- **Frontend**: React 19, Vite, Lucide / Feather Icons, Vanilla CSS
- **Backend**: Node.js, Express, ES Modules (`import`/`export`), CORS
- **AI SDK**: `@google/genai` (Google Gemini 2.0 Flash / Gemini 2.0 Flash Lite)

---

##  Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Google Gemini API Key**: Free tier available at [Google AI Studio](https://aistudio.google.com/app/apikey).

---

### Environment Setup

1. Navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```

2. Create a `.env` file inside the `Backend` directory (if not present) with the following variables:
   ```env
   PORT=3000
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-2.0-flash-lite
   ```

---

### Installation & Running

#### 1. Backend Setup

```bash
# Navigate to backend folder
cd Backend

# Install backend dependencies
npm install

# Start the Express server
npm start
```
The server will start on **`http://localhost:3000`**.

#### 2. Frontend Setup

Open a new terminal window/tab:

```bash
# Navigate to frontend folder
cd Frontend

# Install frontend dependencies
npm install

# Start the Vite development server
npm run dev
```
The frontend will start on **`http://localhost:5173`**.

---

## 📡 API Endpoints

### 1. `POST /api/analyze`
Submits text for multi-agent processing.

**Request Body:**
```json
{
  "text": "Forests is home to many species. A doctor treat patients with care."
}
```

**Response (200 OK):**
```json
{
  "summary": {
    "summary": "...",
    "keyPoints": [...]
  },
  "sentiment": {
    "sentiment": "Neutral",
    "explanation": "..."
  },
  "grammar": {
    "hasMistakes": true,
    "mistakes": [
      {
        "original": "Forests is",
        "correction": "Forests are",
        "explanation": "Subject-verb agreement: plural noun require plural verb."
      }
    ]
  },
  "finalAnalysis": {
    "finalAnalysis": "...",
    "keyTakeaway": "..."
  }
}
```

### 2. `GET /api/health`
Health check endpoint verifying server operational status.

**Response:**
```json
{
  "status": "ok"
}
```

---

##  Troubleshooting

- **`Could not connect to backend server`**: Ensure the backend server is running on port 3000 (`cd Backend && npm start`).
- **`Gemini API Quota Exceeded (HTTP 429)`**: The free tier quota for your Gemini API key has been exhausted. Create a new key at [Google AI Studio](https://aistudio.google.com/app/apikey) and update `GEMINI_API_KEY` in `Backend/.env`.
- **`Vite Proxy Error`**: Verify `Frontend/vite.config.js` has the server proxy configured to target `http://localhost:3000`.

---

## 📜 License

Distributed under the MIT License.
