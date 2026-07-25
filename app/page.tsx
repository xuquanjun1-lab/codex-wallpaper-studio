"use client";

import { useMemo, useState } from "react";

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
    name: "Alpine Desk",
    label: "CLEAR MIND",
    image: "/themes/alpine.jpg",
    accent: "#74c7d8",
    description: "高山湖泊、木质桌面与清晨的蓝色空气。",
  },
  {
    id: "rainforest",
    name: "Rainforest Focus",
    label: "DEEP WORK",
    image: "/themes/rainforest.jpg",
    accent: "#6bcf95",
    description: "潮湿雨林、柔和绿光与安静的专注氛围。",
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
  const [selectedId, setSelectedId] = useState("velocity");
  const selected = useMemo(
    () => themes.find((theme) => theme.id === selectedId) ?? themes[0],
    [selectedId],
  );
  const [blur, setBlur] = useState(1);
  const [dim, setDim] = useState(36);
  const [panel, setPanel] = useState(78);
  const [accent, setAccent] = useState(selected.accent);
  const [route, setRoute] = useState<"home" | "task">("home");
  const [notice, setNotice] = useState("");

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

  return (
    <main className="studio-shell" style={{ "--accent": accent } as React.CSSProperties}>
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

          <div className="theme-list" role="listbox" aria-label="预设背景">
            {themes.map((theme, index) => (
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
    </main>
  );
}
