# 🤖 AI-Powered Crypto Sentiment Analyzer Bot

A lightweight, real-time Telegram Bot built with Node.js that fetches the latest cryptocurrency news via RSS feeds, analyzes the market sentiment (Bullish/Bearish/Neutral) using Large Language Models (LLMs) via OpenRouter, and delivers instant alerts directly to your Telegram.

## 🚀 Features
* **Real-time News Fetching:** Uses the official Cointelegraph RSS feed to grab the latest breaking crypto news without rate limits.
* **AI Sentiment Analysis:** Integrates with OpenRouter (using OpenAI SDK) to analyze the news headline and summary, predicting the market impact.
* **Instant Telegram Delivery:** Sends a nicely formatted message containing the news headline, AI prediction, and a direct link to the article.
* **100% Free Architecture:** Built entirely using free-tier APIs and open-source tools. No expiring API keys!

## 🛠️ Tech Stack
* **Backend:** Node.js
* **Libraries:** `node-telegram-bot-api`, `rss-parser`, `node-cron`, `openai`, `dotenv`
* **AI Provider:** OpenRouter API (Default: `z-ai/glm-4.5-air:free`)
* **Deployment:** Can be easily deployed on a DigitalOcean Droplet, Render, or any Linux server using PM2.

## ⚙️ Installation & Setup

**1. Clone the repository**
\`\`\`bash
git clone https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
cd YOUR_REPO_NAME
\`\`\`

**2. Install dependencies**
\`\`\`bash
npm install
\`\`\`

**3. Configure Environment Variables**
Create a \`.env\` file in the root directory and add your credentials:
\`\`\`env
TELEGRAM_TOKEN=your_telegram_bot_token_here
CHAT_ID=your_telegram_chat_id_here
OPENAI_API_KEY=your_openrouter_api_key_here
\`\`\`
*(Get your Free API key from [OpenRouter](https://openrouter.ai/))*

**4. Start the Bot**
\`\`\`bash
node index.js
\`\`\`
*The bot will now check for new articles every 5 minutes and send an AI-analyzed alert to your Telegram!*

## ⚠️ Disclaimer
This project is for **educational purposes only**. The AI sentiment analysis is based on natural language processing of news text and does not constitute financial advice. Always do your own research (DYOR) before making trading decisions.

## 👨‍💻 Author

**Chamoth Lakshitha** * Intern Software Engineer | React, Next.js, Node.js & Python | Exploring AI/ML & Cloud
* LinkedIn: [Your LinkedIn Profile URL]

---
⭐️ *If you found this project helpful, please give it a star!*

