"use client";
import { useEffect, useState } from "react";

type Article = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  source_id: string;
  category?: string;
};

const CATEGORIES = ["ads", "seo", "content", "social", "email", "analytics"];

export default function NewsFeed() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  useEffect(() => {
    async function fetchNews() {
      setLoading(true);
      let url = "/api/news";
      // For filters, you can extend the backend route to accept query params if needed
      try {
        const res = await fetch(url);
        const data = await res.json();
        setArticles(data.results || []);
      } catch (err) {
        console.error('Error fetching news:', err);
        setArticles([]);
      }
      setLoading(false);
    }
    fetchNews();
  }, [keyword, category, dateFrom, dateTo]);

  if (loading) return <p className="text-white">Loading news...</p>;

  return (
    <div className="glass p-4 rounded-xl mt-6 w-full max-w-4xl mx-auto">
      <h2 className="text-xl font-bold text-pink-500 mb-4">📰 Digital Marketing News</h2>
      {/* Filter Panel */}
      <div className="flex flex-wrap gap-4 mb-4 items-center bg-black/10 p-3 rounded-lg">
        <input
          type="text"
          placeholder="Keyword..."
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          className="px-3 py-2 rounded bg-black/20 text-white placeholder-gray-400"
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="px-3 py-2 rounded bg-black/20 text-white"
        >
          <option value="">All Types</option>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat.toUpperCase()}</option>
          ))}
        </select>
        <input
          type="date"
          value={dateFrom}
          onChange={e => setDateFrom(e.target.value)}
          className="px-3 py-2 rounded bg-black/20 text-white"
        />
        <span className="text-gray-400">to</span>
        <input
          type="date"
          value={dateTo}
          onChange={e => setDateTo(e.target.value)}
          className="px-3 py-2 rounded bg-black/20 text-white"
        />
      </div>
      {/* News List */}
      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {articles.map((article, index) => (
          <a
            href={article.link}
            target="_blank"
            key={index}
            rel="noopener noreferrer"
            className="block bg-black/20 hover:bg-pink-900/20 transition-colors p-3 rounded-md"
          >
            <h3 className="text-lg font-semibold text-white">{article.title}</h3>
            <p className="text-sm text-gray-300">{article.description?.slice(0, 100)}...</p>
            <p className="text-xs text-gray-400 mt-1">
              {article.source_id} • {new Date(article.pubDate).toLocaleDateString()}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
