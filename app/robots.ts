import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// AI crawlers we want to read and cite the site. Listing them by name makes
// the policy explicit and easy to change per bot later (for example, to block
// training crawlers while keeping AI search crawlers).
const aiCrawlers = [
  "GPTBot", // OpenAI training
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // ChatGPT browsing on a user's request
  "ClaudeBot", // Anthropic training
  "Claude-SearchBot", // Claude search
  "Claude-User", // Claude browsing on a user's request
  "PerplexityBot", // Perplexity search
  "Perplexity-User", // Perplexity browsing on a user's request
  "Google-Extended", // Gemini and Vertex AI
  "Applebot-Extended", // Apple Intelligence
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: aiCrawlers, allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
