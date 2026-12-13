# DSH persistent mode plugins

Two independent DeepSeek Harness plugins that keep an output mode resident in the composer as a chip. Activate with a slash command; delete the chip (click, or press Delete/Backspace while it is focused) or run `/<command> off` to exit.

## Plugins

- `dsh-i-have-adhd/` — `/i-have-adhd`: ADHD-friendly response shape.
- `dsh-vibe-learning/` — `/vibe-learning`: explain by drawing a model with text-first answers and ASCII/Unicode diagrams.

## How they work

Each plugin registers:

1. A host command: bare command turns the mode on, `off` turns it off.
2. A session projection folding `command/run` and `command/done` into `{ active }`, so the mode survives resume/fork/reload without plugin-owned state or new event types.
3. A system-prompt section with the mode rules, injected only while active.
4. A composer chip in `conversation.input.left` driven by that projection.

## Install

Each top-level `dsh-*` directory is a bundle. Install it from the DeepSeek Harness profile, for example:

```text
plugin_manager install_bundle target=<absolute path>/dsh-i-have-adhd
plugin_manager install_bundle target=<absolute path>/dsh-vibe-learning
```

## Verify

Run `node test.mjs` inside each plugin directory. Both plugin bundles are plain JavaScript; no build step is required.
