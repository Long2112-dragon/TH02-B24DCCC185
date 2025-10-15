import { useEffect, useState } from "react";
import axios from "axios";
import "./Bai3.css";

interface Article {
  id: number;
  title: string;
  summary: string;
  image_url: string;
  url: string;
  published_at: string;
}

function Bai3() {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    axios
      .get("https://api.spaceflightnewsapi.net/v4/articles?limit=10")
      .then((res) => setArticles(res.data.results))
      .catch(() => alert("Không tải được dữ liệu tin tức!"));
  }, []);

  return (
    <div className="bai3-container">
      <h2>🛰️ Bài 3: Xem tin tức</h2>
      <div className="news-list">
        {articles.map((a) => (
          <div key={a.id} className="news-card">
            <img src={a.image_url} alt={a.title} />
            <h3>{a.title}</h3>
            <p>{a.summary.slice(0, 100)}...</p>
            <a href={a.url} target="_blank" rel="noreferrer">Đọc tin gốc</a>
            <p className="date">Ngày đăng: {a.published_at.slice(0, 10)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bai3;
