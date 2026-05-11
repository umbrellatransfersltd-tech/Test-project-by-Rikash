/**
 * posts-data.js
 * ─────────────
 * Add new blog posts here and they will automatically appear
 * on the main blog listing page (blog.html).
 *
 * Fields:
 *   slug        – filename in /blog/ folder (without .html)
 *   title       – post title
 *   date        – ISO date string  "YYYY-MM-DD"
 *   excerpt     – short description (shown on cards)
 *   coverImage  – URL to hero/card image
 *   category    – label shown on category badge
 *   author      – author display name
 *   readTime    – e.g. "6 min read"
 */

const POSTS = [
  {
    slug: "how-to-choose-the-right-airport-transfer-service",
    title: "How to Choose the Right Airport Transfer Service: A Complete Guide",
    date: "2025-05-02",
    excerpt:
      "With dozens of transfer options available at most major airports — from public buses to private chauffeurs — knowing how to choose the right one for your needs can save you time, money, and a lot of stress.",
    coverImage:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&auto=format&fit=crop",
    category: "Guides",
    author: "Umbrella Transfers Team",
    readTime: "8 min read",
  },
  {
    slug: "top-5-airports-in-europe-for-seamless-transfers",
    title: "Top 5 Airports in Europe for Seamless Transfers",
    date: "2025-04-15",
    excerpt:
      "Not all airports are created equal. We've ranked the top five European airports that make onward connections and ground transfers the smoothest experience possible — and shared our insider tips for each.",
    coverImage:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&auto=format&fit=crop",
    category: "Travel Tips",
    author: "Umbrella Transfers Team",
    readTime: "6 min read",
  },
];
