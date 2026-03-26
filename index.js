require("dotenv").config();
const TelegramBot = require("node-telegram-bot-api");
const Parser = require("rss-parser");
const cron = require("node-cron");
const { OpenAI } = require("openai");

const token = process.env.TELEGRAM_TOKEN;
const chatId = process.env.CHAT_ID;
// Used OPENAI_API_KEY as the default environment variable for the OpenAI SDK
const openAiKey = process.env.OPENAI_API_KEY;

// Initialize Telegram Bot and RSS Parser
const bot = new TelegramBot(token, { polling: true });
const parser = new Parser();

// Connect to OpenRouter API using the OpenAI Library
const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: openAiKey,
});

console.log(
  "AI-Powered Crypto Bot Started! Monitoring news using OpenRouter Model..."
);

let lastNewsLink = null;

// Function to analyze news sentiment using AI
async function analyzeNewsTrend(title, summary) {
  try {
    const prompt = `Act as an expert Crypto Market Analyst. Read this news headline and summary:
        Headline: "${title}"
        Summary: "${summary}"
        
        Analyze how this news will impact the Bitcoin/Crypto market. 
        Classify it strictly as: 🟢 BULLISH (Up), 🔴 BEARISH (Down), or ⚪ NEUTRAL.
        Give a very short 1-sentence reason.
        
        Format exact:
        Status: [BULLISH/BEARISH/NEUTRAL]
        Reason: [Your reason]`;

    const completion = await openai.chat.completions.create({
      model: "z-ai/glm-4.5-air:free", // Your free model from OpenRouter
      messages: [{ role: "user", content: prompt }],
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error("AI Analysis Error:", error.message);
    return "Status: ⚪ UNKNOWN\nReason: AI analysis failed at the moment.";
  }
}

// Function to fetch the latest news from the RSS feed
async function fetchRSSNews() {
  try {
    const feed = await parser.parseURL("https://cointelegraph.com/rss");
    const latestNews = feed.items[0];

    // Check if there is a new article that hasn't been sent yet
    if (latestNews && latestNews.link !== lastNewsLink) {
      lastNewsLink = latestNews.link;

      console.log("New article detected, analyzing with AI...");
      const aiAnalysis = await analyzeNewsTrend(
        latestNews.title,
        latestNews.contentSnippet || "No summary"
      );

      const message = `
🚨 **LATEST CRYPTO NEWS & AI ANALYSIS** 🚨

📰 **Headline:** ${latestNews.title}

🤖 **AI Market Prediction:**
${aiAnalysis}

🔗 **Link:** ${latestNews.link}

#Crypto #Bitcoin #TradingBot
            `;

      // Send the formatted message to the Telegram chat
      bot.sendMessage(chatId, message, { parse_mode: "Markdown" });
      console.log("News sent to Telegram successfully with AI Analysis!");
    }
  } catch (error) {
    console.error("RSS feed error:", error.message);
  }
}

// Schedule the cron job to run every 5 minutes
cron.schedule("*/5 * * * *", () => {
  fetchRSSNews();
});

// Handle the /start command from Telegram
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "Welcome! I will now fetch the latest Crypto News, analyze it using OpenRouter AI, and send you the insights. 🚀"
  );
});
