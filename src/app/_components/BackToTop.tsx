"use client";

import { useEffect, useState } from "react";

/**
 * 「上に戻る」ボタン。ヒーローを越えてスクロールしたら右下にフェードイン。
 * メンフィス調（黒太ボーダー＋オフセットシャドウ＋わずかな傾き、ホバーでシャドウ縮小）。
 * スクロールはスムーズに先頭へ。
 */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      aria-label="ページの先頭へ戻る"
      className={`back-to-top${visible ? " is-visible" : ""}`}
      onClick={handleClick}
    >
      <span className="back-to-top-arrow" aria-hidden="true">↑</span>
      <span className="back-to-top-label">TOP</span>
    </button>
  );
}
