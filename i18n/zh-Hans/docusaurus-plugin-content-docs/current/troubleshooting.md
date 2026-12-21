---
title: 网站上的 Video Controls Plus 无法使用时
sidebar_label: 故障排查
description: 扩展未在网站显示、按键无响应、账户连接失败或设置未生效时，请按现象逐项检查。
---

先在弹出面板中检查网站是否已暂停，然后重新加载网页。下面按现象列出原因和解决步骤。

## 网站上没有显示控制 {#the-controls-do-not-appear-on-a-site}

**原因：**网站已暂停、扩展未在此启用，或浮动控件已隐藏。

1. 在该网站打开弹出面板。
2. 如果显示“已暂停”，按“恢复”。
3. 如果显示“未启用”，按“在此网站启用”。
4. 重新加载页面。
5. 按 `Esc` 或 `Ctrl + Alt + H`，确认浮动控件并非隐藏。

如果页面没有标准 HTML5 视频，扩展就没有可控制的内容。[其他网站](/docs/platforms/other-sites)说明支持范围。

## 字母键或数字键没有反应 {#a-letter-or-digit-key-does-nothing}

**原因：**字母和数字键需要与 `Ctrl + Alt` 同时按。只有 `[`、`]`、`=`、`\`、`'`、`,`、`.` 和 `Esc` 可单独使用。

1. 与 `Ctrl + Alt` 一同按下，例如 `Ctrl + Alt + P`。
2. 若仍无反应，打开“设置”→“键盘快捷键”，确认该快捷键及其分区都已开启。

完整表格见[默认快捷键](/docs/keyboard-shortcuts/defaults)。

## 循环、音量增强、滤镜或截图不可用 {#loop-audio-boost-filters-or-screenshots-are-unavailable}

**原因：**这些功能需要先将扩展连接到账户，自动跳过也一样。书签键 `Ctrl + Alt + O` 无需账户，可保存到本地。

1. 打开“设置”→“账户与同步”。
2. 按“连接你的账户”，再在网站确认。

Chrome、Edge 和 Firefox 的步骤相同。详见[连接步骤及增加的功能](/docs/account-and-sync)。

## 连接标签页没有打开 {#the-connect-tab-did-not-open}

**原因：**浏览器未打开标签页，或你关闭了它。

1. 返回扩展。这里会显示“等待你连接……”和代码。
2. 按“重新打开页面”。

## 网站显示的代码不同 {#the-code-on-the-website-is-different}

**原因：**网页属于另一项连接请求，不是当前浏览器等待的请求。

1. 在网页中按“取消”。
2. 返回扩展，重新按“连接你的账户”。

两处代码不一致时，不要按“连接此浏览器”。

## 连接请求已过期 {#the-connect-request-ran-out-of-time}

**原因：**代码只在 10 分钟内有效。过期后，网页会显示“此请求已失效”，扩展会提示请求超时。

1. 返回扩展。
2. 按“重试”，并在 10 分钟内到网站确认。

## 尝试次数过多 {#too-many-attempts}

**原因：**扩展在短时间内发起了过多连接请求。

1. 等待几分钟。
2. 按“重试”。

## 已连接，但列表是空的 {#connected-but-your-lists-are-empty}

**原因：**你可能连接了与 16.0.0 之前不同的 Google 账户。旧云端数据已于 2026 年 10 月 4 日迁移，继续等待迁移不会让空账户出现数据。只保存在浏览器中的内容仍留在那里。

请确认网站登录的是原来的 Google 账户。如果确认无误但列表仍为空，请[联系团队](https://vcpeai.aoneahsan.com/contact)。[账户与同步](/docs/account-and-sync)说明账户保存什么。

## Firefox 提示上传或 AI 运行需要权限 {#on-firefox-an-upload-or-an-ai-run-says-firefox-needs-your-permission}

**原因：**Firefox 只有在你允许“网站内容”后，才会发送页面内容，包括上传的截图、保存到账户的文字稿和 AI 运行使用的字幕。首次使用时会请求。

1. Firefox 提示时选择允许。
2. 或在 Firefox 的附加组件权限中允许，然后重试。

## 速度最高只到 4x {#the-speed-stops-at-4x}

**原因：**滑块和 `[`、`]` 按键最高只到 4x。

1. 打开浮动控件，在自定义输入框中输入速度，最高 16x。
2. 或打开“设置”→“常规”，使用“自定义速度（0.1x - 16x）”输入框。

## 修改 Netflix 或 LinkedIn 开关后没有变化 {#a-netflix-or-linkedin-switch-changed-nothing}

**原因：**开关状态在重新加载页面后才会生效。

1. 在“设置”中修改开关。
2. 重新加载对应网站的页面。

Netflix 附加功能默认全部关闭，详见 [Netflix](/docs/platforms/netflix)。

## YouTube、Netflix 或 LinkedIn 设置标签页要求连接账户 {#the-youtube-netflix-or-linkedin-tab-in-settings-asks-you-to-connect}

**原因：**这些设置标签页需要连接账户；默认开启的 YouTube、LinkedIn 功能无需账户仍会运行，只是切换它们的标签页要求连接。

1. 在“账户与同步”标签页连接账户。
2. 再打开所需标签页。

## 浮动控件仍显示之前的语言 {#the-widget-still-shows-the-previous-language}

**原因：**你修改扩展“语言”设置时，视频页面已经打开。

重新加载视频页面，浮动控件就会读取“设置”中保存的语言选择。[更改语言](/docs/user-guide/display-and-widget)列出了支持的语言。

## 新按键被拒绝 {#a-new-key-is-refused}

**原因：**一个按键只能分配给一项快捷操作。

1. 阅读提示，它会指出占用按键的操作。
2. 按链接前往该操作。
3. 为它改键，或为当前操作选择其他按键。

详见[修改快捷键](/docs/keyboard-shortcuts/rebinding)。

## 另一台设备上的快捷键不同 {#your-shortcuts-are-different-on-another-device}

**原因：**连接账户后，另一台设备下次打开“设置”时才会获取你的按键。

1. 在该设备上连接扩展。
2. 打开“设置”。

## 仍有问题 {#still-stuck}

通过[联系页面](https://vcpeai.aoneahsan.com/contact)写信给团队，并注明网站、浏览器和按键。
