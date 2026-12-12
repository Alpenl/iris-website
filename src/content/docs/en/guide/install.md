---
title: Install Iris
description: Download Iris, and open the unsigned installer for the first time.
iris: 0.0.35
---

Iris runs on macOS (Apple Silicon and Intel) and Windows (x86_64). Linux is not supported yet.

## Download

Get the installer for your platform from [GitHub Releases](https://github.com/Alpenl/iris/releases/latest):

| Platform | File |
|---|---|
| macOS Apple Silicon | `Iris-<version>-macos-arm64.dmg` or `.zip` |
| macOS Intel | `Iris-<version>-macos-x86_64.dmg` or `.zip` |
| Windows | `Iris-<version>-windows-x86_64-setup.exe` (installer) or `.zip` (portable, just unzip and run) |

You don't need the other files to use Iris:

- Files with `corresponding-source` in the name are source archives for license compliance.
- `Iris-<old>-to-<new>-….delta.zip` files are incremental updates, and `latest.json` with `latest.json.sig` is the signed update manifest. Iris's in-app updater uses them on its own.

## First launch

The installers are **not signed or notarized** yet, so your OS blocks the first launch.

- **macOS**: drag Iris into Applications and open it. When macOS says it can't verify the developer, go to System Settings → Privacy & Security, find the message about Iris near the bottom, and click Open Anyway.
- **Windows**: if SmartScreen appears when you run the installer, click More info, then Run anyway.

Only download from the GitHub Releases page above. An installer from anywhere else may have been changed.

## Where your data lives

Iris never writes to your local or remote media. Settings, watch history and plugin data are kept in the platform's application data directory:

| Platform | Data | Credentials | Log |
|---|---|---|---|
| macOS | `~/Library/Application Support/Iris/` | Keychain | `~/Library/Logs/Iris/iris.log` |
| Windows | `%APPDATA%\Iris\` | Credential Manager | `%LOCALAPPDATA%\Iris\iris.log` |

## Updates

By default Iris checks for new versions in the background, downloads them and asks you to restart to install. To stop automatic downloads, choose Notify Only or Off in Settings → About. For what changed in each release, see [What each release added](/iris-website/en/guide/whats-new/).

Once Iris is installed, continue with [Getting started](/iris-website/en/guide/getting-started/).

## Build from source

You need Rust 1.100.0 (the repository's `rust-toolchain.toml` makes rustup install it) and libmpv. On macOS, run `brew install mpv`. For Windows, see the [iris README](https://github.com/Alpenl/iris#build-from-source).

```bash
git clone --branch v0.0.35 https://github.com/Alpenl/iris.git
cd iris
cargo build --release
./target/release/iris
```

A build linked against Homebrew's libmpv is for your own use only. Don't redistribute it.
