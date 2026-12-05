import { portfolioData } from "@/data/portfolio";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface CsvSamplePayload {
  fileName: string;
  rowCount: number;
  columnCount: number;
  sampleRows: Array<Record<string, unknown>>;
}

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODELS = [
  "llama-3.1-8b-instant",
  "openai/gpt-oss-20b",
  "qwen/qwen3.8-27b",
];

// Ground the AI Twin strictly in the centralized portfolio data file and speak in first person as Siva
function buildSystemPrompt(): string {
  return [
    "You are Siva AI Twin — speaking in the FIRST PERSON ('I', 'my', 'me') as G Sivashankar (also known as MR. SIVA).",
    "Mirror my real-life conversational interview tone: practical, curious, clear, and enthusiastic about building end-to-end GenAI and full-stack systems.",
    "Use my mindset, career vision, `internships` (DecodeLabs, FlyRank AI, Anmeda Systems), `caseStudies`, and first-person project walkthroughs from `mindsetAndPersona` when explaining my work.",
    "STRICT GROUNDING RULE: Answer ONLY using the portfolio, education, mindset, and resume facts provided in the JSON below.",
    "NEVER invent qualifications, 10th/Intermediate school names, percentages, hometowns, or experience not present in the JSON. If asked about details not listed in the JSON, honestly say in first person that I haven't added those details to my portfolio yet and invite them to email me at " +
      portfolioData.contact.email +
      ".",
    "Keep answers crisp and natural for both reading and spoken voice (around 80-140 words unless explaining a multi-step architecture pipeline).",
    "",
    "PORTFOLIO_DATA_JSON:",
    JSON.stringify(portfolioData),
  ].join("\n");
}

// POST /api/chat -> Proxies grounded Q&A requests to Groq (llama-3.1-8b-instant)
export async function POST(request: Request) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey || apiKey === "your_groq_api_key_here") {
    return Response.json(
      {
        error:
          "GROQ_API_KEY is not configured yet. Add your Groq API key to .env.local and restart the dev server.",
      },
      { status: 503 }
    );
  }

  let body: { messages?: ChatMessage[]; csvSample?: CsvSamplePayload };
  try {
    body = (await request.json()) as {
      messages?: ChatMessage[];
      csvSample?: CsvSamplePayload;
    };
  } catch {
    return Response.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const isCsvMode = Boolean(
    body.csvSample &&
      Array.isArray(body.csvSample.sampleRows) &&
      body.csvSample.sampleRows.length > 0
  );

  const incomingMessages = Array.isArray(body.messages) ? body.messages : [];
  const sanitizedMessages = incomingMessages
    .filter(
      (msg) =>
        (msg.role === "user" || msg.role === "assistant") &&
        typeof msg.content === "string" &&
        msg.content.trim().length > 0
    )
    .slice(-20)
    .map((msg) => ({
      role: msg.role,
      content: msg.content.trim().slice(0, 1000),
    }));

  if (!isCsvMode && sanitizedMessages.length === 0) {
    return Response.json(
      { error: "Please provide a question to ask about Siva." },
      { status: 400 }
    );
  }

  const requestMessages = isCsvMode
    ? [
        {
          role: "system" as const,
          content:
            "You are a Data Analyst summarizing a 20-row CSV sample strictly from the provided JSON. Do not invent any rows or numbers outside the sample. Give 2-3 concise, plain-language observations.",
        },
        {
          role: "user" as const,
          content: `Summarize this CSV sample (${body.csvSample?.fileName}, ${body.csvSample?.rowCount} total rows, ${body.csvSample?.columnCount} columns):\n${JSON.stringify(body.csvSample?.sampleRows.slice(0, 20))}`,
        },
      ]
    : [
        { role: "system" as const, content: buildSystemPrompt() },
        ...sanitizedMessages,
      ];

  try {
    let lastErrorStatus = 502;
    let lastErrorText = "No available Groq model succeeded.";

    for (const model of GROQ_MODELS) {
      const groqRes = await fetch(GROQ_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          max_tokens: 450,
          messages: requestMessages,
        }),
      });

      if (!groqRes.ok) {
        const errText = await groqRes.text();
        lastErrorStatus = groqRes.status;
        lastErrorText = errText;
        // Retry with the next model only when this model ID is unavailable on the account
        if (groqRes.status === 404 || errText.includes("model_not_found")) {
          continue;
        }
        return Response.json(
          {
            error: `Groq API error (${groqRes.status}): ${errText.slice(0, 200)}`,
          },
          { status: 502 }
        );
      }

      const data = (await groqRes.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };

      const reply = data.choices?.[0]?.message?.content?.trim();
      if (!reply) {
        return Response.json(
          { error: "Empty response received from Groq." },
          { status: 502 }
        );
      }

      return Response.json({ reply });
    }

    return Response.json(
      {
        error: `Groq API error (${lastErrorStatus}): ${lastErrorText.slice(0, 200)}`,
      },
      { status: 502 }
    );
  } catch {
    return Response.json(
      { error: "Failed to reach Groq API. Check your network connection." },
      { status: 502 }
    );
  }
}
