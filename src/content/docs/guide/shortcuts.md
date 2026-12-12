---
title: 快捷键与鼠标
description: 四套快捷键方案的完整对照表，怎么改键，以及鼠标、滚轮和触控板的用法。
iris: 0.0.35
tableOfContents:
  maxHeadingLevel: 3
---

## 选方案和改键

![「设置 → 快捷键」](../../../assets/shots/set-shortcuts-zh.webp)

在「设置 → 快捷键」里选一套方案：**Iris 默认**、**mpv 经典**、**PotPlayer 风格**或 **IINA 风格**。

改单个键：找到那一项，点它的按键，按下新的组合。和别的操作冲突时，Iris 会告诉你撞了哪个，可以覆盖，也可以定位到那一项。「解绑」去掉按键，「重置」恢复方案默认。

可以搜动作名、拼音首字母或者按键本身（比如 `⌘P`）。插件的命令也在这里绑键。整套快捷键能导出成 JSON，在别的电脑上导入。

## 固定的键

下面几个在所有方案里都一样，也不能改：

| 操作 | macOS | Windows |
|---|---|---|
| 命令面板 | <kbd>⌘</kbd><kbd>⇧</kbd><kbd>P</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>P</kbd> |
| 媒体详情 | <kbd>⌘</kbd><kbd>I</kbd> | <kbd>Ctrl</kbd><kbd>I</kbd> |
| 恢复默认外观 | <kbd>⌘</kbd><kbd>⌥</kbd><kbd>⇧</kbd><kbd>R</kbd> | <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>R</kbd> |
| 关掉最上面一层，再退出全屏 | <kbd>Esc</kbd> | <kbd>Esc</kbd> |

## 完整对照表

表里的 <kbd>Mod</kbd> 在 macOS 上是 <kbd>⌘</kbd>，在 Windows 上是 <kbd>Ctrl</kbd>。<kbd>Alt</kbd> 在 macOS 上是 <kbd>⌥</kbd>。播放类的键只在播放视频或音频时有效，照片类的键在看照片时有效。

### 播放与进度

| 操作 | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| 播放 / 暂停 | <kbd>空格</kbd> | <kbd>空格</kbd> | <kbd>空格</kbd> | <kbd>空格</kbd> |
| 快退 | <kbd>←</kbd> | <kbd>←</kbd> | <kbd>←</kbd> | <kbd>←</kbd> |
| 快进 | <kbd>→</kbd> | <kbd>→</kbd> | <kbd>→</kbd> | <kbd>→</kbd> |
| 大幅快退 | <kbd>Shift</kbd><kbd>←</kbd> | <kbd>↓</kbd> | <kbd>Alt</kbd><kbd>←</kbd> | <kbd>Shift</kbd><kbd>←</kbd> |
| 大幅快进 | <kbd>Shift</kbd><kbd>→</kbd> | <kbd>↑</kbd> | <kbd>Alt</kbd><kbd>→</kbd> | <kbd>Shift</kbd><kbd>→</kbd> |
| 上一帧 | <kbd>,</kbd> | <kbd>,</kbd> | <kbd>D</kbd> | <kbd>,</kbd> |
| 下一帧 | <kbd>.</kbd> | <kbd>.</kbd> | <kbd>F</kbd> | <kbd>.</kbd> |
| 减速播放 | <kbd>&#91;</kbd> | <kbd>&#91;</kbd> | <kbd>X</kbd> | <kbd>&#91;</kbd> |
| 加速播放 | <kbd>&#93;</kbd> | <kbd>&#93;</kbd> | <kbd>C</kbd> | <kbd>&#93;</kbd> |
| 恢复原速 (1.0×) | <kbd>Backspace</kbd> | <kbd>Backspace</kbd> | <kbd>Z</kbd> | <kbd>Backspace</kbd> |
| 切换单曲循环 | <kbd>L</kbd> | <kbd>Shift</kbd><kbd>L</kbd> | <kbd>Alt</kbd><kbd>L</kbd> | <kbd>Mod</kbd><kbd>L</kbd> |
| 切换播放循环模式 | <kbd>Shift</kbd><kbd>L</kbd> | <kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Shift</kbd><kbd>L</kbd> | <kbd>Shift</kbd><kbd>L</kbd> |
| 设置 A / B 点或清除区间 | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>L</kbd> |
| 清除 A-B 循环 | <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd> |
| 上一章节 | <kbd>Shift</kbd><kbd>&#91;</kbd> | <kbd>Page Up</kbd> | <kbd>Shift</kbd><kbd>Page Up</kbd> | <kbd>Shift</kbd><kbd>&#91;</kbd> |
| 下一章节 | <kbd>Shift</kbd><kbd>&#93;</kbd> | <kbd>Page Down</kbd> | <kbd>Shift</kbd><kbd>Page Down</kbd> | <kbd>Shift</kbd><kbd>&#93;</kbd> |
| 跳转到指定时间… | <kbd>Mod</kbd><kbd>G</kbd> | <kbd>Mod</kbd><kbd>G</kbd> | <kbd>G</kbd> | <kbd>Mod</kbd><kbd>G</kbd> |
| 在当前时间添加标记 | <kbd>Shift</kbd><kbd>M</kbd> | <kbd>Shift</kbd><kbd>M</kbd> | <kbd>Shift</kbd><kbd>M</kbd> | <kbd>Shift</kbd><kbd>M</kbd> |
| 上一个时间标记 | <kbd>Alt</kbd><kbd>&#91;</kbd> | <kbd>Alt</kbd><kbd>&#91;</kbd> | <kbd>Alt</kbd><kbd>&#91;</kbd> | <kbd>Alt</kbd><kbd>&#91;</kbd> |
| 下一个时间标记 | <kbd>Alt</kbd><kbd>&#93;</kbd> | <kbd>Alt</kbd><kbd>&#93;</kbd> | <kbd>Alt</kbd><kbd>&#93;</kbd> | <kbd>Alt</kbd><kbd>&#93;</kbd> |

### 音频与字幕

| 操作 | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| 增大音量 | <kbd>↑</kbd> | <kbd>0</kbd> | <kbd>↑</kbd> | <kbd>↑</kbd> |
| 减小音量 | <kbd>↓</kbd> | <kbd>9</kbd> | <kbd>↓</kbd> | <kbd>↓</kbd> |
| 静音 / 取消静音 | <kbd>M</kbd> | <kbd>M</kbd> | <kbd>M</kbd> | <kbd>M</kbd> |
| 显示 / 隐藏字幕 | <kbd>V</kbd> | <kbd>V</kbd> | <kbd>Alt</kbd><kbd>H</kbd> | <kbd>V</kbd> |
| 切换字幕轨道 | <kbd>J</kbd> | <kbd>J</kbd> | <kbd>L</kbd> | <kbd>Shift</kbd><kbd>S</kbd> |
| 跳到上一句字幕 | <kbd>Shift</kbd><kbd>,</kbd> | <kbd>Ctrl</kbd><kbd>←</kbd> | <kbd>Shift</kbd><kbd>,</kbd> | <kbd>Shift</kbd><kbd>,</kbd> |
| 跳到下一句字幕 | <kbd>Shift</kbd><kbd>.</kbd> | <kbd>Ctrl</kbd><kbd>→</kbd> | <kbd>Shift</kbd><kbd>.</kbd> | <kbd>Shift</kbd><kbd>.</kbd> |
| 字幕提前 (-0.1s) | <kbd>Z</kbd> | <kbd>Z</kbd> | <kbd>,</kbd> | <kbd>Z</kbd> |
| 字幕延后 (+0.1s) | <kbd>X</kbd> | <kbd>X</kbd> | <kbd>.</kbd> | <kbd>X</kbd> |
| 重置字幕偏移 | <kbd>Shift</kbd><kbd>Z</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>Z</kbd> | <kbd>/</kbd> | <kbd>Shift</kbd><kbd>Z</kbd> |
| 切换音轨 | <kbd>A</kbd> | <kbd>3</kbd> | <kbd>A</kbd> | <kbd>A</kbd> |
| 音频提前 (-0.05s) | <kbd>Alt</kbd><kbd>Z</kbd> | <kbd>Ctrl</kbd><kbd>-</kbd> | <kbd>Alt</kbd><kbd>,</kbd> | <kbd>Alt</kbd><kbd>Z</kbd> |
| 音频延后 (+0.05s) | <kbd>Alt</kbd><kbd>X</kbd> | <kbd>Ctrl</kbd><kbd>=</kbd> | <kbd>Alt</kbd><kbd>.</kbd> | <kbd>Alt</kbd><kbd>X</kbd> |
| 重置音画同步 | <kbd>Alt</kbd><kbd>Shift</kbd><kbd>Z</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>0</kbd> | <kbd>Alt</kbd><kbd>/</kbd> | <kbd>Alt</kbd><kbd>Shift</kbd><kbd>Z</kbd> |
| 加载外挂字幕… | <kbd>Mod</kbd><kbd>Alt</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Alt</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Alt</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Alt</kbd><kbd>O</kbd> |

### 画面

| 操作 | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| 切换画面比例 | <kbd>C</kbd> | <kbd>Shift</kbd><kbd>A</kbd> | <kbd>F6</kbd> | <kbd>C</kbd> |
| 顺时针旋转 90° | <kbd>R</kbd> | <kbd>Alt</kbd><kbd>→</kbd> | <kbd>Alt</kbd><kbd>K</kbd> | <kbd>R</kbd> |
| 逆时针旋转 90° | <kbd>Shift</kbd><kbd>R</kbd> | <kbd>Alt</kbd><kbd>←</kbd> | <kbd>Alt</kbd><kbd>J</kbd> | <kbd>Shift</kbd><kbd>R</kbd> |
| 水平镜像翻转 | <kbd>H</kbd> | <kbd>Alt</kbd><kbd>H</kbd> | <kbd>Alt</kbd><kbd>M</kbd> | <kbd>H</kbd> |
| 垂直镜像翻转 | <kbd>Shift</kbd><kbd>H</kbd> | <kbd>Alt</kbd><kbd>V</kbd> | <kbd>Alt</kbd><kbd>V</kbd> | <kbd>Shift</kbd><kbd>H</kbd> |

### 照片

| 操作 | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| 上一张照片 | <kbd>←</kbd> | <kbd>←</kbd> | <kbd>←</kbd> | <kbd>←</kbd> |
| 下一张照片 | <kbd>→</kbd> | <kbd>→</kbd> | <kbd>→</kbd> | <kbd>→</kbd> |
| 切换 1:1 原始尺寸 | <kbd>空格</kbd> | <kbd>1</kbd> | <kbd>空格</kbd> | <kbd>空格</kbd> |
| 适应窗口大小 | <kbd>0</kbd> | <kbd>Alt</kbd><kbd>0</kbd> | <kbd>0</kbd> | <kbd>0</kbd> |
| 放大画面 | <kbd>=</kbd> | <kbd>=</kbd> | <kbd>=</kbd> | <kbd>=</kbd> |
| 缩小画面 | <kbd>-</kbd> | <kbd>-</kbd> | <kbd>-</kbd> | <kbd>-</kbd> |
| 显示 / 隐藏缩略图条 | <kbd>G</kbd> | <kbd>G</kbd> | <kbd>G</kbd> | <kbd>G</kbd> |
| 开始 / 暂停照片幻灯片 | <kbd>P</kbd> | <kbd>P</kbd> | <kbd>P</kbd> | <kbd>P</kbd> |

### 列表与文件

| 操作 | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| 上一个媒体 | <kbd>Page Up</kbd> | <kbd>Shift</kbd><kbd>,</kbd> | <kbd>Page Up</kbd> | <kbd>Mod</kbd><kbd>←</kbd> |
| 下一个媒体 | <kbd>Page Down</kbd> | <kbd>Shift</kbd><kbd>.</kbd> | <kbd>Page Down</kbd> | <kbd>Mod</kbd><kbd>→</kbd> |
| 打开文件… | <kbd>Mod</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>O</kbd> | <kbd>F3</kbd> | <kbd>Mod</kbd><kbd>O</kbd> |
| 打开文件夹… | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>O</kbd> |
| 打开网络流… | <kbd>Mod</kbd><kbd>U</kbd> | <kbd>Mod</kbd><kbd>U</kbd> | <kbd>Mod</kbd><kbd>U</kbd> | <kbd>Mod</kbd><kbd>U</kbd> |
| 刷新目录 | <kbd>Mod</kbd><kbd>R</kbd> | <kbd>Mod</kbd><kbd>R</kbd> | <kbd>Mod</kbd><kbd>R</kbd> | <kbd>Mod</kbd><kbd>R</kbd> |
| 搜索目录 | <kbd>Mod</kbd><kbd>F</kbd> | <kbd>Mod</kbd><kbd>F</kbd> | <kbd>Mod</kbd><kbd>F</kbd> | <kbd>Mod</kbd><kbd>F</kbd> |
| 收藏 / 取消收藏 | <kbd>S</kbd> | <kbd>Shift</kbd><kbd>F</kbd> | <kbd>B</kbd> | <kbd>B</kbd> |
| 保存当前帧截图 | <kbd>Mod</kbd><kbd>S</kbd> | <kbd>S</kbd> | <kbd>Mod</kbd><kbd>E</kbd> | <kbd>Mod</kbd><kbd>S</kbd> |

### 窗口与界面

| 操作 | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| 新建窗口 | <kbd>Mod</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>N</kbd> |
| 展开 / 收起侧栏 | <kbd>Tab</kbd> | <kbd>Tab</kbd> | <kbd>F7</kbd> | <kbd>Tab</kbd> |
| 切换全屏 | <kbd>F</kbd> | <kbd>F</kbd> | <kbd>Enter</kbd> | <kbd>F</kbd> |
| 放大界面 | <kbd>Mod</kbd><kbd>=</kbd> | — | <kbd>Mod</kbd><kbd>=</kbd> | <kbd>Mod</kbd><kbd>=</kbd> |
| 缩小界面 | <kbd>Mod</kbd><kbd>-</kbd> | — | <kbd>Mod</kbd><kbd>-</kbd> | <kbd>Mod</kbd><kbd>-</kbd> |
| 恢复标准大小 | <kbd>Mod</kbd><kbd>0</kbd> | — | <kbd>Mod</kbd><kbd>0</kbd> | <kbd>Mod</kbd><kbd>0</kbd> |
| 循环切换窗口大小 | <kbd>Enter</kbd> | <kbd>Enter</kbd> | <kbd>Alt</kbd><kbd>Enter</kbd> | <kbd>Enter</kbd> |
| 切换窗口置顶 | <kbd>T</kbd> | <kbd>Shift</kbd><kbd>T</kbd> | <kbd>T</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>T</kbd> |
| 切换无边框窗口 | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>B</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>B</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>B</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>B</kbd> |
| 媒体详情 | <kbd>I</kbd> | <kbd>I</kbd> | <kbd>Tab</kbd> | <kbd>I</kbd> |
| 命令面板 | <kbd>Mod</kbd><kbd>P</kbd> | <kbd>Mod</kbd><kbd>P</kbd> | <kbd>Mod</kbd><kbd>P</kbd> | <kbd>Mod</kbd><kbd>P</kbd> |
| 打开设置… | <kbd>Mod</kbd><kbd>,</kbd> | <kbd>Mod</kbd><kbd>,</kbd> | <kbd>F5</kbd> | <kbd>Mod</kbd><kbd>,</kbd> |
| 循环切换工作区预设 | <kbd>Alt</kbd><kbd>W</kbd> | <kbd>Alt</kbd><kbd>W</kbd> | <kbd>Alt</kbd><kbd>W</kbd> | <kbd>Alt</kbd><kbd>W</kbd> |
| 切换隐私模式 | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>N</kbd> |
| 退出 Iris | <kbd>Mod</kbd><kbd>Q</kbd> | <kbd>Q</kbd> | <kbd>Mod</kbd><kbd>Q</kbd> | <kbd>Mod</kbd><kbd>Q</kbd> |

## 鼠标和触控板

默认是这样，都可以在「设置 → 播放 → 鼠标与手势」里改：

| 操作 | 视频 | 照片 |
|---|---|---|
| 单击 | 播放 / 暂停 | — |
| 双击 | 全屏 | 切换 1:1 |
| 滚轮 | 音量 | 缩放 |
| <kbd>⌘</kbd> / <kbd>Ctrl</kbd> + 滚轮 | 缩放画面 | 缩放 |
| <kbd>Shift</kbd> + 滚轮 | 快退 / 快进 | — |
| 中键 | 全屏 | 全屏 |
| 侧键 | 上一个 / 下一个 | 上一张 / 下一张 |
| 右键 | 菜单 | 菜单 |

双击和中键还可以设成播放暂停、静音、置顶、命令面板或打开文件。
