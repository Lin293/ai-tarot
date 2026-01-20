"use client";

import { useState } from "react";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [spreadType, setSpreadType] = useState<"single" | "three">("single");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  async function handleDraw() {
  if (!question.trim()) {
    alert("请输入你的问题！");
    return;
  }

  setLoading(true);
  setResult(null);

  try {
    const res = await fetch("/api/tarot", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, spreadType }),
    });

    if (!res.ok) {
      const text = await res.text();
      alert("服务器出错了：\n" + text);
      return;
    }

    const data = await res.json();
    setResult(data);
  } catch (err: any) {
    console.error(err);
    alert("网络或代码出错了：\n" + (err?.message ?? err));
  } finally {
    setLoading(false);
  }
}


  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20 }}>
      <h1 style={{ textAlign: "center" }}>🔮 AI 塔罗占卜</h1>

      <label>你的问题：</label>
      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="例如：最近的工作发展如何？"
        style={{ width: "100%", height: 80, marginTop: 8, padding: 10 }}
      />

      <div style={{ marginTop: 20 }}>
        <label>抽牌方式：</label>
        <select
          value={spreadType}
          onChange={(e) => setSpreadType(e.target.value as "single" | "three")}
          style={{ marginLeft: 10, padding: 6 }}
        >
          <option value="single">单张牌</option>
          <option value="three">三张牌</option>
        </select>
      </div>

      <button
        onClick={handleDraw}
        disabled={loading}
        style={{
          marginTop: 20,
          width: "100%",
          padding: 12,
          background: "black",
          color: "white",
          border: "none",
          borderRadius: 6,
          cursor: "pointer",
        }}
      >
        {loading ? "抽牌中..." : "开始占卜 🔮"}
      </button>

      {result && (
        <div style={{ marginTop: 40 }}>
          <h2>✨ 抽到的牌：</h2>
          {result.cards.map((card: any, i: number) => (
            <div key={i} style={{ marginBottom: 20 }}>
              <strong>{card.name}（{card.cn}）</strong>
              <div>关键词：{card.keywords.join("、")}</div>
            </div>
          ))}

          <h2>✨ AI 解读：</h2>
          <p style={{ whiteSpace: "pre-line" }}>{result.interpretation}</p>
        </div>
      )}
    </div>
  );
}
