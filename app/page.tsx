"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Theme = {
  id: string;
  name: string;
  label: string;
  image: string;
  accent: string;
  description: string;
};

const themes: Theme[] = [
  {
    id: "velocity",
    name: "Lamborghini Nocturne",
    label: "NIGHT CIRCUIT",
    image: "/themes/velocity.png",
    accent: "#ff4b26",
    description: "雨夜赛道、黑色兰博基尼与炽烈的红色尾灯。",
  },
  {
    id: "alpine",
    name: "Autumn Retreat",
    label: "WARM FOCUS",
    image: "/themes/autumn-retreat.png",
    accent: "#d59355",
    description: "云雾秋山、温暖木质书房与安静的远景。",
  },
  {
    id: "rainforest",
    name: "Coastal Studio",
    label: "QUIET HORIZON",
    image: "/themes/coastal-studio.png",
    accent: "#9eb8c6",
    description: "极简弧形工作室、灰蓝海面与开阔的海岸线。",
  },
  {
    id: "iron",
    name: "Midnight Observatory",
    label: "DEEP SPACE",
    image: "/themes/observatory.png",
    accent: "#8ca9ff",
    description: "云海之上的深夜天文台、远行星与浩瀚银河。",
  },
];

export default function Home() {
  const [introVisible, setIntroVisible] = useState(true);
  const [introLeaving, setIntroLeaving] = useState(false);
  const [generatedTheme, setGeneratedTheme] = useState<Theme | null>(null);
  const availableThemes = useMemo(
    () => generatedTheme ? [generatedTheme, ...themes] : themes,
    [generatedTheme],
  );
  const [selectedId, setSelectedId] = useState("velocity");
  const selected = useMemo(
    () => availableThemes.find((theme) => theme.id === selectedId) ?? availableThemes[0],
    [availableThemes, selectedId],
  );
  const [blur, setBlur] = useState(1);
  const [dim, setDim] = useState(36);
  const [panel, setPanel] = useState(78);
  const [accent, setAccent] = useState(selected.accent);
  const [route, setRoute] = useState<"home" | "task">("home");
  const [notice, setNotice] = useState("");
  const [generatorOpen, setGeneratorOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [reference, setReference] = useState<File | null>(null);
  const [referenceUrl, setReferenceUrl] = useState("");
  const [style, setStyle] = useState("cinematic");
  const [quality, setQuality] = useState("medium");
  const [generating, setGenerating] = useState(false);
  const [generationError, setGenerationError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leaveTimer = window.setTimeout(() => setIntroLeaving(true), reducedMotion ? 150 : 2300);
    const removeTimer = window.setTimeout(() => setIntroVisible(false), reducedMotion ? 250 : 2900);
    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  function skipIntro() {
    setIntroLeaving(true);
    window.setTimeout(() => setIntroVisible(false), 420);
  }

  function selectTheme(theme: Theme) {
    setSelectedId(theme.id);
    setAccent(theme.accent);
    setNotice("");
  }

  function savePreset() {
    const payload = { theme: selected.id, blur, dim, panel, accent };
    localStorage.setItem("codex-wallpaper-preset", JSON.stringify(payload));
    setNotice("当前调校已保存在这台设备。");
  }

  function exportPreset() {
    const payload = JSON.stringify(
      {
        schemaVersion: 1,
        id: `studio-${selected.id}`,
        name: selected.name,
        image: selected.image,
        appearance: "dark",
        settings: { blur, dim: dim / 100, panelOpacity: panel / 100, accent },
      },
      null,
      2,
    );
    const url = URL.createObjectURL(new Blob([payload], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selected.id}-codex-theme.json`;
    link.click();
    URL.revokeObjectURL(url);
    setNotice("主题配置已导出。");
  }

  function useReference(file: File | null) {
    if (referenceUrl) URL.revokeObjectURL(referenceUrl);
    if (!file) {
      setReference(null);
      setReferenceUrl("");
      return;
    }
    if (!file.type.startsWith("image/")) {
      setGenerationError("请选择 JPG、PNG 或 WebP 图片。");
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setGenerationError("参考图不能超过 12 MB。");
      return;
    }
    setReference(file);
    setReferenceUrl(URL.createObjectURL(file));
    setGenerationError("");
  }

  async function generateWallpaper() {
    if (!prompt.trim()) {
      setGenerationError("先描述你想生成的壁纸。");
      return;
    }
    if (!apiKey.trim()) {
      setGenerationError("请输入 OpenAI API Key；密钥只用于本次生成。");
      return;
    }
    setGenerating(true);
    setGenerationError("");
    try {
      const form = new FormData();
      form.set("prompt", prompt.trim());
      form.set("style", style);
      form.set("quality", quality);
      if (reference) form.set("reference", reference);
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "x-openai-key": apiKey.trim() },
        body: form,
      });
      const body = await response.json() as { image?: string; error?: string };
      if (!response.ok || !body.image) throw new Error(body.error || "生成失败，请稍后重试。");
      const custom: Theme = {
        id: "ai-generated",
        name: "AI Generated",
        label: "CUSTOM / GPT IMAGE 2",
        image: body.image,
        accent: "#8ca9ff",
        description: prompt.trim(),
      };
      setGeneratedTheme(custom);
      setSelectedId(custom.id);
      setAccent(custom.accent);
      setNotice("AI 壁纸已生成并载入预览。");
      setGeneratorOpen(false);
    } catch (error) {
      setGenerationError(error instanceof Error ? error.message : "生成失败，请稍后重试。");
    } finally {
      setGenerating(false);
    }
  }

  return (
    <main className="studio-shell" style={{ "--accent": accent } as React.CSSProperties}>
      {introVisible && (
        <div className={`site-intro ${introLeaving ? "is-leaving" : ""}`} aria-label="Codex Wallpaper Studio 正在启动">
          <div className="intro-grid" />
          <div className="intro-beam intro-beam-one" />
          <div className="intro-beam intro-beam-two" />
          <div className="intro-orbit">
            <i /><i /><i />
          </div>
          <div className="intro-core">
            <div className="intro-monogram">
              <span>C</span>
              <i className="intro-crosshair horizontal" />
              <i className="intro-crosshair vertical" />
            </div>
            <div className="intro-copy">
              <span className="intro-kicker">INITIALIZING VISUAL SYSTEM</span>
              <h1>CODEX <b>WALLPAPER</b> STUDIO</h1>
              <div className="intro-progress"><i /></div>
              <div className="intro-status">
                <span>THEME ENGINE</span>
                <span>AI GENERATOR</span>
                <span>READY</span>
              </div>
            </div>
          </div>
          <button className="intro-skip" onClick={skipIntro}>跳过动画 <span>↗</span></button>
          <div className="intro-scanline" />
        </div>
      )}
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">C</span>
          <div>
            <strong>Codex Wallpaper Studio</strong>
            <small>LOCAL THEME LAB</small>
          </div>
        </div>
        <div className="top-actions">
          <span className="status-dot"><i /> Preview ready</span>
          <button className="ghost-button ai-entry" onClick={() => setGeneratorOpen(true)}>✦ AI 生成</button>
          <button className="ghost-button" onClick={exportPreset}>导出配置</button>
          <button className="primary-button" onClick={savePreset}>保存方案</button>
        </div>
      </header>

      <div className="workspace">
        <aside className="library-panel">
          <div className="panel-heading">
            <span>主题库</span>
            <b>{themes.length}</b>
          </div>
          <p className="panel-intro">选择一套视觉基底，再用右侧控制台调整最终观感。</p>
          <button className="create-wallpaper-button" onClick={() => setGeneratorOpen(true)}>
            <span>✦</span>
            <div><strong>生成你的壁纸</strong><small>提示词或参考图</small></div>
            <b>→</b>
          </button>

          <div className="theme-list" role="listbox" aria-label="预设背景">
            {availableThemes.map((theme, index) => (
              <button
                key={theme.id}
                className={`theme-card ${selected.id === theme.id ? "is-active" : ""}`}
                onClick={() => selectTheme(theme)}
                role="option"
                aria-selected={selected.id === theme.id}
              >
                <span className="theme-thumb" style={{ backgroundImage: `url(${theme.image})` }}>
                  <em>{String(index + 1).padStart(2, "0")}</em>
                </span>
                <span className="theme-copy">
                  <strong>{theme.name}</strong>
                  <small>{theme.label}</small>
                </span>
                <i className="selection-dot" />
              </button>
            ))}
          </div>

          <div className="mechanism-note">
            <span>实现原理</span>
            <p>网页管理主题参数，本地运行时负责将配置安全注入 Codex 界面。</p>
          </div>
        </aside>

        <section className="preview-stage">
          <div className="preview-toolbar">
            <div>
              <span className="eyebrow">LIVE PREVIEW</span>
              <h1>{selected.name}</h1>
            </div>
            <div className="route-switch" aria-label="预览界面">
              <button className={route === "home" ? "active" : ""} onClick={() => setRoute("home")}>新建任务</button>
              <button className={route === "task" ? "active" : ""} onClick={() => setRoute("task")}>任务视图</button>
            </div>
          </div>

          <div
            className="codex-frame"
            style={{
              "--wallpaper": `url(${selected.image})`,
              "--blur": `${blur}px`,
              "--dim": dim / 100,
              "--panel-opacity": panel / 100,
            } as React.CSSProperties}
          >
            <div className="window-bar">
              <span className="window-title">Codex</span>
              <span className="window-controls">—　□　×</span>
            </div>
            <div className="wallpaper" />
            <div className="wallpaper-dim" />
            <div className="codex-ui">
              <nav className="mock-sidebar">
                <div className="codex-logo">◈ <span>Codex</span></div>
                <button className="nav-active"><b>＋</b> 新建任务</button>
                <button><b>⌕</b> 搜索</button>
                <div className="nav-label">项目</div>
                <button><b>◇</b> Design Lab</button>
                <button><b>◇</b> Local themes</button>
                <div className="nav-label recent">最近</div>
                <button className="task-link">主题切换网页</button>
                <button className="task-link">Windows 适配修复</button>
                <span className="sidebar-foot">Z　ZhuanZ</span>
              </nav>

              {route === "home" ? (
                <div className="home-view">
                  <div className="session-tag">{selected.label} / SESSION 01</div>
                  <div className="home-content">
                    <p className="mini-status"><i /> SYSTEM READY</p>
                    <h2>我们接下来<br />做些什么？</h2>
                    <p>{selected.description}</p>
                    <div className="composer">
                      <span>描述一个任务，或输入 / 查看命令…</span>
                      <button aria-label="发送">↑</button>
                    </div>
                    <div className="quick-actions">
                      <button>创建新项目</button>
                      <button>分析代码库</button>
                      <button>设计一个界面</button>
                    </div>
                  </div>
                  <div className="telemetry">FOCUS / 74%　　MEMORY / READY　　LOCAL / SECURE</div>
                </div>
              ) : (
                <div className="task-view">
                  <div className="task-header">
                    <div><small>LOCAL THEMES</small><h2>构建主题切换网页</h2></div>
                    <span>Running</span>
                  </div>
                  <div className="message user-message">分析这个 Codex 切换壁纸的网站，然后复刻一个类似的网页。</div>
                  <div className="message assistant-message">
                    <span className="avatar">C</span>
                    <div>
                      <b>正在构建交互式主题工作室</b>
                      <p>主题库、实时预览、亮度与模糊控制已经连接完成。</p>
                      <div className="progress"><i /></div>
                    </div>
                  </div>
                  <div className="task-composer">继续输入… <button>↑</button></div>
                </div>
              )}
            </div>
          </div>

          <div className="preview-caption">
            <span><i /> 当前预设：{selected.name}</span>
            <p>{notice || "所有调节都会即时反映到预览中。"}</p>
          </div>
        </section>

        <aside className="control-panel">
          <div className="panel-heading"><span>视觉调校</span><b>LIVE</b></div>

          <label className="control-group">
            <span><b>背景模糊</b><output>{blur}px</output></span>
            <input type="range" min="0" max="12" value={blur} onChange={(event) => setBlur(Number(event.target.value))} />
          </label>
          <label className="control-group">
            <span><b>背景压暗</b><output>{dim}%</output></span>
            <input type="range" min="0" max="72" value={dim} onChange={(event) => setDim(Number(event.target.value))} />
          </label>
          <label className="control-group">
            <span><b>面板不透明度</b><output>{panel}%</output></span>
            <input type="range" min="48" max="96" value={panel} onChange={(event) => setPanel(Number(event.target.value))} />
          </label>

          <div className="color-control">
            <div><b>强调色</b><small>按钮、状态与焦点</small></div>
            <label>
              <input type="color" value={accent} onChange={(event) => setAccent(event.target.value)} />
              <span>{accent.toUpperCase()}</span>
            </label>
          </div>

          <div className="preset-info">
            <span className="eyebrow">ACTIVE PROFILE</span>
            <strong>{selected.label}</strong>
            <p>{selected.description}</p>
            <dl>
              <div><dt>布局</dt><dd>沉浸式</dd></div>
              <div><dt>界面</dt><dd>深色玻璃</dd></div>
              <div><dt>动效</dt><dd>克制</dd></div>
            </dl>
          </div>

          <button className="apply-button" onClick={exportPreset}>
            <span>导出当前主题</span>
            <b>→</b>
          </button>
          <p className="safe-note">网页版仅生成主题配置，不会修改你的 Codex 安装。</p>
        </aside>
      </div>

      {generatorOpen && (
        <div className="generator-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !generating) setGeneratorOpen(false);
        }}>
          <section className="generator-modal" role="dialog" aria-modal="true" aria-labelledby="generator-title">
            <header>
              <div>
                <span className="eyebrow">GPT IMAGE 2 / WALLPAPER LAB</span>
                <h2 id="generator-title">生成你的 Codex 背景</h2>
                <p>输入一个画面想法，也可以加入参考图来控制构图、氛围或主体。</p>
              </div>
              <button aria-label="关闭生成器" disabled={generating} onClick={() => setGeneratorOpen(false)}>×</button>
            </header>

            <div className="generator-grid">
              <div className="generator-form">
                <label className="prompt-field">
                  <span>描述想要的画面</span>
                  <textarea
                    value={prompt}
                    maxLength={1200}
                    onChange={(event) => setPrompt(event.target.value)}
                    placeholder="例如：雨后的东京高架桥，一辆银色超跑停在右侧，深蓝夜景，电影感，左侧保持简洁便于放置界面…"
                  />
                  <small>{prompt.length} / 1200</small>
                </label>

                <div className="style-field">
                  <span>视觉风格</span>
                  <div>
                    {[
                      ["cinematic", "电影写实"],
                      ["concept", "概念艺术"],
                      ["minimal", "极简氛围"],
                      ["anime", "动画场景"],
                    ].map(([value, label]) => (
                      <button key={value} className={style === value ? "active" : ""} onClick={() => setStyle(value)}>{label}</button>
                    ))}
                  </div>
                </div>

                <div className="generation-options">
                  <label>
                    <span>输出质量</span>
                    <select value={quality} onChange={(event) => setQuality(event.target.value)}>
                      <option value="low">快速草图</option>
                      <option value="medium">标准质量</option>
                      <option value="high">精细成图</option>
                    </select>
                  </label>
                  <label>
                    <span>画幅</span>
                    <select disabled value="1536x1024"><option>横向壁纸 · 1536 × 1024</option></select>
                  </label>
                </div>

                <label className="key-field">
                  <span>OpenAI API Key</span>
                  <input type="password" autoComplete="off" value={apiKey} onChange={(event) => setApiKey(event.target.value)} placeholder="sk-…" />
                  <small>不会保存到浏览器或网站数据库，只用于当前请求。</small>
                </label>
              </div>

              <div className="reference-column">
                <span className="field-label">参考图片（可选）</span>
                <input ref={fileInputRef} hidden type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => useReference(event.target.files?.[0] || null)} />
                {referenceUrl ? (
                  <div className="reference-preview">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={referenceUrl} alt="已选择的参考图" />
                    <div><span>{reference?.name}</span><button onClick={() => useReference(null)}>移除</button></div>
                  </div>
                ) : (
                  <button
                    className="upload-zone"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => {
                      event.preventDefault();
                      useReference(event.dataTransfer.files?.[0] || null);
                    }}
                  >
                    <b>＋</b>
                    <strong>放入一张参考图</strong>
                    <span>点击选择或拖到这里</span>
                    <small>PNG / JPG / WebP · 最大 12 MB</small>
                  </button>
                )}
                <div className="reference-tip">
                  <b>参考图会影响什么？</b>
                  <p>模型会参考它的主体、构图和视觉语言，再结合你的提示词生成全新壁纸。</p>
                </div>
              </div>
            </div>

            <footer>
              <div className={generationError ? "generation-message error" : "generation-message"}>
                {generationError || "建议把主要视觉放在右侧，并让左侧保持低细节。"}
              </div>
              <button className="generate-button" disabled={generating} onClick={generateWallpaper}>
                {generating ? <><i /> 正在生成，通常需要几十秒…</> : <>✦ 生成背景图</>}
              </button>
            </footer>
          </section>
        </div>
      )}
    </main>
  );
}
