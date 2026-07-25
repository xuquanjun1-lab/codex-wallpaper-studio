const windowsDownload = "https://github.com/xuquanjun1-lab/codex-wallpaper-studio/releases/latest/download/codex-wallpaper-studio-windows.zip";
const macDownload = "https://github.com/xuquanjun1-lab/codex-wallpaper-studio/releases/latest/download/codex-wallpaper-studio-macos.zip";
const releasePage = "https://github.com/xuquanjun1-lab/codex-wallpaper-studio/releases/latest";

const themes = [
  ["Autumn Retreat", "温暖秋山与木质书房", "/themes/autumn-retreat.png"],
  ["Coastal Studio", "安静海岸与极简空间", "/themes/coastal-studio.png"],
  ["Lamborghini Night", "雨夜赛道与性能美学", "/themes/velocity.png"],
  ["Observatory Night", "深空、云海与天文台", "/themes/observatory.png"],
];

function WindowsIcon() {
  return <span className="platform-icon windows-icon" aria-hidden="true"><i /><i /><i /><i /></span>;
}

function AppleIcon() {
  return <span className="platform-icon apple-icon" aria-hidden="true">●</span>;
}

export default function Home() {
  return (
    <main>
      <nav className="nav-wrap">
        <a className="logo" href="#top" aria-label="Codex Wallpaper Studio 首页">
          <span>C</span><div><strong>Codex Wallpaper</strong><small>STUDIO</small></div>
        </a>
        <div className="nav-links">
          <a href="#themes">主题</a><a href="#install">安装</a>
          <a href={releasePage} target="_blank" rel="noreferrer">GitHub</a>
        </div>
        <a className="nav-download" href="#download">免费下载</a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-glow" />
        <div className="hero-copy">
          <div className="release-pill"><i /> v1.0.0 现已发布</div>
          <h1>让你的 Codex<br /><em>拥有自己的氛围。</em></h1>
          <p>为 Codex Desktop 打造的沉浸式壁纸主题包。下载、安装，一键切换 Windows 或 macOS 上的完整视觉主题。</p>
          <div className="hero-actions" id="download">
            <a className="download-button primary" href={windowsDownload}>
              <WindowsIcon /><span><small>下载适用于</small><strong>Windows</strong></span><b>↓</b>
            </a>
            <a className="download-button secondary" href={macDownload}>
              <AppleIcon /><span><small>下载适用于</small><strong>macOS</strong></span><b>↓</b>
            </a>
          </div>
          <div className="download-meta"><span>免费开源</span><i /><span>4 套内置主题</span><i /><span>支持恢复默认外观</span></div>
        </div>

        <div className="product-shot">
          <div className="shot-window">
            <div className="shot-bar"><span className="traffic"><i /><i /><i /></span><b>Codex</b><span /></div>
            <div className="shot-wallpaper">
              <aside>
                <strong>◈ &nbsp;Codex</strong><span className="active">＋ &nbsp;新建任务</span><span>⌕ &nbsp;搜索</span>
                <small>项目</small><span>◇ &nbsp;Wallpaper Studio</span><small>最近</small>
                <span>安装天文台主题</span><span>调整 Codex 背景</span>
              </aside>
              <div className="shot-main">
                <small>OBSERVATORY NIGHT / SYSTEM READY</small>
                <h2>我们接下来<br />做些什么？</h2>
                <p>沉浸式深空主题已连接到 Codex。</p>
                <div className="fake-composer">描述一个任务，或输入 / 查看命令 <b>↑</b></div>
              </div>
            </div>
          </div>
          <div className="floating-card"><span className="check">✓</span><div><strong>主题已激活</strong><small>Observatory Night</small></div></div>
        </div>
      </section>

      <section className="trust-strip"><span>跨平台安装</span><span>本地主题资源</span><span>可随时恢复</span><span>GitHub Releases</span></section>

      <section className="themes-section" id="themes">
        <header className="section-heading">
          <span>BUILT-IN THEMES</span><h2>四种氛围，随心切换</h2>
          <p>每套主题都经过 Codex 界面适配，兼顾背景表现和任务文字可读性。</p>
        </header>
        <div className="theme-grid">
          {themes.map(([name, note, image], index) => (
            <article className="theme-tile" key={name}>
              <div className="theme-image" style={{ backgroundImage: `url(${image})` }}><span>0{index + 1}</span><i>16:9</i></div>
              <div><strong>{name}</strong><small>{note}</small></div>
            </article>
          ))}
        </div>
      </section>

      <section className="install-section" id="install">
        <div className="install-copy">
          <span className="eyebrow">SIMPLE SETUP</span><h2>三步完成安装</h2>
          <p>安装器只在当前用户目录写入主题资源，并提供对应的恢复脚本。</p>
          <div className="steps">
            <div><b>01</b><span><strong>下载对应平台安装包</strong><small>选择 Windows 或 macOS ZIP</small></span></div>
            <div><b>02</b><span><strong>解压并运行安装脚本</strong><small>安装器会自动复制主题与运行时</small></span></div>
            <div><b>03</b><span><strong>重新启动 Codex</strong><small>所选壁纸主题立即生效</small></span></div>
          </div>
        </div>
        <div className="requirements-card">
          <span className="eyebrow">SYSTEM REQUIREMENTS</span><h3>系统要求</h3>
          <div className="requirement-row"><WindowsIcon /><span><strong>Windows</strong><small>Windows 10 / 11 · Codex Desktop</small></span></div>
          <div className="requirement-row"><AppleIcon /><span><strong>macOS</strong><small>macOS 13+ · Codex Desktop</small></span></div>
          <div className="safety-note"><b>↺</b><p><strong>随时恢复</strong><br />安装包附带恢复脚本，不会删除你的主题库。</p></div>
        </div>
      </section>

      <section className="final-download">
        <div><span className="eyebrow">READY TO PERSONALIZE?</span><h2>今天就换一种 Codex 氛围。</h2><p>免费下载，无需注册。源代码与发行文件托管于 GitHub。</p></div>
        <div className="final-actions">
          <a href={windowsDownload}><WindowsIcon /><span>Windows</span><b>↓</b></a>
          <a href={macDownload}><AppleIcon /><span>macOS</span><b>↓</b></a>
        </div>
        <p className="fallback">下载遇到问题？前往 <a href={releasePage} target="_blank" rel="noreferrer">GitHub Release Assets</a> 重新下载。</p>
      </section>

      <footer>
        <div className="logo"><span>C</span><div><strong>Codex Wallpaper</strong><small>STUDIO</small></div></div>
        <p>非官方社区项目，与 OpenAI 无隶属或背书关系。</p>
        <a href="https://github.com/xuquanjun1-lab/codex-wallpaper-studio" target="_blank" rel="noreferrer">View on GitHub ↗</a>
      </footer>
    </main>
  );
}
