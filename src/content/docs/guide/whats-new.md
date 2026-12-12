---
title: 每个版本加了什么
description: 从 v0.0.7 到 v0.0.35，Iris 每个版本新增的功能、改进和重要修复。
iris: 0.0.35
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

这里用几句话说明每个版本对使用有什么影响。逐条的技术记录见 [GitHub Releases](https://github.com/Alpenl/iris/releases)，插件接口的变化见[版本与变更](/iris-website/reference/versions/)。

Iris 会自动检查更新。也可以在「设置 → 关于」里手动检查，或者[下载安装包](/iris-website/guide/install/)覆盖安装，设置和记录都会保留。

## v0.0.35

2026-12-12 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.35)

这一版让你的数据更安全，也修了几处界面问题。

**队列与隐私**

- 播放队列和本地播放列表最多能放 10,000 项，存不下或存不进去时会提醒。
- 几个窗口一起用时，互相不会覆盖对方对队列的修改。
- 退出[隐私模式](/iris-website/guide/privacy/#隐私模式)后，恢复之前的队列。

**设置、备份与更新**

- 设置文件读不出来时，Iris 停止写入，不会覆盖原来的文件；保存失败可以点「重试保存」。
- 导入备份失败会恢复原来的文件，并告诉你哪一部分没成功。v0.0.11 的旧备份也能导入。
- macOS 上更新失败时，自动换回原来的版本。

**播放与窗口**

- 媒体信息面板不再和顶部的按钮重叠。感谢 [loulounoa9527](https://github.com/loulounoa9527) 反馈（[#245](https://github.com/Alpenl/iris/issues/245)）。
- macOS 的蓝色置顶按钮移到红黄绿三个按钮旁边，图标一起出现。
- 界面调大后，控制栏的按钮都能放下。
- 「继续观看」里的项目如果缺少对应的插件，会提示安装插件，也可以直接移除。

## v0.0.34

2026-12-12 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.34)

- **四档界面大小**：小、标准、大、特大，文字、图标和按钮一起变。按 <kbd>⌘</kbd> / <kbd>Ctrl</kbd> 加 <kbd>=</kbd> <kbd>-</kbd> <kbd>0</kbd> 调整。见[界面大小](/iris-website/guide/appearance/#界面大小)。
- Windows 图标铺满画布，任务栏和桌面上不再偏小。感谢 [ACKLITS](https://github.com/ACKLITS) 反馈（[#241](https://github.com/Alpenl/iris/issues/241)）。
- 修复更新、WebDAV、HLS 和隐私模式里的一批问题。

![「设置 → 外观」顶部的四档界面大小](../../../assets/shots/set-appearance-zh.webp)

## v0.0.33

2026-12-11 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.33)

- 切到无边框窗口时，窗口会按视频比例调整一次，去掉黑边。
- Windows 上安装更新快了很多。

## v0.0.32

2026-12-11 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.32)

- 标题栏多了一个按钮，在标准窗口和无边框窗口之间切换。
- 「设置 → 关于」里加了仓库、插件和反馈问题的链接。

## v0.0.31

2026-12-11 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.31)

- **窗口和控制栏分开选**：标准或无边框窗口，可以搭配贴底、悬浮胶囊或双行控制栏。按 <kbd>⌘</kbd><kbd>⇧</kbd><kbd>B</kbd> / <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>B</kbd> 切换无边框。见[窗口与控制栏](/iris-website/guide/appearance/#窗口与控制栏)。
- 主题只能推荐布局，不再替你改，点「应用」才生效。
- 插件的按钮只在播放这个插件的内容时出现。

![无边框窗口和悬浮控制栏](../../../assets/shots/floating-zh.webp)

## v0.0.30

2026-12-11 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.30)

- **隐私模式**：不记录也不显示最近播放。按 <kbd>⌘</kbd><kbd>⇧</kbd><kbd>N</kbd> / <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>N</kbd> 开关。
- **进度条预览**：指针停在进度条上，能看到那一刻的画面；侧栏里的本地视频有缩略图。
- **WebDAV 直接显示在侧栏里**：添加时先测试连接，连不上会说明原因和怎么办。见[WebDAV 存储](/iris-website/guide/sidebar/#webdav-存储)。
- 窗口窄时，侧栏变成浮在画面上的抽屉；看过的剧集变暗。
- 双击和中键可以设成「打开文件」。
- 正式版也能打开插件的开发者模式，社区插件目录对所有作者开放。

## v0.0.29

2026-12-11 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.29)

- **新侧栏**：原来的四个标签合成「播放列表」和「浏览」两页。见[侧栏](/iris-website/guide/sidebar/)。
- 「上一个」「下一个」只在正在播放的来源里切换，翻看别的文件夹不会打乱播放。

![侧栏的「浏览」页](../../../assets/shots/browse-zh.webp)

## v0.0.28

2026-12-10 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.28)

- 更新后重新打开更快。
- 插件版本太旧时，会明确提示原因。

## v0.0.27

2026-12-10 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.27)

- **五种播放模式**：播完暂停、顺序连播、列表循环、单曲循环、随机循环，另有「本曲播完暂停」。见[播完之后做什么](/iris-website/guide/playback/#播完之后做什么)。
- 「发现」页改用社区插件目录。

## v0.0.26

2026-12-10 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.26)

- **多窗口**：按 <kbd>⌘</kbd><kbd>N</kbd> / <kbd>Ctrl</kbd><kbd>N</kbd> 新开窗口，各放各的。
- 预设可以让侧栏只显示一个插件。
- 通过插件播放网络视频，起播更快。
- macOS 上有了蓝色的置顶按钮，Windows 的标题栏更窄，图标换新。

## v0.0.25

2026-12-09 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.25)

- 侧栏列表有两种样式：大封面和紧凑单行。
- 侧栏宽度随窗口自动调整。
- 控制栏在指针移上去时马上出现，移开马上隐藏。

## v0.0.24

2026-12-08 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.24)

- 修复显示较长的中文文字时可能崩溃的问题，整体更快更稳。

## v0.0.23

2026-12-08 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.23)

- **工作区预设**：一键切换整套布局和播放设置，插件也能带自己的预设。见[工作区预设](/iris-website/guide/appearance/#工作区预设)。

## v0.0.22

2026-12-08 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.22)

- 侧栏加入搜索框和类型筛选，可以用键盘上下选择。
- 控制栏把空出来的位置让给进度条和按钮。

## v0.0.21

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.21)

- 无边框窗口在 macOS 和 Windows 上都有窗口按钮。
- 修复展开或收起侧栏时视频跟不上的问题。

## v0.0.20

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.20)

- 打开插件里的视频会自动播放，切换时先停掉上一个的声音。
- 修复 Windows 上拖动窗口大小时露出背景的问题。

## v0.0.19

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.19)

- **倍速微调**：轻点一下变 0.01×，按住越变越快。

## v0.0.18

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.18)

- **增量更新**：更新时只下载变化的部分，大约小 85%。
- Windows 有了免安装的 zip 版本。

## v0.0.17

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.17)

- **窗口贴合视频**：窗口按视频比例调整，拖动时也保持比例。

## v0.0.16

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.16)

- 加强安全性，修复 WebDAV 播放文件夹和 Windows 免安装版更新的问题。

## v0.0.15

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.15)

- 修复弹出菜单、按钮和分隔线的显示问题。

## v0.0.14

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.14)

- **极简无边框外观**，画面铺满窗口。
- 重新整理设置，插件页分成「已安装」「发现」「权限」。
- 按 <kbd>Enter</kbd> 在几种窗口大小之间切换。
- 加入恢复默认外观的快捷键，界面乱了可以一键还原。
- 窗口按钮和菜单用系统自带的样式，Windows 支持贴靠布局。

## v0.0.13

2026-12-05 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.13)

- 可以选择启动时恢复上次的窗口，还是用默认大小居中打开。
- 插件的列表滚动到底时自动加载更多。
- 修复 Windows 全屏和任务栏的问题。

## v0.0.12

2026-12-04 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.12)

- 可以选择控制栏的样式，比如悬浮或双行。

## v0.0.11

2026-12-04 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.11)

这一版包含 v0.0.8–v0.0.10 的全部内容，那几个版本没有单独发布。

- **备份与还原**：把设置、快捷键、预设和书签导出成一个文件。
- **英文界面**：中英文随时切换。
- **快捷键**：四套方案（Iris、mpv、PotPlayer、IINA），能搜索、改键、导入导出。
- **鼠标和手势**可以自定义。
- **更细的声音和画面设置**：字幕样式、音效均衡、画面均衡，媒体信息里显示 HDR。
- **播放列表**：导入导出 m3u，队列在重启后保留。
- **时间标记**可以导出；命令面板能跳到章节和标记，支持拼音搜索。
- 照片幻灯片、跳到指定时间。
- 设置里可以搜索。

## v0.0.7

2026-12-02 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.7)

- **设为默认播放器**：关联文件类型，双击直接用 Iris 打开。

## 更早的版本

v0.0.2 到 v0.0.6 打好了基础：播放视频、音频和照片，macOS 与 Windows 安装包，沙箱插件，以及应用内更新。发布记录见 [GitHub Releases](https://github.com/Alpenl/iris/releases)。

从 v0.0.6 或更早的版本升级，需要手动下载安装一次，之后就能自动更新了。
