---
title: View photos
description: Zoom, pan, rotate, the filmstrip, slideshows, EXIF, wide-gamut color and remote photos.
iris: 0.0.35
---

Open a photo or a whole folder, then move through it with the arrow keys. Photos and videos can share a folder; the sidebar can filter by type.

## Browse

![Viewing a photo, with the filmstrip at the bottom and photo details on the left](../../../../assets/shots/photos-en.webp)

| Action | Key or mouse |
|---|---|
| Previous / next | <kbd>←</kbd> <kbd>→</kbd> |
| Zoom in / out | Scroll, pinch on a trackpad, or <kbd>=</kbd> <kbd>-</kbd> |
| Move around | Drag when zoomed in |
| Switch between fit and 1:1 | <kbd>Space</kbd> or double-click |
| Fit to window | <kbd>0</kbd> |
| Rotate 90° | <kbd>R</kbd> / <kbd>Shift</kbd><kbd>R</kbd> |
| Flip horizontally / vertically | <kbd>H</kbd> / <kbd>Shift</kbd><kbd>H</kbd> |
| Show or hide the filmstrip | <kbd>G</kbd> |
| Start / pause a slideshow | <kbd>P</kbd> |
| Photo info | <kbd>I</kbd> |
| Favorite | <kbd>S</kbd> |

Zoom is centered on the pointer. Rotating and flipping change only what you see, never the file.

## Slideshow

Each photo stays for 3, 5 or 10 seconds. Choose under More on the controls; the default is 5.

## Photo info

Press <kbd>I</kbd> for the size, color space, camera, lens, exposure and date taken, read from EXIF.

## Color

Iris reads the ICC profile embedded in a photo and shows wide-gamut photos correctly for your display. HEIC photos are turned the right way up.

## Remote photos

Photos on WebDAV or behind a link aren't downloaded whole just to read their details: Iris reads the first 256 KiB, then fetches more pieces only if it needs them.

## Change the defaults

Settings → Playback → Photo View sets whether photos open fitted or at 1:1, whether double-click toggles 1:1 or fullscreen, and whether the filmstrip shows by default.
