# DSH persistent mode plugins

参考仓库（原始 idea / 规则来源）：
- i-have-adhd：https://github.com/ayghri/i-have-adhd
- vibe-learning：https://github.com/Tasihi89/vibe-learning

Two independent DeepSeek Harness plugins that keep an output mode resident in the composer as a chip. Activate with a slash command; delete the chip (click, or press Delete/Backspace while it is focused) or run `/<command> off` to exit.

## 中文阅读模式 / Chinese reading mode

本仓库同时提供中文说明。若你使用中文阅读，请按下面顺序查看：

1. 先看上面的参考仓库链接，了解两个模式的原始出处。
2. 看 `Plugins` 段：两个插件分别是 `/i-have-adhd`（让回复更行动导向）和 `/vibe-learning`（边讲边画图）。
3. 看 `How they work` 段：它们都用一条宿主命令开启，用输入框里的 chip 常驻显示，删掉 chip 或运行 `/<command> off` 关闭。
4. 看 `Install` 段：每个 `dsh-*` 目录是一个可直接安装的 bundle。

简体中文要点：
- `/i-have-adhd`：开启后，回复先给动作、步骤编号、结尾只留下一步，适合需要快速执行的阅读方式。
- `/vibe-learning`：开启后，解释概念时先给一句结论，再用 ASCII/Unicode 图画出模型；过程类知识分 3–7 页推进。
- 输入框 chip 就是模式状态；删掉 chip 等于关闭该模式。
- 两个模式互不依赖，可同时开启，状态随会话日志保存。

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
