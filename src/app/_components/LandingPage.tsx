"use client";

import { useState } from "react";
import BackToTop from "./BackToTop";

/**
 * らくプリんと LP — claude.ai/design ハンドオフ第2弾 (2026-05-11) を JSX に 1:1 ポート。
 * 出典: 副業/らくプリント/design-extract/rakuprint-g/project/hero.html
 * CSS は src/app/globals.css にそのまま移植済み。
 *
 * 採用配色: 原色版（メンフィス・80年代・原色＋幾何学）
 * 過去に検証したダスティ/パステル系バリエーションは 2026-05-13 に削除（原色版で確定）。
 *
 * Client component: ⑦プリント一覧のタブ切替に useState を使う。
 */

type GenreKey =
  | "soroban"
  | "math"
  | "money"
  | "english"
  | "japanese"
  | "preschool"
  | "learning";

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState<GenreKey>("soroban");

  return (
    <>
      {/* ============== ① Hero ============== */}
      <section className="hero">
        <div className="pattern-layer dots-pattern" />
        <div className="pattern-layer stripes-pattern" />

        <div className="geo-shape circle-1" />
        <div className="geo-shape circle-2" />
        <div className="geo-shape triangle-1" />
        <div className="geo-shape square-1" />
        <div className="geo-shape zigzag-1" />

        <div className="soroban-beads">
          <div className="bead-column">
            <div className="bead-rod">
              <div className="bead" />
              <div className="bead" />
              <div className="bead" />
            </div>
          </div>
          <div className="bead-column">
            <div className="bead-rod">
              <div className="bead" />
              <div className="bead" />
              <div className="bead" />
            </div>
          </div>
          <div className="bead-column">
            <div className="bead-rod">
              <div className="bead" />
              <div className="bead" />
              <div className="bead" />
            </div>
          </div>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">
            <span className="highlight">できた！</span>
            <span className="hero-title-separator">が、</span>
            <br />
            <span className="hero-title-rest">つぎの一枚を呼びたくなる。</span>
          </h1>

          <p className="hero-subtitle">
            幼児から高校生まで。
            <br />
            家庭学習の、続けやすい伴走者。
          </p>

          <div className="cta-wrapper">
            <a href="#free-prints" className="cta-button cta-secondary">
              無料プリントを見る
              <span className="cta-deco deco-circle-small" />
            </a>
            <a href="#note-packs" className="cta-button cta-primary">
              noteで有料パックを見る
              <span className="cta-deco deco-square-small" />
            </a>
          </div>
        </div>
      </section>

      {/* ============== ② Genre Strip ============== */}
      <section className="genre-strip">
        <div className="genre-container">
          <a href="#soroban" className="genre-card genre-hero">
            <div className="genre-badge">主役</div>
            <div className="genre-icon soroban-icon">
              <div className="soroban-mini">
                <div className="mini-rod" />
                <div className="mini-rod" />
                <div className="mini-rod" />
                <div className="mini-bead bead-red" />
                <div className="mini-bead bead-blue" />
                <div className="mini-bead bead-yellow" />
              </div>
            </div>
            <h3 className="genre-title">そろばん</h3>
            <div className="genre-deco-circle" />
          </a>

          <div className="genre-main-group">
            <a href="#math" className="genre-card genre-main">
              <div className="genre-icon">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="8" y="18" width="24" height="4" fill="currentColor" />
                  <rect x="18" y="8" width="4" height="24" fill="currentColor" />
                </svg>
              </div>
              <h3 className="genre-title">算数</h3>
            </a>

            <a href="#money" className="genre-card genre-main">
              <div className="genre-icon">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="3" fill="none" />
                  <path
                    d="M20 10 L20 30 M14 16 Q20 16 20 20 Q20 24 14 24"
                    stroke="currentColor"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="genre-title">お金</h3>
            </a>

            <a href="#english" className="genre-card genre-main">
              <div className="genre-icon">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <text
                    x="20"
                    y="28"
                    textAnchor="middle"
                    fontSize="24"
                    fontWeight="900"
                    fill="currentColor"
                  >
                    A
                  </text>
                </svg>
              </div>
              <h3 className="genre-title">英語・英検</h3>
            </a>
          </div>

          <div className="genre-secondary-group">
            <a href="#japanese" className="genre-card genre-secondary">
              <h3 className="genre-title">国語</h3>
            </a>
            <a href="#preschool" className="genre-card genre-secondary">
              <h3 className="genre-title">幼児</h3>
            </a>
            <a href="#learning" className="genre-card genre-secondary">
              <h3 className="genre-title">知育</h3>
            </a>
          </div>
        </div>

        <div className="strip-deco triangle-small" />
        <div className="strip-deco circle-small" />
        <div className="strip-deco square-small" />
      </section>

      {/* ============== ③ Learning Path ============== */}
      <section className="learning-path">
        <div className="learning-container">
          <div className="learning-header">
            <h2 className="section-title">
              幼児から高校生まで、
              <br />
              一本でつながる学び。
            </h2>
            <p className="section-subtitle">数を数えるところから、自分のお金を守るところまで。</p>
          </div>

          <div className="steps-container">
            <div className="growth-line" />

            <div className="step-card step-01">
              <div className="step-marker">
                <div className="marker-circle" />
                <div className="marker-label">STEP 01</div>
              </div>
              <div className="step-content">
                <div className="step-age">幼児（3歳〜）</div>
                <div className="step-topics">
                  <div className="topic">数の概念</div>
                  <div className="topic-separator">・</div>
                  <div className="topic">お金ってなんだろう</div>
                </div>
              </div>
              <div className="step-deco deco-triangle-small" />
            </div>

            <div className="step-card step-02">
              <div className="step-marker">
                <div className="marker-circle" />
                <div className="marker-label">STEP 02</div>
              </div>
              <div className="step-content">
                <div className="step-age">小学生</div>
                <div className="step-topics">
                  <div className="topic">そろばん10〜6級</div>
                  <div className="topic-separator">・</div>
                  <div className="topic">買い物の計算</div>
                </div>
              </div>
              <div className="step-deco deco-circle-small-step" />
            </div>

            <div className="step-card step-03">
              <div className="step-marker">
                <div className="marker-circle" />
                <div className="marker-label">STEP 03</div>
              </div>
              <div className="step-content">
                <div className="step-age">中学生</div>
                <div className="step-topics">
                  <div className="topic">お小遣い帳</div>
                  <div className="topic-separator">・</div>
                  <div className="topic">スマホとサブスクのお金</div>
                </div>
              </div>
              <div className="step-deco deco-square-small-step" />
            </div>

            <div className="step-card step-04">
              <div className="step-marker">
                <div className="marker-circle" />
                <div className="marker-label">STEP 04</div>
              </div>
              <div className="step-content">
                <div className="step-age">高校生</div>
                <div className="step-topics">
                  <div className="topic">NISA</div>
                  <div className="topic-separator">・</div>
                  <div className="topic">奨学金</div>
                  <div className="topic-separator">・</div>
                  <div className="topic">金融トラブル対策</div>
                </div>
              </div>
              <div className="step-deco deco-star" />
            </div>
          </div>

          <div className="path-deco-bottom">
            <div className="bottom-circle" />
            <div className="bottom-zigzag" />
          </div>
        </div>
      </section>

      {/* ============== ④ Print List (free-prints) ============== */}
      <section className="print-list" id="free-prints">
        <div className="print-container">
          <div className="print-header">
            <h2 className="section-title-print">無料プリントを探す</h2>
          </div>

          <div className="genre-tabs">
            {(
              [
                { key: "soroban", label: "そろばん", icon: "🧮", isMain: true },
                { key: "math", label: "算数" },
                { key: "money", label: "お金" },
                { key: "english", label: "英語・英検" },
                { key: "japanese", label: "国語" },
                { key: "preschool", label: "幼児" },
                { key: "learning", label: "知育" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                className={`genre-tab${activeTab === tab.key ? " active" : ""}`}
                data-genre={tab.key}
                onClick={() => setActiveTab(tab.key as GenreKey)}
                type="button"
              >
                {"icon" in tab && tab.icon && <span className="tab-icon">{tab.icon}</span>}
                <span className="tab-text">{tab.label}</span>
                {"isMain" in tab && tab.isMain && <span className="tab-badge">主役</span>}
              </button>
            ))}
          </div>

          <div className="print-grid">
            {/* Soroban */}
            <PrintCard genre="soroban" active={activeTab} badge="free" title={<>そろばん 10級<br />たし算・ひき算</>} variant="soroban" />
            <PrintCard genre="soroban" active={activeTab} badge="free" title={<>そろばん 9級<br />2桁のたし算</>} variant="soroban" />
            <PrintCard genre="soroban" active={activeTab} badge="free" title={<>そろばん 8級<br />見取算</>} variant="soroban" />
            <PrintCard genre="soroban" active={activeTab} badge="coming" title={<>そろばん 7級<br />かけ算の基礎</>} variant="soroban" disabled />
            <PrintCard genre="soroban" active={activeTab} badge="coming" title={<>そろばん 6級<br />わり算の基礎</>} variant="soroban" disabled />

            {/* Math */}
            <PrintCard genre="math" active={activeTab} badge="coming" title={<>たし算<br />1年生</>} variant="math" symbol="+" />
            <PrintCard genre="math" active={activeTab} badge="coming" title={<>九九<br />2年生</>} variant="math" symbol="×" />

            {/* Money */}
            <PrintCard genre="money" active={activeTab} badge="coming" title={<>お金の種類<br />幼児〜小学生</>} variant="money" />
            <PrintCard genre="money" active={activeTab} badge="coming" title={<>買い物の計算<br />小学生</>} variant="money" />

            {/* English */}
            <PrintCard genre="english" active={activeTab} badge="coming" title={<>アルファベット<br />練習</>} variant="english" />

            {/* Japanese */}
            <PrintCard genre="japanese" active={activeTab} badge="coming" title={<>ひらがな<br />練習</>} variant="japanese" />

            {/* Preschool */}
            <PrintCard genre="preschool" active={activeTab} badge="coming" title={<>かたち<br />3歳〜</>} variant="preschool" />

            {/* Learning */}
            <PrintCard genre="learning" active={activeTab} badge="coming" title={<>めいろ<br />4歳〜</>} variant="learning" />
          </div>

          <div className="print-deco">
            <div className="print-deco-circle" />
            <div className="print-deco-triangle" />
          </div>
        </div>
      </section>

      {/* ============== ⑤ Money Education ============== */}
      <section className="money-education" id="money">
        <div className="money-container">
          <div className="money-content">
            <div className="money-header">
              <h2 className="section-title-money">
                高校で必修になった「お金の勉強」、
                <br />
                家庭で補えていますか？
              </h2>
              <p className="money-description">
                2022年から金融教育が高校家庭科で必修化。でも家庭で使える教材は驚くほど少ない。らくプリんとは幼児期の硬貨遊びから、高校のNISA・奨学金まで、家庭で一本につなげます。
              </p>
            </div>

            <div className="curriculum-wrapper">
              <div className="curriculum-header">
                <div className="book-spine" />
                <h3 className="curriculum-title">お金のカリキュラム</h3>
              </div>

              <div className="curriculum-list">
                <CurriculumItem n="第1章" title="人生にいくらかかる?" deco="circle" />
                <CurriculumItem n="第2章" title="ムダ買いしない選び方" deco="triangle" />
                <CurriculumItem n="第3章" title="給料と手取りのカラクリ" deco="square" />
                <CurriculumItem n="第4章" title="18歳からの新NISA" deco="circle" />
                <CurriculumItem n="第5章" title="カードと奨学金のリアル" deco="triangle" />
                <CurriculumItem n="第6章" title="SNS投資詐欺の見抜き方" deco="square" />
                <CurriculumItem n="第7章" title="一生で必要なお金" deco="circle" />
              </div>
            </div>

            <div className="money-cta-wrapper">
              <a href="#money" className="money-cta">
                お金のプリントを見る
                <span className="cta-arrow">→</span>
              </a>
            </div>
          </div>

          <div className="money-deco">
            <div className="coin coin-1">
              <span className="coin-value">¥</span>
            </div>
            <div className="coin coin-2">
              <span className="coin-value">¥</span>
            </div>
            <div className="money-triangle" />
            <div className="money-square" />
          </div>
        </div>
      </section>

      {/* ============== ⑥ Random Generation ============== */}
      <section className="random-generation">
        <div className="random-container">
          <div className="random-header">
            <h2 className="section-title-random">
              何度やっても、
              <br />
              同じ問題は出ない。
            </h2>
            <p className="random-subtitle">答えを覚えるドリルから、考える力をつけるドリルへ。</p>
          </div>

          <div className="features-grid">
            <div className="feature-card feature-1">
              <div className="feature-icon">
                <div className="shuffle-icon">
                  <div className="shuffle-arrow" />
                  <div className="shuffle-arrow" />
                  <div className="shuffle-arrow" />
                </div>
              </div>
              <h3 className="feature-title">ランダム生成</h3>
              <p className="feature-description">同じ問題が出ない</p>
              <div className="feature-deco deco-triangle-feature" />
            </div>

            <div className="feature-card feature-2">
              <div className="feature-icon">
                <div className="timer-icon">
                  <div className="timer-circle" />
                  <div className="timer-hand" />
                </div>
              </div>
              <h3 className="feature-title">タイム記入欄</h3>
              <p className="feature-description">成長を記録</p>
              <div className="feature-deco deco-circle-feature" />
            </div>

            <div className="feature-card feature-3">
              <div className="feature-icon">
                <div className="sticker-grid">
                  <div className="sticker-star">★</div>
                  <div className="sticker-star">★</div>
                  <div className="sticker-star">★</div>
                </div>
              </div>
              <h3 className="feature-title">達成シール台紙</h3>
              <p className="feature-description">がんばりを見える化</p>
              <div className="feature-deco deco-square-feature" />
            </div>
          </div>

          <div className="random-note">
            <p className="note-text">無料プランは1日5枚まで。サブスク（無制限プラン）は準備中。</p>
          </div>

          <div className="random-cta-wrapper">
            <a href="#free-prints" className="random-cta">
              ランダム生成を試す
              <span className="cta-icon">↓</span>
            </a>
          </div>

          <div className="random-deco">
            <div className="random-circle-1" />
            <div className="random-circle-2" />
            <div className="random-triangle" />
          </div>
        </div>
      </section>

      {/* ============== ⑦ Paid + Social (Combined) ============== */}
      <section className="paid-social-section" id="note-packs">
        <div className="paid-social-container">
          <div className="paid-social-header">
            <h2 className="section-title-paid-social">
              もっと使いたい人へ、
              <br />
              noteで有料パックを準備中。
            </h2>
            <p className="paid-social-lead">こうご期待。公開はXでお知らせします。</p>
          </div>

          <div className="pack-grid">
            <div className="pack-card">
              <div className="pack-badge badge-preparing">準備中</div>
              <div className="pack-visual">
                <div className="pack-number">10級</div>
                <div className="pack-pattern">
                  <div className="pattern-line" />
                  <div className="pattern-line" />
                  <div className="pattern-line" />
                </div>
              </div>
              <div className="pack-content">
                <h3 className="pack-title">
                  そろばん10級
                  <br />
                  30日パック
                </h3>
                <p className="pack-description">30日分のプリント＋解答＋達成シール台紙</p>
              </div>
              <a
                href="https://twitter.com/rakuprint"
                target="_blank"
                rel="noopener noreferrer"
                className="pack-cta"
              >
                Xで公開をお知らせ
              </a>
              <div className="pack-deco circle-pack" />
            </div>

            <div className="pack-card">
              <div className="pack-badge badge-preparing">準備中</div>
              <div className="pack-visual">
                <div className="pack-number">9級</div>
                <div className="pack-pattern">
                  <div className="pattern-line" />
                  <div className="pattern-line" />
                  <div className="pattern-line" />
                </div>
              </div>
              <div className="pack-content">
                <h3 className="pack-title">
                  そろばん9級
                  <br />
                  30日パック
                </h3>
                <p className="pack-description">30日分のプリント＋解答＋達成シール台紙</p>
              </div>
              <a
                href="https://twitter.com/rakuprint"
                target="_blank"
                rel="noopener noreferrer"
                className="pack-cta"
              >
                Xで公開をお知らせ
              </a>
              <div className="pack-deco triangle-pack" />
            </div>
          </div>

          <div className="subscription-note">
            <p className="subscription-text">サブスク（無制限プラン）も準備中です。</p>
          </div>

          <div className="section-divider" />

          <div className="social-info-header">
            <h3 className="social-info-title">最新情報をお届けします</h3>
          </div>

          <div className="social-info-grid">
            <a href="#" className="social-info-card note-info-card">
              <div className="social-info-icon note-info-icon">
                <div className="note-info-symbol">n</div>
              </div>
              <div className="social-info-content">
                <h4 className="social-info-card-title">公開済みの記事一覧へ</h4>
                <p className="social-info-description">
                  ※有料パック販売前のため「プロフィール／既存のnote記事一覧」へ誘導
                </p>
              </div>
              <div className="social-info-cta">noteを見る →</div>
            </a>

            <a
              href="https://twitter.com/rakuprint"
              target="_blank"
              rel="noopener noreferrer"
              className="social-info-card x-info-card"
            >
              <div className="social-info-icon x-info-icon">
                <div className="x-info-symbol">𝕏</div>
              </div>
              <div className="social-info-content">
                <h4 className="social-info-card-title">Xをフォローする</h4>
                <p className="social-info-description">
                  新しいプリントの公開情報、お金や子育てのヒントを毎日発信
                </p>
              </div>
              <div className="social-info-cta">Xをフォロー →</div>
            </a>
          </div>

          <div className="paid-social-deco">
            <div className="paid-social-circle-large" />
            <div className="paid-social-triangle-large" />
            <div className="paid-social-square-large" />
          </div>
        </div>
      </section>

      {/* ============== ⑧ Features (3 工夫) ============== */}
      <section className="features-section">
        <div className="features-container">
          <div className="features-header">
            <h2 className="section-title-features">
              続けやすい3つの工夫で、
              <br />
              学びがつづく。
            </h2>
          </div>

          <div className="design-points">
            <div className="point-card point-1">
              <div className="point-number">01</div>
              <div className="point-content">
                <h3 className="point-title">印刷だけでOK</h3>
                <p className="point-description">A4家庭プリンタで使えます。白黒でも見やすいデザイン。</p>
              </div>
              <div className="point-visual">
                <div className="printer-icon">
                  <div className="printer-body" />
                  <div className="printer-paper" />
                </div>
              </div>
              <div className="point-deco deco-point-circle" />
            </div>

            <div className="point-card point-2">
              <div className="point-number">02</div>
              <div className="point-content">
                <h3 className="point-title">答えを覚えない設計</h3>
                <p className="point-description">ランダム生成で毎回違う問題。何度でも繰り返せる。</p>
              </div>
              <div className="point-visual">
                <div className="random-icon">
                  <div className="random-dice">?</div>
                </div>
              </div>
              <div className="point-deco deco-point-triangle" />
            </div>

            <div className="point-card point-3">
              <div className="point-number">03</div>
              <div className="point-content">
                <h3 className="point-title">続く工夫がある</h3>
                <p className="point-description">達成シール台紙とタイム記入欄で、成長が見えます。</p>
              </div>
              <div className="point-visual">
                <div className="growth-icon">
                  <div className="growth-chart">
                    <div className="chart-bar bar-1" />
                    <div className="chart-bar bar-2" />
                    <div className="chart-bar bar-3" />
                  </div>
                </div>
              </div>
              <div className="point-deco deco-point-square" />
            </div>
          </div>

          <div className="features-deco">
            <div className="features-circle-1" />
            <div className="features-circle-2" />
            <div className="features-zigzag" />
          </div>
        </div>
      </section>

      {/* ============== ⑨ Operator ============== */}
      <section className="operator-section">
        <div className="operator-container">
          <div className="operator-content">
            <div className="trust-badges">
              <span className="trust-badge">3児の母が運営</span>
              <span className="trust-badge">元そろばん経験者</span>
            </div>

            <h2 className="section-title-operator">
              「自分の子に使わせたいものだけ」を作っています。
            </h2>

            <div className="operator-body">
              <div className="operator-text">
                <p className="operator-paragraph">
                  3児の母。子どものころから続けたそろばんで身につけた計算力が、社会に出てからも武器になりました。
                </p>

                <p className="operator-paragraph">
                  シングルマザーとして3人の子どもを育てる中で、「手頃に・手軽に・質の高い練習教材があったら」とずっと感じていました。らくプリんとは、その当事者の手から生まれた家庭学習サイトです。
                </p>

                <p className="operator-paragraph">
                  AI時代だからこそ、計算力・読解力・語学力・お金の知識という土台が、子どもたちの一生の武器になる。そう信じて、自分の子に使わせたいものだけを作っています。
                </p>
              </div>

              <div className="operator-photo">
                <div className="photo-placeholder">
                  <div className="photo-pattern">
                    <div className="photo-shape circle-photo" />
                    <div className="photo-shape triangle-photo" />
                    <div className="photo-shape square-photo" />
                  </div>
                  <div className="photo-text">運営者写真</div>
                </div>
              </div>
            </div>
          </div>

          <div className="operator-deco">
            <div className="operator-circle-1" />
            <div className="operator-triangle-1" />
          </div>
        </div>
      </section>

      {/* ============== ⑩ FAQ ============== */}
      <section className="faq-section">
        <div className="faq-container">
          <div className="faq-header">
            <h2 className="section-title-faq">よくある質問</h2>
          </div>

          <div className="faq-list">
            <div className="faq-item">
              <div className="faq-question">
                <span className="faq-q-label">Q1.</span>
                <span className="faq-q-text">印刷はA4でできますか？</span>
              </div>
              <div className="faq-answer">
                <span className="faq-a-label">A.</span>
                <span className="faq-a-text">はい、家庭用プリンタでOKです。</span>
              </div>
              <div className="faq-deco deco-faq-circle" />
            </div>

            <div className="faq-item">
              <div className="faq-question">
                <span className="faq-q-label">Q2.</span>
                <span className="faq-q-text">無料と有料の違いは？</span>
              </div>
              <div className="faq-answer">
                <span className="faq-a-label">A.</span>
                <span className="faq-a-text">
                  無料は1日5枚まで個別生成、有料パックは30日分セット＋達成シール台紙付きです。
                </span>
              </div>
              <div className="faq-deco deco-faq-triangle" />
            </div>

            <div className="faq-item">
              <div className="faq-question">
                <span className="faq-q-label">Q3.</span>
                <span className="faq-q-text">学年とジャンルが合わなくなったら？</span>
              </div>
              <div className="faq-answer">
                <span className="faq-a-label">A.</span>
                <span className="faq-a-text">
                  学年ではなく単元別なので、その子のペースで使えます。
                </span>
              </div>
              <div className="faq-deco deco-faq-square" />
            </div>
          </div>

          <div className="faq-deco-bg">
            <div className="faq-circle-bg" />
            <div className="faq-triangle-bg" />
          </div>
        </div>
      </section>

      {/* ============== ⑪ Footer ============== */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-logo">
              <h3 className="logo-text">らくプリんと</h3>
              <div className="logo-deco">
                <div className="logo-shape circle-logo" />
                <div className="logo-shape triangle-logo" />
                <div className="logo-shape square-logo" />
              </div>
            </div>

            <nav className="footer-nav">
              <a href="#free-prints" className="footer-link">
                プリント一覧
              </a>
              <a href="#money" className="footer-link">
                お金の勉強
              </a>
              <a href="#" className="footer-link">
                note
              </a>
              <a href="#" className="footer-link">
                X
              </a>
              <a href="#" className="footer-link">
                お問い合わせ
              </a>
              <a href="#" className="footer-link">
                プライバシーポリシー
              </a>
            </nav>
          </div>

          <div className="footer-bottom">
            <p className="copyright">© 2026 らくプリんと</p>
          </div>

          <div className="footer-deco">
            <div className="footer-circle" />
            <div className="footer-triangle" />
          </div>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}

/* ----------------------------- Sub-components ----------------------------- */

type PrintCardProps = {
  genre: GenreKey;
  active: GenreKey;
  badge: "free" | "coming";
  title: React.ReactNode;
  variant: "soroban" | "math" | "money" | "english" | "japanese" | "preschool" | "learning";
  symbol?: string;
  disabled?: boolean;
};

function PrintCard({ genre, active, badge, title, variant, symbol, disabled }: PrintCardProps) {
  const visible = genre === active;
  return (
    <div
      className="print-card"
      data-genre={genre}
      style={{ display: visible ? "flex" : "none" }}
    >
      <div className={`card-badge badge-${badge}`}>{badge === "free" ? "無料" : "準備中"}</div>
      <div className="card-visual">{renderVisual(variant, symbol, disabled)}</div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
      </div>
    </div>
  );
}

function renderVisual(
  variant: PrintCardProps["variant"],
  symbol: string | undefined,
  disabled: boolean | undefined
) {
  if (variant === "soroban") {
    return (
      <div className={`visual-pattern pattern-soroban${disabled ? " pattern-disabled" : ""}`}>
        <div className="pattern-beads">
          <div>
            <div className="pattern-bead" />
            <div className="pattern-bead" />
            <div className="pattern-bead" />
          </div>
          <div>
            <div className="pattern-bead" />
            <div className="pattern-bead" />
            <div className="pattern-bead" />
          </div>
          <div>
            <div className="pattern-bead" />
            <div className="pattern-bead" />
            <div className="pattern-bead" />
          </div>
        </div>
      </div>
    );
  }
  if (variant === "math") {
    return (
      <div className="visual-pattern pattern-math">
        <div className="math-symbol">{symbol ?? "+"}</div>
      </div>
    );
  }
  if (variant === "money") {
    return (
      <div className="visual-pattern pattern-money">
        <div className="coin-symbol">¥</div>
      </div>
    );
  }
  if (variant === "english") {
    return (
      <div className="visual-pattern pattern-english">
        <div className="english-letter">A</div>
      </div>
    );
  }
  if (variant === "japanese") {
    return (
      <div className="visual-pattern pattern-japanese">
        <div className="japanese-char">あ</div>
      </div>
    );
  }
  if (variant === "preschool") {
    return (
      <div className="visual-pattern pattern-preschool">
        <div className="shape-grid">
          <div className="mini-shape circle" />
          <div className="mini-shape triangle" />
          <div className="mini-shape square" />
        </div>
      </div>
    );
  }
  return (
    <div className="visual-pattern pattern-learning">
      <div className="puzzle-piece">?</div>
    </div>
  );
}

type CurriculumItemProps = {
  n: string;
  title: string;
  deco: "circle" | "triangle" | "square";
};

function CurriculumItem({ n, title, deco }: CurriculumItemProps) {
  return (
    <div className="curriculum-item">
      <div className="chapter-number">{n}</div>
      <div className="chapter-title">{title}</div>
      <div className={`chapter-deco ${deco}-deco`} />
    </div>
  );
}
