import { Bot, webhookCallback } from "grammy";

// Fetch token from environment variables
const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) throw new Error("TELEGRAM_BOT_TOKEN is missing");

const bot = new Bot(token);

// Define your bot behavior
bot.command("start", (ctx) => ctx.reply("Welcome! Bot is running on Vercel."));
bot.on("message", (ctx) => ctx.reply(`You said: ${ctx.message.text}`));

// Export the Vercel serverless function handler
export default webhookCallback(bot, "https");
