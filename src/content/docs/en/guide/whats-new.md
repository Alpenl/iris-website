---
title: What each release added
description: New features, improvements and notable fixes in every Iris release from v0.0.7 to v0.0.35.
iris: 0.0.35
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

A few lines per release on what changes for you. For the full technical list, see [GitHub Releases](https://github.com/Alpenl/iris/releases). For plugin API changes, see [Versions and changes](/iris-website/en/reference/versions/).

Iris checks for updates by itself. You can also check in Settings → About, or [download the installer](/iris-website/en/guide/install/) and install over the old version. Your settings and history stay.

## v0.0.35

2026-12-12 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.35)

This release keeps your data safer and fixes several interface problems.

**Queue and privacy**

- The queue and local playlists hold up to 10,000 items, and Iris tells you when a change can't be saved.
- Windows no longer overwrite each other's changes to the queue.
- Leaving [privacy mode](/iris-website/en/guide/privacy/#privacy-mode) brings back the queue you had before.

**Settings, backup and updates**

- If a settings file can't be read, Iris stops writing to it instead of overwriting it. After a failed save, click Retry Save.
- A failed import puts your original files back and says which part didn't work. Backups from v0.0.11 can be imported.
- On macOS, a failed update puts the previous version back.

**Playback and windows**

- The media info panel no longer overlaps the top buttons. Thanks to [loulounoa9527](https://github.com/loulounoa9527) for the report ([#245](https://github.com/Alpenl/iris/issues/245)).
- The blue always-on-top button on macOS now sits next to the red, yellow and green ones, and their symbols appear together.
- The controls fit at larger interface sizes.
- If something under Continue Watching needs a plugin you don't have, Iris offers to install it or remove the item.

## v0.0.34

2026-12-12 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.34)

- **Four interface sizes**: Small, Standard, Large and Extra large. Text, icons and buttons change together. Use <kbd>⌘</kbd> / <kbd>Ctrl</kbd> with <kbd>=</kbd> <kbd>-</kbd> <kbd>0</kbd>. See [Interface size](/iris-website/en/guide/appearance/#interface-size).
- The Windows icon fills its canvas, so it no longer looks small on the taskbar and desktop. Thanks to [ACKLITS](https://github.com/ACKLITS) for the report ([#241](https://github.com/Alpenl/iris/issues/241)).
- A batch of fixes for updates, WebDAV, HLS and privacy mode.

![The four interface sizes at the top of Settings → Appearance](../../../../assets/shots/set-appearance-en.webp)

## v0.0.33

2026-12-11 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.33)

- Switching to the frameless window fits it to the video once, removing the black bars.
- Updates install much faster on Windows.

## v0.0.32

2026-12-11 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.32)

- A title bar button switches between the standard and frameless window.
- Settings → About links to the repository, the plugins and the issue tracker.

## v0.0.31

2026-12-11 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.31)

- **Choose the window and the controls separately**: a standard or frameless window with bottom-bar, floating or dual-row controls. <kbd>⌘</kbd><kbd>⇧</kbd><kbd>B</kbd> / <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>B</kbd> toggles frameless. See [Window and controls](/iris-website/en/guide/appearance/#window-and-controls).
- Themes can only suggest a layout. Nothing changes until you click Apply.
- A plugin's buttons appear only while you play something from that plugin.

![Frameless window with floating controls](../../../../assets/shots/floating-en.webp)

## v0.0.30

2026-12-11 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.30)

- **Privacy mode** neither records nor shows what you played. Toggle it with <kbd>⌘</kbd><kbd>⇧</kbd><kbd>N</kbd> / <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>N</kbd>.
- **Seek bar preview**: rest the pointer on the seek bar to see that moment. Local videos get thumbnails in the sidebar.
- **WebDAV servers in the sidebar**: Iris tests the connection when you add one, and explains what to do if it fails. See [WebDAV storage](/iris-website/en/guide/sidebar/#webdav-storage).
- In narrow windows the sidebar becomes a drawer over the picture. Watched episodes are dimmed.
- Double-click and middle click can open a file.
- Developer mode for plugins works in release builds, and the community directory is open to every author.

## v0.0.29

2026-12-11 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.29)

- **A new sidebar** with two pages, Playlist and Browse, instead of four tabs. See [Sidebar](/iris-website/en/guide/sidebar/).
- Previous and Next stay within what you're playing, so looking around other folders doesn't interrupt it.

![The Browse page in the sidebar](../../../../assets/shots/browse-en.webp)

## v0.0.28

2026-12-10 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.28)

- Iris reopens faster after an update.
- A clear message when a plugin is too old.

## v0.0.27

2026-12-10 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.27)

- **Five playback modes**: Pause at End, Play Next, Repeat All, Repeat One and Shuffle, plus Pause After Current. See [When a file ends](/iris-website/en/guide/playback/#when-a-file-ends).
- Discover now uses the community plugin directory.

## v0.0.26

2026-12-10 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.26)

- **Several windows**: <kbd>⌘</kbd><kbd>N</kbd> / <kbd>Ctrl</kbd><kbd>N</kbd> opens another one, and each plays on its own.
- A preset can give the whole sidebar to one plugin.
- Online video from plugins starts faster.
- A blue always-on-top button on macOS, a slimmer title bar on Windows, and a new icon.

## v0.0.25

2026-12-09 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.25)

- Two list styles in the sidebar: large covers and compact rows.
- The sidebar's width follows the window.
- The controls appear as soon as the pointer reaches them and hide as soon as it leaves.

## v0.0.24

2026-12-08 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.24)

- Fixes a crash with long Chinese text, and makes Iris faster and steadier overall.

## v0.0.23

2026-12-08 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.23)

- **Workspace presets** switch a whole layout and playback settings in one step. Plugins can bring their own. See [Workspace presets](/iris-website/en/guide/appearance/#workspace-presets).

## v0.0.22

2026-12-08 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.22)

- The sidebar gets a search box, filters by type and keyboard selection.
- The controls give unused space to the seek bar and buttons.

## v0.0.21

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.21)

- Frameless windows have window buttons on both macOS and Windows.
- Fixes video lagging behind when the sidebar opens or closes.

## v0.0.20

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.20)

- Videos opened from plugins play right away, and the previous sound stops first.
- Fixes the background showing while resizing windows on Windows.

## v0.0.19

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.19)

- **Fine speed control**: a tap changes the speed by 0.01×, and holding the key speeds up the change.

## v0.0.18

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.18)

- **Smaller updates**: Iris downloads only what changed, about 85% less.
- A portable zip for Windows.

## v0.0.17

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.17)

- **Fit Window to Video**: the window takes the video's shape and keeps it while you resize.

## v0.0.16

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.16)

- Security hardening, and fixes for playing WebDAV folders and updating the portable Windows version.

## v0.0.15

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.15)

- Display fixes for menus, buttons and dividers.

## v0.0.14

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.14)

- **A minimal frameless look** where the picture fills the window.
- Reorganized settings, with Installed, Discover and Permissions pages for plugins.
- <kbd>Enter</kbd> cycles through window sizes.
- A shortcut that restores the default look if the interface ever gets into a mess.
- Window buttons and menus are the system's own, with Snap Layouts on Windows.

## v0.0.13

2026-12-05 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.13)

- Choose whether Iris reopens the last window or starts centered at the default size.
- Plugin lists load more as you reach the end.
- Fixes for fullscreen and the taskbar on Windows.

## v0.0.12

2026-12-04 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.12)

- Choose a style for the controls, such as floating or dual row.

## v0.0.11

2026-12-04 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.11)

This release includes everything from v0.0.8–v0.0.10, which weren't released separately.

- **Backup and restore** for settings, shortcuts, presets and bookmarks in one file.
- **English interface**, switchable at any time.
- **Shortcuts**: four schemes (Iris, mpv, PotPlayer, IINA) with search, rebinding, import and export.
- **Mouse and gestures** you can customize.
- **Finer sound and picture settings**: subtitle styles, audio and video equalizers, and HDR details in the media info.
- **Playlists**: import and export m3u, and a queue that survives a restart.
- **Time markers** can be exported, and the command palette jumps to chapters and markers.
- Photo slideshows, and jumping to a time.
- Search in Settings.

## v0.0.7

2026-12-02 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.7)

- **Default player**: associate file types and double-click to open them in Iris.

## Earlier releases

v0.0.2 to v0.0.6 laid the groundwork: playing video, audio and photos, installers for macOS and Windows, sandboxed plugins and in-app updates. See [GitHub Releases](https://github.com/Alpenl/iris/releases).

To upgrade from v0.0.6 or earlier, download and install once by hand. After that, Iris updates itself.
