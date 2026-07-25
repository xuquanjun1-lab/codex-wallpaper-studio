# Codex Wallpaper Studio

下载后可直接安装到 Codex Desktop 的跨平台主题包，支持 Windows 与 macOS。

> 这是非官方社区项目，与 OpenAI 无隶属或背书关系。安装前建议关闭 Codex；恢复脚本会保留已保存的主题库。

## 直接下载

- [下载 Windows 版本](https://github.com/xuquanjun1-lab/codex-wallpaper-studio/releases/latest/download/codex-wallpaper-studio-windows.zip)
- [下载 macOS 版本](https://github.com/xuquanjun1-lab/codex-wallpaper-studio/releases/latest/download/codex-wallpaper-studio-macos.zip)
- [查看全部 Releases](https://github.com/xuquanjun1-lab/codex-wallpaper-studio/releases)

### 浏览器显示“下载错误”

部分内置浏览器或网络环境会在跳转到 GitHub Release CDN 时中断。Windows 用户可以在 PowerShell 中使用备用直下命令：

```powershell
curl.exe -L --fail --retry 3 -o "$HOME\Downloads\codex-wallpaper-studio-windows.zip" "https://github.com/xuquanjun1-lab/codex-wallpaper-studio/releases/latest/download/codex-wallpaper-studio-windows.zip"
```

下载后，到“下载”文件夹解压即可。也可以打开 [Release 页面](https://github.com/xuquanjun1-lab/codex-wallpaper-studio/releases/latest)，在 Assets 区域重新下载。

## Windows 安装

1. 下载并解压 Windows ZIP。
2. 在解压目录中右键打开 PowerShell。
3. 运行：

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\install-windows.ps1
```

选择其他预设：

```powershell
.\install-windows.ps1 -ThemeId theme-lamborghini-night
```

仅安装、不立即启用：

```powershell
.\install-windows.ps1 -NoActivate
```

恢复 Codex 默认外观：

```powershell
.\restore-windows.ps1
```

## macOS 安装

1. 下载并解压 macOS ZIP。
2. 打开“终端”，进入解压目录。
3. 运行：

```bash
chmod +x install-macos.sh restore-macos.sh
./install-macos.sh
```

选择其他预设：

```bash
./install-macos.sh preset-observatory-night
```

恢复 Codex 默认外观：

```bash
./restore-macos.sh
```

## 内置主题

| 主题 | Windows ID | macOS ID |
|---|---|---|
| Autumn Retreat | `theme-autumn-retreat` | `preset-autumn-retreat` |
| Coastal Studio | `theme-coastal-studio` | `preset-coastal-studio` |
| Lamborghini Night | `theme-lamborghini-night` | `preset-lamborghini-night` |
| Observatory Night | `theme-observatory-night` | `preset-observatory-night` |

![Autumn Retreat](showcase/01-autumn-retreat.png)
![Coastal Studio](showcase/02-coastal-studio.png)
![Lamborghini Night](showcase/03-lamborghini-night.png)
![Observatory Night](showcase/04-observatory-night.png)

## 从源码安装

克隆仓库后，直接运行对应平台安装脚本即可：

```bash
git clone https://github.com/xuquanjun1-lab/codex-wallpaper-studio.git
cd codex-wallpaper-studio
```

主题包位于 `theme-packages/`，平台运行时位于 `runtime/engine/`。

## 验证状态

- `created`: 四套主题均已编译为 schema v2 包。
- `installed`: 运行对应安装脚本后写入当前用户的主题库。
- `active`: 安装器默认激活 Autumn Retreat，也可通过参数选择其他主题。
- `verified`: Windows 与 macOS 的真实界面可读性需要在对应设备上启动 Codex 后完成最终确认。
