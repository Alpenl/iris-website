---
title: Shortcuts and mouse
description: The full table for all four shortcut schemes, how to rebind keys, and what the mouse, wheel and trackpad do.
iris: 0.0.35
tableOfContents:
  maxHeadingLevel: 3
---

## Pick a scheme and rebind keys

![Settings → Shortcuts](../../../../assets/shots/set-shortcuts-en.webp)

Choose a scheme in Settings → Shortcuts: **Iris Default**, **mpv Classic**, **PotPlayer** or **IINA**.

To change one key, find the action, click its key and press the new combination. If it clashes with another action, Iris says which one and lets you override it or go to it. Unbind removes the key; Reset brings back the scheme's default.

You can search by action name or by the key itself, such as `⌘P`. Plugin commands can be bound here too. The whole keymap can be exported as JSON and imported on another computer.

## Fixed keys

These are the same in every scheme and can't be changed:

| Action | macOS | Windows |
|---|---|---|
| Command palette | <kbd>⌘</kbd><kbd>⇧</kbd><kbd>P</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>P</kbd> |
| Media info | <kbd>⌘</kbd><kbd>I</kbd> | <kbd>Ctrl</kbd><kbd>I</kbd> |
| Restore the default look | <kbd>⌘</kbd><kbd>⌥</kbd><kbd>⇧</kbd><kbd>R</kbd> | <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>R</kbd> |
| Close the top layer, then leave fullscreen | <kbd>Esc</kbd> | <kbd>Esc</kbd> |

## All shortcuts

<kbd>Mod</kbd> is <kbd>⌘</kbd> on macOS and <kbd>Ctrl</kbd> on Windows. <kbd>Alt</kbd> is <kbd>⌥</kbd> on macOS. Playback keys work while video or audio is open, photo keys while a photo is open.

### Playback and seeking

| Action | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| Play / Pause | <kbd>Space</kbd> | <kbd>Space</kbd> | <kbd>Space</kbd> | <kbd>Space</kbd> |
| Seek Backward | <kbd>←</kbd> | <kbd>←</kbd> | <kbd>←</kbd> | <kbd>←</kbd> |
| Seek Forward | <kbd>→</kbd> | <kbd>→</kbd> | <kbd>→</kbd> | <kbd>→</kbd> |
| Large Seek Backward | <kbd>Shift</kbd><kbd>←</kbd> | <kbd>↓</kbd> | <kbd>Alt</kbd><kbd>←</kbd> | <kbd>Shift</kbd><kbd>←</kbd> |
| Large Seek Forward | <kbd>Shift</kbd><kbd>→</kbd> | <kbd>↑</kbd> | <kbd>Alt</kbd><kbd>→</kbd> | <kbd>Shift</kbd><kbd>→</kbd> |
| Previous Frame | <kbd>,</kbd> | <kbd>,</kbd> | <kbd>D</kbd> | <kbd>,</kbd> |
| Next Frame | <kbd>.</kbd> | <kbd>.</kbd> | <kbd>F</kbd> | <kbd>.</kbd> |
| Decrease Speed | <kbd>&#91;</kbd> | <kbd>&#91;</kbd> | <kbd>X</kbd> | <kbd>&#91;</kbd> |
| Increase Speed | <kbd>&#93;</kbd> | <kbd>&#93;</kbd> | <kbd>C</kbd> | <kbd>&#93;</kbd> |
| Reset Speed (1.0×) | <kbd>Backspace</kbd> | <kbd>Backspace</kbd> | <kbd>Z</kbd> | <kbd>Backspace</kbd> |
| Toggle Loop | <kbd>L</kbd> | <kbd>Shift</kbd><kbd>L</kbd> | <kbd>Alt</kbd><kbd>L</kbd> | <kbd>Mod</kbd><kbd>L</kbd> |
| Cycle Playback Loop Mode | <kbd>Shift</kbd><kbd>L</kbd> | <kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Shift</kbd><kbd>L</kbd> | <kbd>Shift</kbd><kbd>L</kbd> |
| Set / Clear A-B Loop | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>L</kbd> |
| Clear A-B Loop | <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd> | <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd> |
| Previous Chapter | <kbd>Shift</kbd><kbd>&#91;</kbd> | <kbd>Page Up</kbd> | <kbd>Shift</kbd><kbd>Page Up</kbd> | <kbd>Shift</kbd><kbd>&#91;</kbd> |
| Next Chapter | <kbd>Shift</kbd><kbd>&#93;</kbd> | <kbd>Page Down</kbd> | <kbd>Shift</kbd><kbd>Page Down</kbd> | <kbd>Shift</kbd><kbd>&#93;</kbd> |
| Jump to Time… | <kbd>Mod</kbd><kbd>G</kbd> | <kbd>Mod</kbd><kbd>G</kbd> | <kbd>G</kbd> | <kbd>Mod</kbd><kbd>G</kbd> |
| Add Time Marker | <kbd>Shift</kbd><kbd>M</kbd> | <kbd>Shift</kbd><kbd>M</kbd> | <kbd>Shift</kbd><kbd>M</kbd> | <kbd>Shift</kbd><kbd>M</kbd> |
| Previous Time Marker | <kbd>Alt</kbd><kbd>&#91;</kbd> | <kbd>Alt</kbd><kbd>&#91;</kbd> | <kbd>Alt</kbd><kbd>&#91;</kbd> | <kbd>Alt</kbd><kbd>&#91;</kbd> |
| Next Time Marker | <kbd>Alt</kbd><kbd>&#93;</kbd> | <kbd>Alt</kbd><kbd>&#93;</kbd> | <kbd>Alt</kbd><kbd>&#93;</kbd> | <kbd>Alt</kbd><kbd>&#93;</kbd> |

### Audio and subtitles

| Action | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| Volume Up | <kbd>↑</kbd> | <kbd>0</kbd> | <kbd>↑</kbd> | <kbd>↑</kbd> |
| Volume Down | <kbd>↓</kbd> | <kbd>9</kbd> | <kbd>↓</kbd> | <kbd>↓</kbd> |
| Mute / Unmute | <kbd>M</kbd> | <kbd>M</kbd> | <kbd>M</kbd> | <kbd>M</kbd> |
| Show / Hide Subtitles | <kbd>V</kbd> | <kbd>V</kbd> | <kbd>Alt</kbd><kbd>H</kbd> | <kbd>V</kbd> |
| Cycle Subtitle Track | <kbd>J</kbd> | <kbd>J</kbd> | <kbd>L</kbd> | <kbd>Shift</kbd><kbd>S</kbd> |
| Previous Subtitle Line | <kbd>Shift</kbd><kbd>,</kbd> | <kbd>Ctrl</kbd><kbd>←</kbd> | <kbd>Shift</kbd><kbd>,</kbd> | <kbd>Shift</kbd><kbd>,</kbd> |
| Next Subtitle Line | <kbd>Shift</kbd><kbd>.</kbd> | <kbd>Ctrl</kbd><kbd>→</kbd> | <kbd>Shift</kbd><kbd>.</kbd> | <kbd>Shift</kbd><kbd>.</kbd> |
| Subtitle Earlier (-0.1s) | <kbd>Z</kbd> | <kbd>Z</kbd> | <kbd>,</kbd> | <kbd>Z</kbd> |
| Subtitle Later (+0.1s) | <kbd>X</kbd> | <kbd>X</kbd> | <kbd>.</kbd> | <kbd>X</kbd> |
| Reset Subtitle Delay | <kbd>Shift</kbd><kbd>Z</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>Z</kbd> | <kbd>/</kbd> | <kbd>Shift</kbd><kbd>Z</kbd> |
| Cycle Audio Track | <kbd>A</kbd> | <kbd>3</kbd> | <kbd>A</kbd> | <kbd>A</kbd> |
| Audio Earlier (-0.05s) | <kbd>Alt</kbd><kbd>Z</kbd> | <kbd>Ctrl</kbd><kbd>-</kbd> | <kbd>Alt</kbd><kbd>,</kbd> | <kbd>Alt</kbd><kbd>Z</kbd> |
| Audio Later (+0.05s) | <kbd>Alt</kbd><kbd>X</kbd> | <kbd>Ctrl</kbd><kbd>=</kbd> | <kbd>Alt</kbd><kbd>.</kbd> | <kbd>Alt</kbd><kbd>X</kbd> |
| Reset Audio Delay | <kbd>Alt</kbd><kbd>Shift</kbd><kbd>Z</kbd> | <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>0</kbd> | <kbd>Alt</kbd><kbd>/</kbd> | <kbd>Alt</kbd><kbd>Shift</kbd><kbd>Z</kbd> |
| Load External Subtitle… | <kbd>Mod</kbd><kbd>Alt</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Alt</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Alt</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Alt</kbd><kbd>O</kbd> |

### Picture

| Action | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| Cycle Aspect Ratio | <kbd>C</kbd> | <kbd>Shift</kbd><kbd>A</kbd> | <kbd>F6</kbd> | <kbd>C</kbd> |
| Rotate 90° CW | <kbd>R</kbd> | <kbd>Alt</kbd><kbd>→</kbd> | <kbd>Alt</kbd><kbd>K</kbd> | <kbd>R</kbd> |
| Rotate 90° CCW | <kbd>Shift</kbd><kbd>R</kbd> | <kbd>Alt</kbd><kbd>←</kbd> | <kbd>Alt</kbd><kbd>J</kbd> | <kbd>Shift</kbd><kbd>R</kbd> |
| Flip Horizontally | <kbd>H</kbd> | <kbd>Alt</kbd><kbd>H</kbd> | <kbd>Alt</kbd><kbd>M</kbd> | <kbd>H</kbd> |
| Flip Vertically | <kbd>Shift</kbd><kbd>H</kbd> | <kbd>Alt</kbd><kbd>V</kbd> | <kbd>Alt</kbd><kbd>V</kbd> | <kbd>Shift</kbd><kbd>H</kbd> |

### Photos

| Action | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| Previous Photo | <kbd>←</kbd> | <kbd>←</kbd> | <kbd>←</kbd> | <kbd>←</kbd> |
| Next Photo | <kbd>→</kbd> | <kbd>→</kbd> | <kbd>→</kbd> | <kbd>→</kbd> |
| Toggle 1:1 Actual Size | <kbd>Space</kbd> | <kbd>1</kbd> | <kbd>Space</kbd> | <kbd>Space</kbd> |
| Fit to Window | <kbd>0</kbd> | <kbd>Alt</kbd><kbd>0</kbd> | <kbd>0</kbd> | <kbd>0</kbd> |
| Zoom In | <kbd>=</kbd> | <kbd>=</kbd> | <kbd>=</kbd> | <kbd>=</kbd> |
| Zoom Out | <kbd>-</kbd> | <kbd>-</kbd> | <kbd>-</kbd> | <kbd>-</kbd> |
| Show / Hide Filmstrip | <kbd>G</kbd> | <kbd>G</kbd> | <kbd>G</kbd> | <kbd>G</kbd> |
| Start / Pause Slideshow | <kbd>P</kbd> | <kbd>P</kbd> | <kbd>P</kbd> | <kbd>P</kbd> |

### Files and library

| Action | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| Previous Media | <kbd>Page Up</kbd> | <kbd>Shift</kbd><kbd>,</kbd> | <kbd>Page Up</kbd> | <kbd>Mod</kbd><kbd>←</kbd> |
| Next Media | <kbd>Page Down</kbd> | <kbd>Shift</kbd><kbd>.</kbd> | <kbd>Page Down</kbd> | <kbd>Mod</kbd><kbd>→</kbd> |
| Open File… | <kbd>Mod</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>O</kbd> | <kbd>F3</kbd> | <kbd>Mod</kbd><kbd>O</kbd> |
| Open Folder… | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>O</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>O</kbd> |
| Open Network Stream… | <kbd>Mod</kbd><kbd>U</kbd> | <kbd>Mod</kbd><kbd>U</kbd> | <kbd>Mod</kbd><kbd>U</kbd> | <kbd>Mod</kbd><kbd>U</kbd> |
| Refresh Folder | <kbd>Mod</kbd><kbd>R</kbd> | <kbd>Mod</kbd><kbd>R</kbd> | <kbd>Mod</kbd><kbd>R</kbd> | <kbd>Mod</kbd><kbd>R</kbd> |
| Search Folder | <kbd>Mod</kbd><kbd>F</kbd> | <kbd>Mod</kbd><kbd>F</kbd> | <kbd>Mod</kbd><kbd>F</kbd> | <kbd>Mod</kbd><kbd>F</kbd> |
| Favorite / Unfavorite | <kbd>S</kbd> | <kbd>Shift</kbd><kbd>F</kbd> | <kbd>B</kbd> | <kbd>B</kbd> |
| Save Screenshot | <kbd>Mod</kbd><kbd>S</kbd> | <kbd>S</kbd> | <kbd>Mod</kbd><kbd>E</kbd> | <kbd>Mod</kbd><kbd>S</kbd> |

### Window and interface

| Action | Iris | mpv | PotPlayer | IINA |
|---|---|---|---|---|
| New Window | <kbd>Mod</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>N</kbd> |
| Toggle Sidebar | <kbd>Tab</kbd> | <kbd>Tab</kbd> | <kbd>F7</kbd> | <kbd>Tab</kbd> |
| Toggle Fullscreen | <kbd>F</kbd> | <kbd>F</kbd> | <kbd>Enter</kbd> | <kbd>F</kbd> |
| Increase Interface Size | <kbd>Mod</kbd><kbd>=</kbd> | — | <kbd>Mod</kbd><kbd>=</kbd> | <kbd>Mod</kbd><kbd>=</kbd> |
| Decrease Interface Size | <kbd>Mod</kbd><kbd>-</kbd> | — | <kbd>Mod</kbd><kbd>-</kbd> | <kbd>Mod</kbd><kbd>-</kbd> |
| Reset Interface Size | <kbd>Mod</kbd><kbd>0</kbd> | — | <kbd>Mod</kbd><kbd>0</kbd> | <kbd>Mod</kbd><kbd>0</kbd> |
| Cycle Window Size | <kbd>Enter</kbd> | <kbd>Enter</kbd> | <kbd>Alt</kbd><kbd>Enter</kbd> | <kbd>Enter</kbd> |
| Toggle Always on Top | <kbd>T</kbd> | <kbd>Shift</kbd><kbd>T</kbd> | <kbd>T</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>T</kbd> |
| Toggle Frameless Window | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>B</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>B</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>B</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>B</kbd> |
| Media Info | <kbd>I</kbd> | <kbd>I</kbd> | <kbd>Tab</kbd> | <kbd>I</kbd> |
| Command Palette | <kbd>Mod</kbd><kbd>P</kbd> | <kbd>Mod</kbd><kbd>P</kbd> | <kbd>Mod</kbd><kbd>P</kbd> | <kbd>Mod</kbd><kbd>P</kbd> |
| Settings… | <kbd>Mod</kbd><kbd>,</kbd> | <kbd>Mod</kbd><kbd>,</kbd> | <kbd>F5</kbd> | <kbd>Mod</kbd><kbd>,</kbd> |
| Cycle Workspace Preset | <kbd>Alt</kbd><kbd>W</kbd> | <kbd>Alt</kbd><kbd>W</kbd> | <kbd>Alt</kbd><kbd>W</kbd> | <kbd>Alt</kbd><kbd>W</kbd> |
| Toggle Privacy Mode | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>N</kbd> | <kbd>Mod</kbd><kbd>Shift</kbd><kbd>N</kbd> |
| Quit Iris | <kbd>Mod</kbd><kbd>Q</kbd> | <kbd>Q</kbd> | <kbd>Mod</kbd><kbd>Q</kbd> | <kbd>Mod</kbd><kbd>Q</kbd> |

## Mouse and trackpad

These are the defaults. Change them in Settings → Playback → Mouse & Gestures:

| Action | Video | Photo |
|---|---|---|
| Click | Play / pause | — |
| Double-click | Fullscreen | Toggle 1:1 |
| Scroll | Volume | Zoom |
| <kbd>⌘</kbd> / <kbd>Ctrl</kbd> + scroll | Zoom the picture | Zoom |
| <kbd>Shift</kbd> + scroll | Seek | — |
| Middle click | Fullscreen | Fullscreen |
| Side buttons | Previous / next | Previous / next |
| Right-click | Menu | Menu |

Double-click and middle click can also play or pause, mute, pin the window, open the command palette or open a file.
