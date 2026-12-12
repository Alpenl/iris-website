---
title: 安装 Iris
description: 下载 Iris，以及首次打开未签名安装包的方法。
iris: 0.0.35
---

Iris 支持 macOS（Apple Silicon 和 Intel）与 Windows（x86_64）。暂不支持 Linux。

## 下载

到 [GitHub Releases](https://github.com/Alpenl/iris/releases/latest) 下载对应平台的安装包：

| 平台 | 文件 |
|---|---|
| macOS Apple Silicon | `Iris-<版本>-macos-arm64.dmg` 或 `.zip` |
| macOS Intel | `Iris-<版本>-macos-x86_64.dmg` 或 `.zip` |
| Windows | `Iris-<版本>-windows-x86_64-setup.exe`（安装程序）或 `.zip`（免安装，解压即用） |

其他文件普通用户不需要下载：

- 带 `corresponding-source` 的是对应源码包，用于许可证合规；
- `Iris-<旧版本>-to-<新版本>-….delta.zip` 是增量更新包，`latest.json` 和 `latest.json.sig` 是签名的更新清单，都由 Iris 的应用内更新自动使用。

## 首次打开

目前的安装包**没有签名，也没有公证**，系统会在首次打开时拦截。

- **macOS**：把 Iris 拖进「应用程序」后打开，系统提示无法验证开发者时，到「系统设置 → 隐私与安全性」，在页面下方找到 Iris 的提示，点「仍要打开」。
- **Windows**：运行安装程序时如果出现 SmartScreen 提示，点「更多信息」，再点「仍要运行」。

只从上面的 GitHub Releases 页面下载。其他来源的安装包无法确认是否被改过。

## 数据存放位置

Iris 不会改动你的本地或远程媒体文件。设置、播放记录和插件数据都放在系统的应用数据目录里：

| 平台 | 数据 | 凭据 | 日志 |
|---|---|---|---|
| macOS | `~/Library/Application Support/Iris/` | 钥匙串 | `~/Library/Logs/Iris/iris.log` |
| Windows | `%APPDATA%\Iris\` | 凭据管理器 | `%LOCALAPPDATA%\Iris\iris.log` |

## 更新

Iris 默认在后台检查并下载新版本，下载好后提示你重启安装。不想自动下载，到「设置 → 关于」里改成「仅提醒」或「关闭」。每个版本有什么变化，见[每个版本加了什么](/iris-website/guide/whats-new/)。

装好之后，从[快速上手](/iris-website/guide/getting-started/)开始。

## 从源码构建

需要 Rust 1.100.0（仓库里的 `rust-toolchain.toml` 会让 rustup 自动安装）和 libmpv。macOS 上用 `brew install mpv`；Windows 的做法见 [iris 仓库 README](https://github.com/Alpenl/iris#build-from-source)。

```bash
git clone --branch v0.0.35 https://github.com/Alpenl/iris.git
cd iris
cargo build --release
./target/release/iris
```

链接 Homebrew libmpv 的构建只能自己本地用，不能再分发。
