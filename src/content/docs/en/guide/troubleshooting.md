---
title: Troubleshooting
description: What to do when Iris won't open, there's no sound, the picture or interface looks wrong, or an update fails, and what to include in a report.
iris: 0.0.35
---

## Try these first

1. Click Check Updates in Settings → About to make sure you have the latest version.
2. Quit Iris, open it again and try the same file.
3. Try another file. Is it every file, or just this one?

## Iris won't open

The installers aren't signed yet, so your system blocks the first launch. See [First launch](/iris-website/en/guide/install/#first-launch).

## Garbled, green or stuttering picture

This is usually hardware decoding. In Settings → Playback → Video, set Hardware Decoding to Software and open the same file again. If that fixes it, please send us the file's media info (press <kbd>I</kbd>) and your graphics card model.

## Dolby Vision video looks purple or green

This is a known problem. The mpv renderer Iris uses today doesn't support some Dolby Vision video. The fix depends on the next stable mpv release; follow it in [this discussion](https://github.com/Alpenl/iris/discussions/236). If the same film has an HDR10 or SDR version, use that for now.

## No sound

1. Press <kbd>M</kbd> to make sure it isn't muted, and check the volume.
2. Click the audio button on the controls and check the track and the output device.
3. In Settings → Subtitles & Audio → Audio, set Audio Channels back to Auto Safe and Audio EQ Preset back to its default.

## Subtitles don't show

Press <kbd>V</kbd> in case they're hidden, and <kbd>J</kbd> to try another track. If an external file didn't load by itself, check that it's in the same folder as the video with a matching name, or drag it into the window.

## The interface is a mess, or the title bar is gone

Press <kbd>⌘</kbd><kbd>⌥</kbd><kbd>⇧</kbd><kbd>R</kbd> (<kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>R</kbd> on Windows) to restore the default look. If only the title bar is missing, you're probably in the frameless window: press <kbd>⌘</kbd><kbd>⇧</kbd><kbd>B</kbd> / <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>B</kbd> to switch back.

## Keys do nothing

- Single-letter shortcuts are off while the cursor is in a text field. Press <kbd>Esc</kbd> to leave it.
- Check which scheme is selected in Settings → Shortcuts. The same action has different keys in each.
- Choose Modified on the Shortcuts page to see whether you changed the key.

## Settings aren't saved

Iris says which file it couldn't write. Check free space and folder permissions, then click Retry Save.

If it says writes are paused, Iris couldn't read that file and stopped writing so it wouldn't overwrite it. Copy the file from the [data folder](/iris-website/en/guide/privacy/#where-files-are) first, then fix or move it and restart Iris.

## WebDAV won't connect

The card above the folder list gives the reason. The usual ones:

- Wrong user name or password: click Update Password.
- Wrong address: many NAS boxes need a port and a path, such as `https://nas.local:5006/dav`.
- The service is off: turn on WebDAV in the NAS settings first.

## You need a proxy

Iris uses your system proxy, and also reads the `HTTPS_PROXY`, `HTTP_PROXY`, `ALL_PROXY` and `NO_PROXY` environment variables. It has no proxy setting of its own. A change to the system proxy is picked up within about 15 seconds; after changing environment variables, restart Iris.

## A plugin doesn't work

Open the plugin in Settings → Plugins → Installed:

- If the API is incompatible, update the plugin or update Iris.
- If it shows Error, expand Runtime Diagnostics, click Copy Report and send it to the plugin's own repository. Community plugins are looked after by their authors.

## An update fails

Click Retry Download in Settings → About. If it still fails, download the installer from [GitHub Releases](https://github.com/Alpenl/iris/releases/latest) and install over the old version. Your settings and history stay. v0.0.6 and earlier can't update themselves, so install once by hand.

## Report a problem

If none of this helps, [open an issue on GitHub](https://github.com/Alpenl/iris/issues/new/choose) with:

- your Iris version (Settings → About) and system version;
- the steps that cause it, what you expected and what happened;
- a screenshot of the media info panel (<kbd>I</kbd>), above all for playback problems;
- the log. Settings → General → Data & Backup shows its location under Config & Log Paths.

Sensitive values are removed before anything is logged, but file names may remain. Look through it before you post it.
