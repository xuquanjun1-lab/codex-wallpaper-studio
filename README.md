# Codex Wallpaper Studio

一个为 Codex Desktop 设计的沉浸式壁纸工作室。你可以浏览预设背景、输入提示词构思新壁纸，并上传参考图体验自定义背景创作流程。

线上演示：[codex-wallpaper-studio.xuquanjun1.chatgpt.site](https://codex-wallpaper-studio.xuquanjun1.chatgpt.site)

## 壁纸展示

### Autumn Retreat

![Autumn Retreat](showcase/01-autumn-retreat.png)

### Coastal Studio

![Coastal Studio](showcase/02-coastal-studio.png)

### Lamborghini Night

![Lamborghini Night](showcase/03-lamborghini-night.png)

### Observatory Night

![Observatory Night](showcase/04-observatory-night.png)

全部演示原图均保存在 [`showcase`](showcase) 目录，网站实际使用的素材位于 [`public/themes`](public/themes)。

## 本地运行

需要 Node.js `>=22.13.0`。

```bash
npm install
npm run dev
```

构建生产版本：

```bash
npm run build
```

## 主要功能

- 酷炫的入场动画与沉浸式壁纸预览
- 多套预设 Codex 背景
- 提示词生成界面
- 参考图上传入口
- 响应式桌面与移动端布局

## 技术栈

- Next.js / React
- TypeScript
- vinext
- Cloudflare-compatible runtime
