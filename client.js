window.__ModuleLoader__.load({
  id: '@local/dsh-ai-word-intro',
  factory(require) {
    'use strict'
    const React = require('react')
    const h = React.createElement
    const { useState, useEffect, useRef } = React

    const NS = 'aiWordIntro'
    const KIND = 'ai-word-intro'
    const TAB_ID = '@local/dsh-ai-word-intro'
    const NOTES_KIND = 'ai-word-intro-notes'
    const NOTES_TAB_ID = '@local/dsh-ai-word-intro/notes'
    const HIGHLIGHT_NAME = 'aiwi-saved-quotes'
    const MAX_SELECTION = 80
    const MAX_CONTEXT = 260
    const DEFAULT_CONFIRM_TURNS = 7
    const MAX_CONFIRM_TURNS = 20
    const EMPTY_CHAT_ORDER = []
    const NOOP_CHAT_HOOK = () => undefined

    const ZH = {
      brand: 'AI 介绍',
      action: 'AI 介绍',
      actionTitle: '左键：让 AI 介绍选中的内容；右键：等待输入你的问题',
      settings: '设置',
      back: '返回',
      copy: '复制',
      copiedSelection: '已复制选中内容',
      copiedAnswer: '已复制回答',
      copyFailed: '复制失败',
      copyTitle: '复制面板中选中的内容，否则复制最近一条回答',
      userIntro: '介绍一下',
      emptyTitle: '划词，即刻提问',
      emptyHint: '在聊天消息中选中词语或短语，点击选区浮动条中的“AI 介绍”。',
      thinking: '正在思考…',
      stop: '停止',
      stopped: '已停止生成',
      send: '发送',
      placeholder: '继续提问…',
      disclaimer: '内容由 AI 生成，请仔细甄别',
      retry: '重试',
      requestFailed: '请求失败',
      settingsTitle: '接口设置',
      settingsHint: '使用独立的 OpenAI 兼容接口，不调用 DSH 的主对话模型，也不会写入主会话的上下文或日志。',
      provider: '服务商预设',
      providerDeepseek: 'DeepSeek',
      providerCustom: '自定义（OpenAI 兼容）',
      endpoint: 'API 地址',
      endpointPlaceholder: 'https://api.deepseek.com/v1/chat/completions',
      endpointHint: '填写完整的 chat/completions 地址。',
      model: '模型',
      modelPlaceholder: 'deepseek-chat',
      apiKey: 'API Key',
      apiKeyPlaceholderNew: '粘贴 API Key',
      apiKeyPlaceholderKeep: '已配置，留空保持不变',
      apiKeyHint: '仅保存在本机 DSH 凭据存储，不会回显在面板中。',
      keyConfigured: '已配置 API Key',
      keyMissing: '未配置 API Key',
      clearKey: '清除 Key',
      keyCleared: '已清除 API Key',
      contextToggle: '附带选区所在段落',
      contextHint: '默认只发送选中的词语；开启后会附带选区所在的段落（截断至 260 字）。',
      outputFile: '写入文件',
      outputFileHint: '“写入笔记”会把选中内容追加为一行“# 选中的内容”、空行、回答，并以空行分隔下一条。需为绝对路径的 .md 文件。',
      save: '保存',
      saving: '保存中…',
      saveFailed: '保存失败',
      test: '测试连接',
      testing: '测试中…',
      testOk: '连接成功',
      testFail: '连接失败',
      settingsStateError: '无法读取插件状态',
      reloadState: '重新加载',
      missingConfigTitle: '尚未配置 AI 接口',
      missingConfigHint: '填写 API 地址、模型与 API Key 后即可开始介绍。',
      openSettings: '打开设置',
      tooLongTitle: '选中的内容太长了',
      tooLongHint: '目前只支持 80 个字符以内的词或短语，请缩小选区后再点击“AI 介绍”。',
      writeNote: '写入笔记',
      writing: '写入中…',
      written: '已写入笔记',
      alreadyInNote: '已在笔记中',
      writeRetry: '重试写入',
      writeFailed: '写入失败',
      awaitingTitle: '等待输入问题',
      awaitingHint: '已选中“{word}”。在下方输入你的问题并发送。',
      awaitingConfirmHint: '提示：以“确认：”开头时，会附带主对话最近 n 轮作为确认依据。',
      askPlaceholder: '输入你的问题…',
      confirmMeta: '已附带主对话最近 {used}/{requested} 轮作为确认上下文',
      confirmTurns: '“确认：”附带的最近对话轮数 n',
      confirmTurnsHint: '提问以“确认：”开头时，会把主对话最近 n 轮（1 轮 = 用户 1 条 + 助手回答）发送到上面的独立 API 作为确认依据。推荐 7；设为 0 则不带主对话上下文，范围 0–20。',
      confirmTurnsInvalid: '轮数 n 必须是 0–20 的整数。',
      notesButton: '笔记',
      notesButtonTitle: '打开 AI 笔记总览',
      notesFooter: 'AI 笔记',
      notesGuideTitle: 'AI 笔记总览',
      notesGuideDesc: '查看已写入 Markdown 的划词笔记；点击原文位置的“笔记”标记可直接定位。',
      notesTitle: 'AI 笔记',
      notesSearch: '搜索词条或解释…',
      notesCount: '共 {total} 条 · {anchored} 条已关联原文',
      notesRefresh: '刷新',
      notesLoading: '正在读取笔记…',
      notesEmpty: '还没有笔记',
      notesEmptyHint: '在回答下点击“写入笔记”后，笔记会出现在这里，并在原文位置显示“笔记”标记。',
      notesNoMatch: '没有匹配的笔记',
      notesEmptyAnswer: '（这条只有词条，暂无解释内容）',
      notesAnchored: '原文标记 ×{count}',
      notesUnanchored: '未关联原文',
      notesNoFileTitle: '尚未配置写入文件',
      notesNoFileHint: '请先在“AI 介绍”面板的“设置”中填写 Markdown 文件路径。',
      notesErrorTitle: '无法读取笔记',
      notesReadError: '读取笔记失败',
      notesHint: '点击消息里的“笔记”标记，可直接定位到对应条目。',
      markerLabel: '笔记',
      markerTitle: '查看笔记：{word}',
      markerCountTitle: '查看这条原文关联的 {count} 条笔记',
      notesOpenFailed: '无法打开笔记总览，请先打开一个会话。',
      notesFocusMissing: '对应的笔记条目可能已在文件中被修改或删除。',
    }

    const EN = {
      brand: 'AI intro',
      action: 'AI intro',
      actionTitle: 'Left-click: explain the selection; right-click: wait for your question',
      settings: 'Settings',
      back: 'Back',
      copy: 'Copy',
      copiedSelection: 'Selection copied',
      copiedAnswer: 'Answer copied',
      copyFailed: 'Copy failed',
      copyTitle: 'Copy the text selected inside this panel, or the latest answer',
      userIntro: 'Introduce',
      emptyTitle: 'Select a word to ask',
      emptyHint: 'Select a word or phrase in a chat message, then choose “AI intro” in the floating selection pill.',
      thinking: 'Thinking…',
      stop: 'Stop',
      stopped: 'Stopped',
      send: 'Send',
      placeholder: 'Ask a follow-up…',
      disclaimer: 'AI-generated content may be inaccurate. Verify important facts.',
      retry: 'Retry',
      requestFailed: 'Request failed',
      settingsTitle: 'Endpoint settings',
      settingsHint: 'Uses an independent OpenAI-compatible endpoint. It does not call the DSH chat model, and does not enter the main conversation context or log.',
      provider: 'Provider preset',
      providerDeepseek: 'DeepSeek',
      providerCustom: 'Custom (OpenAI-compatible)',
      endpoint: 'API endpoint',
      endpointPlaceholder: 'https://api.deepseek.com/v1/chat/completions',
      endpointHint: 'Enter the full chat/completions URL.',
      model: 'Model',
      modelPlaceholder: 'deepseek-chat',
      apiKey: 'API key',
      apiKeyPlaceholderNew: 'Paste the API key',
      apiKeyPlaceholderKeep: 'Configured; leave blank to keep',
      apiKeyHint: 'Stored only in this device\u2019s DSH credential store and never shown back in the panel.',
      keyConfigured: 'API key configured',
      keyMissing: 'No API key configured',
      clearKey: 'Clear key',
      keyCleared: 'API key cleared',
      contextToggle: 'Include the paragraph around the selection',
      contextHint: 'Off by default: only the selected word is sent. When on, the surrounding paragraph is attached (trimmed to 260 characters).',
      outputFile: 'Write to file',
      outputFileHint: '“Write to note” appends a “# selected text” heading, a blank line and the answer, separated by a blank line. Use an absolute path to a .md file.',
      save: 'Save',
      saving: 'Saving…',
      saveFailed: 'Save failed',
      test: 'Test connection',
      testing: 'Testing…',
      testOk: 'Connection succeeded',
      testFail: 'Connection failed',
      settingsStateError: 'Could not read plugin state',
      reloadState: 'Reload',
      missingConfigTitle: 'AI endpoint is not configured',
      missingConfigHint: 'Enter the API endpoint, model and API key to start.',
      openSettings: 'Open settings',
      tooLongTitle: 'The selection is too long',
      tooLongHint: 'Only words and phrases up to 80 characters are supported. Select less text and choose “AI intro” again.',
      writeNote: 'Write to note',
      writing: 'Writing…',
      written: 'Written to note',
      alreadyInNote: 'Already in note',
      writeRetry: 'Retry write',
      writeFailed: 'Write failed',
      awaitingTitle: 'Waiting for your question',
      awaitingHint: 'Selected “{word}”. Type your question below and send it.',
      awaitingConfirmHint: 'Tip: questions starting with “确认：” include the last n rounds of the main conversation as confirmation evidence.',
      askPlaceholder: 'Type your question…',
      confirmMeta: 'Confirmation context: last {used} of {requested} main-chat rounds attached',
      confirmTurns: 'Recent rounds n for “确认：” prompts',
      confirmTurnsHint: 'When a question starts with “确认：”, the last n rounds of the main conversation (1 user + 1 assistant reply counts as one round) are sent to the independent API as confirmation evidence. Recommended: 7; 0 disables main-chat context. Range 0–20.',
      confirmTurnsInvalid: 'Rounds n must be an integer from 0 to 20.',
      notesButton: 'Notes',
      notesButtonTitle: 'Open the AI notes overview',
      notesFooter: 'AI notes',
      notesGuideTitle: 'AI notes overview',
      notesGuideDesc: 'View word notes written to Markdown; click a “Note” marker in a message to jump to its entry.',
      notesTitle: 'AI notes',
      notesSearch: 'Search words or explanations…',
      notesCount: '{total} entries · {anchored} linked to original text',
      notesRefresh: 'Refresh',
      notesLoading: 'Reading notes…',
      notesEmpty: 'No notes yet',
      notesEmptyHint: 'Choose “Write to note” under an answer and the note will appear here, with a “Note” marker on the original message text.',
      notesNoMatch: 'No matching notes',
      notesEmptyAnswer: '(This entry has a word only, with no explanation yet)',
      notesAnchored: 'Original marker ×{count}',
      notesUnanchored: 'Not linked to original text',
      notesNoFileTitle: 'No output file configured',
      notesNoFileHint: 'Open “AI intro” → “Settings” and enter a Markdown file path first.',
      notesErrorTitle: 'Could not read notes',
      notesReadError: 'Failed to read notes',
      notesHint: 'Click a “Note” marker in a message to jump straight to that entry.',
      markerLabel: 'Note',
      markerTitle: 'View note: {word}',
      markerCountTitle: 'View {count} notes linked to this text',
      notesOpenFailed: 'Could not open the notes overview. Open a session first.',
      notesFocusMissing: 'The linked note may have been edited or removed in the file.',
    }

    const CSS = `
.aiwi-sel-action { display:inline-flex; align-items:center; gap:4px; padding:5px 10px; border:0; border-radius:0; background:transparent; color:var(--dsw-alias-label-primary); font:var(--dsw-font-xs-13, inherit); font-size:13px; line-height:1.4; white-space:nowrap; cursor:pointer; }
.aiwi-sel-action:hover, .aiwi-sel-action:focus-visible { background: var(--dsw-alias-button-floating-hover, color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent)); outline:none; }
.aiwi-sel-action svg { width:13px; height:13px; display:block; flex:none; }

.aiwi-panel, .aiwi-panel * { box-sizing: border-box; }
.aiwi-panel { display:flex; flex-direction:column; height:100%; min-height:0; min-width:0; background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font-family: inherit; font-size:13px; line-height:1.6; }
.aiwi-header { flex:0 0 auto; display:flex; align-items:center; gap:8px; flex-wrap:wrap; padding:10px 12px; border-bottom:1px solid var(--dsw-alias-border-l1); }
.aiwi-brand { display:flex; align-items:center; gap:7px; min-width:0; flex:1 1 auto; color: var(--dsw-alias-label-primary); font-size:12.5px; font-weight:600; }
.aiwi-brand > svg { width:18px; height:18px; display:block; flex:none; color: var(--dsw-alias-brand-primary); }
.aiwi-brand-model { font-weight:400; color:var(--dsw-alias-label-secondary); font-size:11px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; min-width:0; }
.aiwi-header-actions { display:flex; align-items:center; gap:2px; flex-wrap:wrap; }
.aiwi-button { display:inline-flex; align-items:center; justify-content:center; gap:4px; height:28px; padding:0 8px; border:0; border-radius:7px; background:transparent; color:var(--dsw-alias-label-secondary); font:inherit; font-size:12px; line-height:1; white-space:nowrap; cursor:pointer; }
.aiwi-button:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); color: var(--dsw-alias-label-primary); }
.aiwi-button:focus-visible { outline:2px solid var(--dsw-alias-brand-primary); outline-offset:1px; }
.aiwi-button:disabled { opacity:.45; cursor:default; pointer-events:none; }
.aiwi-button.is-primary { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-base)); color: var(--dsw-alias-label-primary); border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, var(--dsw-alias-border-l2)); font-weight: 600; }
.aiwi-button.is-primary:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, var(--dsw-alias-bg-base)); color: var(--dsw-alias-label-primary); }
.aiwi-sr-status { flex:0 0 auto; padding:4px 14px 0; color: var(--dsw-alias-label-secondary); font-size:11px; line-height:1.5; }
.aiwi-chat { flex:1 1 auto; min-height:0; overflow-y:auto; display:flex; flex-direction:column; gap:16px; padding:16px 14px 18px; scrollbar-width:thin; }
.aiwi-msg-user { display:flex; justify-content:flex-end; }
.aiwi-msg-user-stack { display:flex; flex-direction:column; align-items:flex-end; gap:4px; max-width:86%; min-width:0; }
.aiwi-msg-user-bubble { max-width:100%; padding:8px 12px; border-radius:14px 14px 3px 14px; background: var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-primary); white-space:pre-wrap; overflow-wrap:anywhere; font-size:13px; line-height:1.65; }
.aiwi-confirm-meta { font-size:10.5px; line-height:1.5; color:var(--dsw-alias-label-secondary); text-align:right; overflow-wrap:anywhere; }
.aiwi-awaiting { display:flex; flex-direction:column; gap:6px; padding:12px; border:1px solid var(--dsw-alias-border-l1); border-radius:10px; background: var(--dsw-alias-bg-layer-1); }
.aiwi-awaiting-title { font-size:13px; font-weight:600; color:var(--dsw-alias-label-primary); }
.aiwi-awaiting-hint { margin:0; font-size:12.5px; line-height:1.65; color:var(--dsw-alias-label-secondary); overflow-wrap:anywhere; }
.aiwi-msg-assistant { display:flex; flex-direction:column; gap:8px; min-width:0; }
.aiwi-msg-brand-row { display:flex; align-items:center; gap:6px; color:var(--dsw-alias-label-secondary); font-size:11px; font-weight:500; user-select:none; }
.aiwi-msg-brand-row svg { width:15px; height:15px; display:block; flex:none; color: var(--dsw-alias-brand-primary); }
.aiwi-answer { color: var(--dsw-alias-label-primary); font-size:13.5px; line-height:1.78; overflow-wrap:anywhere; user-select:text; }
.aiwi-answer > :first-child { margin-top:0; }
.aiwi-answer > :last-child { margin-bottom:0; }
.aiwi-answer p { margin: 0 0 8px; white-space:pre-wrap; }
.aiwi-answer h4, .aiwi-answer h5, .aiwi-answer h6 { margin:12px 0 6px; font-size:13.5px; font-weight:600; line-height:1.6; }
.aiwi-answer strong { font-weight:600; }
.aiwi-answer em { font-style: italic; }
.aiwi-answer ul, .aiwi-answer ol { margin: 4px 0 10px; padding-left: 20px; }
.aiwi-answer li { margin: 3px 0; }
.aiwi-answer code { font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Consolas, monospace); font-size: .9em; padding: 1px 4px; border-radius:4px; background: var(--dsw-alias-bg-layer-2); }
.aiwi-answer pre.aiwi-code-block { margin: 8px 0 10px; padding: 10px 12px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); overflow-x:auto; white-space:pre; font-size:12.5px; line-height:1.6; }
.aiwi-answer pre.aiwi-code-block code { padding:0; background:transparent; }
.aiwi-answer a { color: var(--dsw-alias-brand-primary); text-decoration: underline; text-underline-offset:2px; }
.aiwi-answer blockquote { margin: 6px 0 10px; padding-left: 10px; border-left: 2px solid var(--dsw-alias-border-l2); color: var(--dsw-alias-label-secondary); }
.aiwi-msg-actions { display:flex; align-items:center; gap:4px; flex-wrap:wrap; margin-top:2px; }
.aiwi-msg-status { font-size:11px; color:var(--dsw-alias-label-secondary); }
.aiwi-msg-status.is-error { color: var(--dsw-alias-state-error-primary); max-width:100%; overflow-wrap:anywhere; }
.aiwi-error { padding: 8px 10px; border-radius:8px; background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 9%, transparent); color: var(--dsw-alias-state-error-primary); font-size:12px; line-height:1.6; overflow-wrap:anywhere; }
.aiwi-missing { padding: 10px 12px; border:1px solid var(--dsw-alias-border-l1); border-radius:10px; background: var(--dsw-alias-bg-layer-1); display:flex; flex-direction:column; gap:8px; align-items:flex-start; }
.aiwi-missing-title { font-weight:600; font-size:13px; }
.aiwi-missing-hint { color: var(--dsw-alias-label-secondary); font-size:12px; }
.aiwi-typing { display:inline-flex; gap:4px; align-items:center; height:22px; }
.aiwi-typing i { width:5px; height:5px; border-radius:50%; background: var(--dsw-alias-label-secondary); opacity:.45; animation: aiwi-blink 1.1s ease-in-out infinite; }
.aiwi-typing i:nth-child(2) { animation-delay: .14s; }
.aiwi-typing i:nth-child(3) { animation-delay: .28s; }
@keyframes aiwi-blink { 0%, 80%, 100% { opacity:.35; transform:translateY(0); } 35% { opacity:1; transform:translateY(-2px); } }
.aiwi-caret { display:inline-block; width:2px; height:1em; vertical-align:-2px; margin-left:2px; background: var(--dsw-alias-brand-primary); animation: aiwi-caret-blink 1s steps(1) infinite; }
@keyframes aiwi-caret-blink { 50% { opacity:0; } }
.aiwi-chat-empty { flex:1 1 auto; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:8px; color: var(--dsw-alias-label-secondary); padding:32px 20px; }
.aiwi-chat-empty > svg { width:28px; height:28px; color: var(--dsw-alias-brand-primary); opacity:.85; }
.aiwi-empty-title { font-weight:600; color: var(--dsw-alias-label-primary); font-size:14px; }
.aiwi-empty-hint { margin:0; font-size:12px; line-height:1.7; max-width:290px; }
.aiwi-composer { flex:0 0 auto; display:flex; align-items:center; gap:8px; padding:8px 12px 6px; border-top:1px solid var(--dsw-alias-border-l1); }
.aiwi-input { flex:1 1 auto; min-width:0; height:34px; padding:0 10px; border:1px solid var(--dsw-alias-border-l1); border-radius:10px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font:inherit; font-size:13px; line-height:1.4; outline:none; }
.aiwi-input:focus { border-color: var(--dsw-alias-brand-primary); box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, transparent); }
.aiwi-input::placeholder { color: var(--dsw-alias-label-secondary); opacity:.8; }
.aiwi-footer { flex:0 0 auto; padding:2px 12px 9px; text-align:center; color:var(--dsw-alias-label-secondary); font-size:10.5px; line-height:1.5; opacity:.8; }

.aiwi-settings { flex:1 1 auto; min-height:0; overflow-y:auto; padding:16px 14px 24px; display:flex; flex-direction:column; gap:14px; }
.aiwi-settings-title { margin:0; font-size:14px; font-weight:600; line-height:1.5; }
.aiwi-field { display:flex; flex-direction:column; gap:6px; min-width:0; }
.aiwi-label { display:block; font-size:12px; font-weight:600; color:var(--dsw-alias-label-primary); }
.aiwi-help { margin:0; font-size:11.5px; line-height:1.55; color:var(--dsw-alias-label-secondary); }
.aiwi-text-input, .aiwi-select { width:100%; height:34px; border:1px solid var(--dsw-alias-border-l1); border-radius:9px; padding:0 10px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-label-primary); font:inherit; font-size:13px; line-height:1.4; outline:none; }
.aiwi-select { padding-right:6px; }
.aiwi-text-input:focus, .aiwi-select:focus { border-color: var(--dsw-alias-brand-primary); box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent); }
.aiwi-text-input::placeholder { color: var(--dsw-alias-label-secondary); opacity:.8; }
.aiwi-number-input { width:110px; max-width:100%; }
.aiwi-row { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.aiwi-switch-row { display:flex; gap:10px; align-items:flex-start; }
.aiwi-checkbox { margin:2px 0 0; flex:0 0 auto; accent-color: var(--dsw-alias-brand-primary); }
.aiwi-notice { border-radius:8px; padding:7px 10px; font-size:12px; line-height:1.55; overflow-wrap:anywhere; }
.aiwi-notice.is-ok { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent); color: var(--dsw-alias-state-success-primary); }
.aiwi-notice.is-error { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent); color: var(--dsw-alias-state-error-primary); }
.aiwi-notice.is-info { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); }

/* Notes overview (right sidebar tab) */
.aiwi-notes { overflow:hidden; }
.aiwi-notes-title-wrap { display:flex; align-items:center; gap:6px; min-width:0; flex:1 1 auto; }
.aiwi-notes-count { color:var(--dsw-alias-label-secondary); font-size:11px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.aiwi-notes-toolbar { flex:0 0 auto; display:flex; flex-direction:column; gap:6px; padding:10px 12px 8px; }
.aiwi-notes-search { width:100%; }
.aiwi-notes-hint { margin:0; font-size:11px; line-height:1.5; color:var(--dsw-alias-label-secondary); }
.aiwi-notes-list { flex:1 1 auto; min-height:0; overflow-y:auto; padding:4px 12px 18px; display:flex; flex-direction:column; gap:10px; scrollbar-width:thin; }
.aiwi-note-card { padding:10px 11px 11px; border:1px solid var(--dsw-alias-border-l1); border-radius:10px; background:var(--dsw-alias-bg-layer-1); transition: border-color .18s ease, box-shadow .18s ease, background-color .18s ease; }
.aiwi-note-card.is-focused { border-color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, var(--dsw-alias-bg-layer-1)); box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent); }
.aiwi-note-head { display:flex; align-items:baseline; gap:8px; flex-wrap:wrap; }
.aiwi-note-word { margin:0; font-size:13.5px; font-weight:600; line-height:1.55; color:var(--dsw-alias-label-primary); overflow-wrap:anywhere; }
.aiwi-note-word::before { content:'# '; color:var(--dsw-alias-label-secondary); font-weight:400; }
.aiwi-note-tags { display:flex; align-items:center; gap:5px; flex-wrap:wrap; }
.aiwi-note-tag { display:inline-flex; align-items:center; gap:3px; padding:1px 6px; border-radius:999px; font-size:10.5px; line-height:1.5; color:var(--dsw-alias-label-secondary); background:var(--dsw-alias-bg-layer-2); white-space:nowrap; }
.aiwi-note-tag.is-anchored { color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); }
.aiwi-note-answer { margin-top:6px; color:var(--dsw-alias-label-primary); font-size:12.5px; line-height:1.7; overflow-wrap:anywhere; user-select:text; }
.aiwi-note-answer .aiwi-answer { font-size:12.5px; line-height:1.7; }
.aiwi-note-answer p { margin:0 0 6px; white-space:pre-wrap; }
.aiwi-note-answer p:last-child { margin-bottom:0; }
.aiwi-note-answer ul, .aiwi-note-answer ol { margin:2px 0 8px; padding-left:19px; }
.aiwi-note-answer h4, .aiwi-note-answer h5, .aiwi-note-answer h6 { margin:8px 0 4px; font-size:12.5px; font-weight:600; }
.aiwi-note-answer code { font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Consolas, monospace); font-size:.9em; padding:1px 4px; border-radius:4px; background:var(--dsw-alias-bg-layer-2); }
.aiwi-note-answer pre.aiwi-code-block { margin:6px 0 8px; padding:8px 10px; border-radius:8px; background:var(--dsw-alias-bg-layer-2); overflow-x:auto; white-space:pre; font-size:12px; }
.aiwi-note-answer pre.aiwi-code-block code { padding:0; background:transparent; }
.aiwi-note-answer a { color:var(--dsw-alias-brand-primary); }
.aiwi-note-answer blockquote { margin:4px 0 8px; padding-left:9px; border-left:2px solid var(--dsw-alias-border-l2); color:var(--dsw-alias-label-secondary); }
.aiwi-note-empty-answer { color:var(--dsw-alias-label-secondary); font-style:italic; }
.aiwi-notes-state { flex:1 1 auto; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:8px; padding:24px 20px; color:var(--dsw-alias-label-secondary); }
.aiwi-notes-state-title { font-size:13.5px; font-weight:600; color:var(--dsw-alias-label-primary); }
.aiwi-notes-state-hint { margin:0; font-size:12px; line-height:1.7; max-width:290px; }
.aiwi-notes-missing-focus { margin:0 0 2px; padding:7px 9px; border-radius:8px; background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent); color: var(--dsw-alias-label-primary); font-size:11.5px; line-height:1.55; }

/* Inline markers on saved quote positions (fixed DOM overlay outside the chat DOM) */
.aiwi-marker-layer { position:fixed; inset:0; z-index:80; pointer-events:none; overflow:hidden; }
.aiwi-quote-marker { position:fixed; z-index:81; display:inline-flex; align-items:center; justify-content:center; gap:2px; height:16px; padding:0 4px; border:1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, var(--dsw-alias-border-l2)); border-radius:5px; background:var(--dsw-alias-bg-layer-1); color:var(--dsw-alias-brand-primary); font:inherit; font-size:10px; font-weight:600; line-height:1; letter-spacing:0; white-space:nowrap; cursor:pointer; pointer-events:auto; box-shadow:0 1px 3px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent); transform-origin:left bottom; }
.aiwi-quote-marker:hover, .aiwi-quote-marker:focus-visible { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, var(--dsw-alias-bg-layer-1)); outline:2px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 35%, transparent); outline-offset:1px; }
::highlight(aiwi-saved-quotes) { background-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent); color:inherit; text-decoration: underline; text-decoration-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent); text-underline-offset:2px; }

/* Left sidebar footer shortcut */
.aiwi-footer-btn { display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 8px; border:0; border-radius:8px; background:transparent; color:var(--dsw-alias-label-secondary); font:inherit; font-size:12px; line-height:1; white-space:nowrap; cursor:pointer; }
.aiwi-footer-btn:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); color:var(--dsw-alias-label-primary); }
.aiwi-footer-btn:focus-visible { outline:2px solid var(--dsw-alias-brand-primary); outline-offset:1px; }
.aiwi-footer-btn svg { width:15px; height:15px; display:block; flex:none; }
.aiwi-footer-btn.is-rail { width:36px; padding:0; justify-content:center; }

@media (prefers-reduced-motion: reduce) {
  .aiwi-typing i, .aiwi-caret { animation: none; }
  .aiwi-note-card { transition: none; }
}
`

    function SparkleIcon(props) {
      const size = props && props.size ? props.size : 16
      return h('svg', { viewBox: '0 0 24 24', width: size, height: size, 'aria-hidden': 'true', focusable: 'false' },
        h('path', {
          fill: 'currentColor',
          d: 'M12 2.4c.9 5 3.3 7.4 8.3 8.3-5 .9-7.4 3.3-8.3 8.3-.9-5-3.3-7.4-8.3-8.3 5-.9 7.4-3.3 8.3-8.3Z',
        }))
    }

    /* ------------------------------------------------------------ Markdown */

    function renderInline(text, keyBase) {
      if (!text) return []
      const re = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*|\[[^\]\n]+\]\(https?:\/\/[^)\s]+\))/g
      const out = []
      let last = 0
      let match
      let index = 0
      while ((match = re.exec(text)) !== null) {
        if (match.index > last) out.push(text.slice(last, match.index))
        const token = match[0]
        const key = keyBase + '-' + (index++)
        if (token.charAt(0) === '`') {
          out.push(h('code', { key }, token.slice(1, -1)))
        } else if (token.startsWith('**')) {
          out.push(h('strong', { key }, renderInline(token.slice(2, -2), key)))
        } else if (token.charAt(0) === '*') {
          out.push(h('em', { key }, renderInline(token.slice(1, -1), key)))
        } else {
          const link = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(token)
          if (link) out.push(h('a', { key, href: link[2], target: '_blank', rel: 'noopener noreferrer' }, link[1]))
          else out.push(token)
        }
        last = match.index + token.length
      }
      if (last < text.length) out.push(text.slice(last))
      return out
    }

    function renderMarkdown(source) {
      const text = String(source || '').replace(/\r\n?/g, '\n')
      const lines = text.split('\n')
      const blocks = []
      let i = 0
      let key = 0
      const blockStart = (line) => /^\s*(```|#{1,6}\s|[-*+]\s|\d+[.)]\s|>)/.test(line)
      while (i < lines.length) {
        const line = lines[i]
        if (!line.trim()) { i++; continue }
        if (/^\s*```/.test(line)) {
          i++
          const code = []
          while (i < lines.length && !/^\s*```/.test(lines[i])) { code.push(lines[i]); i++ }
          if (i < lines.length) i++
          blocks.push(h('pre', { key: 'b' + (key++), className: 'aiwi-code-block' }, h('code', null, code.join('\n'))))
          continue
        }
        const heading = /^(#{1,6})\s+(.*)$/.exec(line)
        if (heading) {
          const level = Math.min(6, heading[1].length + 3)
          blocks.push(h('h' + level, { key: 'b' + (key++) }, renderInline(heading[2], 'h' + key)))
          i++
          continue
        }
        if (/^\s*[-*+]\s+/.test(line)) {
          const items = []
          while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
            items.push(h('li', { key: 'li' + (items.length) }, renderInline(lines[i].replace(/^\s*[-*+]\s+/, ''), 'u' + key + '-' + items.length)))
            i++
          }
          blocks.push(h('ul', { key: 'b' + (key++) }, items))
          continue
        }
        if (/^\s*\d+[.)]\s+/.test(line)) {
          const items = []
          while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
            items.push(h('li', { key: 'li' + (items.length) }, renderInline(lines[i].replace(/^\s*\d+[.)]\s+/, ''), 'o' + key + '-' + items.length)))
            i++
          }
          blocks.push(h('ol', { key: 'b' + (key++) }, items))
          continue
        }
        if (/^\s*>/.test(line)) {
          const quote = []
          while (i < lines.length && /^\s*>/.test(lines[i])) { quote.push(lines[i].replace(/^\s*>\s?/, '')); i++ }
          blocks.push(h('blockquote', { key: 'b' + (key++) }, renderInline(quote.join('\n'), 'q' + key)))
          continue
        }
        const paragraph = [line]
        i++
        while (i < lines.length && lines[i].trim() && !blockStart(lines[i])) { paragraph.push(lines[i]); i++ }
        blocks.push(h('p', { key: 'b' + (key++) }, renderInline(paragraph.join('\n'), 'p' + key)))
      }
      return blocks
    }

    /* ------------------------------------------------------------ Helpers */

    function normalizeSelection(raw) {
      return String(raw || '').replace(/\s+/g, ' ').trim()
    }

    function readSelectionContext(word) {
      try {
        const selection = window.getSelection()
        if (!selection || selection.rangeCount === 0) return ''
        let node = selection.getRangeAt(0).startContainer
        if (node && node.nodeType === 3) node = node.parentElement
        if (!node || typeof node.closest !== 'function') return ''
        const source = node.closest('[data-text-interaction-source]')
          || node.closest('p, li, blockquote, td, th, pre, h1, h2, h3, h4, h5, h6')
        if (!source) return ''
        const text = String(source.innerText || source.textContent || '').replace(/\s+/g, ' ').trim()
        if (!text) return ''
        if (text.length <= MAX_CONTEXT) return text
        const index = text.toLowerCase().indexOf(word.toLowerCase())
        if (index < 0) return text.slice(0, MAX_CONTEXT) + '…'
        const start = Math.max(0, index - 70)
        const end = Math.min(text.length, index + word.length + 150)
        return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '')
      } catch {
        return ''
      }
    }

    async function writeClipboard(text) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text)
          return true
        }
      } catch { /* fall through */ }
      try {
        const area = document.createElement('textarea')
        area.value = text
        area.style.position = 'fixed'
        area.style.left = '-9999px'
        area.style.top = '0'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.focus()
        area.select()
        const ok = document.execCommand('copy')
        area.remove()
        return ok
      } catch {
        return false
      }
    }

    /* -------------------------------------------- Main-conversation context */

    function isConfirmQuestion(question) {
      return /^确认\s*[：:]/.test(String(question || '').trim())
    }

    function extractBlockText(blocks) {
      if (!Array.isArray(blocks)) return ''
      const parts = []
      for (const block of blocks) {
        if (!block || typeof block !== 'object') continue
        const isText = (block.type === 'text' || block.kind === 'text') && typeof block.text === 'string'
        if (isText) parts.push(block.text)
      }
      return parts.join('\n').trim()
    }

    /**
     * Read the most recent `turns` completed main-chat exchanges from the current
     * DSH ChatSnapshot. One turn = its user message(s) plus its assistant text.
     * Returns role/content pairs in chronological order for the Host prompt.
     */
    function collectRecentMainTurns(order, nodeStore, turns) {
      const rawLimit = Number(turns)
      const limit = Number.isFinite(rawLimit) ? Math.max(0, Math.min(MAX_CONFIRM_TURNS, Math.trunc(rawLimit))) : DEFAULT_CONFIRM_TURNS
      if (limit === 0 || !Array.isArray(order) || !nodeStore || typeof nodeStore.get !== 'function') return []
      const groups = []
      let current = null
      for (const key of order) {
        let node = null
        try { node = nodeStore.get(key) } catch { node = null }
        if (!node || !node.data) continue
        if (node.kind === 'user' || node.kind === 'steering') {
          const text = extractBlockText(node.data.content)
          if (!text) continue
          const turnNo = node.location && node.location.turn && typeof node.location.turn.turn === 'number'
            ? node.location.turn.turn : null
          if (!current || turnNo === null || current.turnNo !== turnNo) {
            current = { turnNo, user: [], assistant: [] }
            groups.push(current)
          }
          current.user.push(text)
        } else if (node.kind === 'assistant-step') {
          const text = extractBlockText(node.data.blocks)
          if (!text) continue
          const turnNo = typeof node.data.turn === 'number' ? node.data.turn : null
          if (!current || (turnNo !== null && current.turnNo !== turnNo)) {
            current = { turnNo, user: [], assistant: [] }
            groups.push(current)
          }
          current.assistant.push(text)
        }
      }
      const recent = groups.filter((group) => group.user.length > 0).slice(-limit)
      const messages = []
      for (const group of recent) {
        messages.push({ role: 'user', content: group.user.join('\n\n') })
        if (group.assistant.length > 0) messages.push({ role: 'assistant', content: group.assistant.join('\n\n') })
      }
      return messages
    }

    /* ------------------------------------------------------------ Notes store */

    let notesState = {
      loaded: false,
      loading: false,
      configured: false,
      exists: false,
      file: '',
      entries: [],
      total: 0,
      anchorCount: 0,
      error: '',
      stamp: 0,
    }
    const notesListeners = new Set()
    let notesPromise = null

    function publishNotes(patch) {
      notesState = { ...notesState, ...patch, stamp: notesState.stamp + 1 }
      for (const listener of [...notesListeners]) {
        try { listener() } catch { /* ignore listener errors */ }
      }
    }

    async function loadNotes(force) {
      if (notesPromise) {
        if (!force) return notesPromise
        try { await notesPromise } catch { /* the new load below retries */ }
      }
      if (!force && notesState.loaded) return notesState
      publishNotes({ loading: true })
      notesPromise = (async () => {
        try {
          const response = await fetch('/ai-word-intro/notes', { headers: { accept: 'application/json' }, cache: 'no-store' })
          let data = null
          try { data = await response.json() } catch { data = null }
          if (!response.ok || !data || data.ok !== true) {
            throw new Error((data && data.message) || ('HTTP ' + response.status))
          }
          publishNotes({
            loaded: true,
            loading: false,
            configured: data.configured === true,
            exists: data.exists === true,
            file: data.file || '',
            entries: Array.isArray(data.entries) ? data.entries : [],
            total: Number(data.total) || 0,
            anchorCount: Number(data.anchorCount) || 0,
            error: '',
          })
        } catch (error) {
          publishNotes({ loaded: true, loading: false, error: (error && error.message) || String(error) })
        } finally {
          notesPromise = null
        }
      })()
      return notesPromise
    }

    function useNotesSnapshot() {
      const [snapshot, setSnapshot] = useState(notesState)
      useEffect(() => {
        const sync = () => setSnapshot(notesState)
        notesListeners.add(sync)
        sync()
        return () => { notesListeners.delete(sync) }
      }, [])
      return snapshot
    }

    function openNotesTab(ctx, params) {
      try {
        const payload = params && typeof params === 'object' ? params : {}
        ctx.sidebarRight.openTab(NOTES_KIND, { params: { ...payload, ts: Date.now() } })
        return true
      } catch (error) {
        console.error('[ai-word-intro] open notes failed', error)
        return false
      }
    }

    /* ------------------------------------------- Original-quote anchoring DOM */

    const SKIP_TEXT_SELECTOR = 'button, [role="button"], [data-text-interaction-exclude], [aria-hidden="true"], script, style, noscript, .aiwi-marker-layer, .aiwi-quote-marker'

    function buildTextIndex(root) {
      const chars = []
      const map = []
      const boundaries = new Map()
      const walker = document.createTreeWalker(root, 4)
      let node
      while ((node = walker.nextNode())) {
        const parent = node.parentElement
        if (!parent) continue
        if (parent.closest(SKIP_TEXT_SELECTOR)) continue
        try {
          const style = window.getComputedStyle(parent)
          if (style.display === 'none' || style.visibility === 'hidden') continue
        } catch { /* ignore style lookup errors */ }
        const raw = node.nodeValue || ''
        const bounds = new Array(raw.length + 1)
        for (let i = 0; i < raw.length; i++) {
          bounds[i] = chars.length
          const ch = raw.charAt(i)
          if (/\s/.test(ch)) {
            if (chars.length === 0 || chars[chars.length - 1] === ' ') continue
            chars.push(' ')
            map.push({ node, offset: i })
          } else {
            chars.push(ch)
            map.push({ node, offset: i })
          }
        }
        bounds[raw.length] = chars.length
        boundaries.set(node, bounds)
      }
      if (chars.length > 0 && chars[chars.length - 1] === ' ') {
        chars.pop()
        map.pop()
      }
      return { text: chars.join(''), map, boundaries }
    }

    function captureSelectionAnchor(word, sessionIdHint) {
      try {
        const selection = window.getSelection()
        if (!selection || selection.rangeCount === 0 || selection.isCollapsed) return null
        const range = selection.getRangeAt(0)
        if (range.collapsed) return null
        let startEl = range.commonAncestorContainer
        if (startEl.nodeType === 3) startEl = startEl.parentElement
        if (!startEl || typeof startEl.closest !== 'function') return null
        const host = startEl.closest('[data-chat-node-key]')
        if (!host) return null
        const nodeKey = host.getAttribute('data-chat-node-key') || ''
        if (!nodeKey) return null
        const contentRoot = host.closest('[data-conversation-content]')
        const sessionId = sessionIdHint
          || (contentRoot && contentRoot.getAttribute('data-conversation-session'))
          || ''
        const quote = normalizeSelection(word)
        if (!quote) return null
        const index = buildTextIndex(host)
        const starts = []
        let from = 0
        for (;;) {
          const found = index.text.indexOf(quote, from)
          if (found < 0) break
          starts.push(found)
          from = found + Math.max(1, quote.length)
        }
        if (starts.length === 0) return null
        const startBoundary = range.startContainer.nodeType === 3
          ? index.boundaries.get(range.startContainer)?.[range.startOffset]
          : undefined
        let target = starts[0]
        if (typeof startBoundary === 'number') {
          let bestDistance = Infinity
          for (const pos of starts) {
            const distance = Math.abs(pos - startBoundary)
            if (distance < bestDistance) { bestDistance = distance; target = pos }
          }
        }
        return {
          sessionId,
          nodeKey,
          quote,
          prefix: index.text.slice(Math.max(0, target - 32), target).trim(),
          suffix: index.text.slice(target + quote.length, target + quote.length + 32).trim(),
          offset: target,
        }
      } catch {
        return null
      }
    }

    function locateAnchorRange(index, anchor) {
      const quote = normalizeSelection(anchor && anchor.quote)
      if (!quote) return null
      const candidates = []
      let from = 0
      for (;;) {
        const found = index.text.indexOf(quote, from)
        if (found < 0) break
        candidates.push(found)
        from = found + Math.max(1, quote.length)
      }
      if (candidates.length === 0) return null
      const beforeScore = (pos, prefix) => {
        if (!prefix) return 0
        const slice = index.text.slice(Math.max(0, pos - prefix.length), pos)
        for (let k = Math.min(slice.length, prefix.length); k > 0; k--) {
          if (slice.endsWith(prefix.slice(-k))) return k
        }
        return 0
      }
      const afterScore = (pos, suffix) => {
        if (!suffix) return 0
        const slice = index.text.slice(pos + quote.length, pos + quote.length + suffix.length)
        for (let k = Math.min(slice.length, suffix.length); k > 0; k--) {
          if (slice.startsWith(suffix.slice(0, k))) return k
        }
        return 0
      }
      let best = candidates[0]
      let bestScore = -Infinity
      for (const pos of candidates) {
        let score = beforeScore(pos, anchor.prefix || '') + afterScore(pos, anchor.suffix || '')
        if (typeof anchor.offset === 'number') score -= Math.min(5, Math.abs(pos - anchor.offset) / 64)
        if (score > bestScore) { bestScore = score; best = pos }
      }
      const first = index.map[best]
      const last = index.map[best + quote.length - 1]
      if (!first || !last) return null
      try {
        const range = document.createRange()
        range.setStart(first.node, first.offset)
        range.setEnd(last.node, last.offset + 1)
        return { range, pos: best }
      } catch {
        return null
      }
    }

    function notesTickText(t, key, vars) {
      let text = t(key)
      if (vars) {
        for (const name of Object.keys(vars)) {
          text = text.replace('{' + name + '}', String(vars[name]))
        }
      }
      return text
    }

    /* ------------------------------------------------------- Selection action */

    function makeSelectionAction(ctx) {
      return function AiWordIntroSelectionAction(props) {
        const t = props.t || ((key) => key)
        function activate(mode) {
          let raw = null
          try { raw = props.readText() } catch { raw = null }
          if (raw === null) { props.dismiss(); return }
          const normalized = normalizeSelection(raw)
          if (!normalized) return
          const tooLong = normalized.length > MAX_SELECTION
          const context = tooLong ? '' : readSelectionContext(normalized)
          const anchor = tooLong ? '' : captureSelectionAnchor(normalized, props.sessionId || '')
          try {
            ctx.sidebarRight.openContent(KIND, {
              requestId: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8),
              word: tooLong ? normalized.slice(0, MAX_SELECTION) : normalized,
              selectedLength: normalized.length,
              overlong: tooLong,
              context,
              mode: mode === 'ask' ? 'ask' : 'explain',
              anchor,
            }, { key: 'ai-word-intro', destination: 'sidebar' })
            props.dismiss()
          } catch (error) {
            console.error('[ai-word-intro] open panel failed', error)
            props.dismiss()
          }
        }
        return h(React.Fragment, null,
          h('style', null, CSS),
          h('button', {
            type: 'button',
            className: 'aiwi-sel-action',
            'aria-label': t('actionTitle'),
            title: t('actionTitle'),
            onPointerDown: (event) => { event.preventDefault() },
            onClick: () => activate('explain'),
            onContextMenu: (event) => {
              event.preventDefault()
              event.stopPropagation()
              activate('ask')
            },
          }, h(SparkleIcon, { size: 13 }), t('action')))
      }
    }

    /* ---------------------------------------------------------- Settings view */

    function SettingsView(props) {
      const t = props.t
      const config = props.state && props.state.config ? props.state.config : {}
      const [provider, setProvider] = useState(config.provider === 'custom' ? 'custom' : 'deepseek')
      const [endpoint, setEndpoint] = useState(config.endpoint || '')
      const [model, setModel] = useState(config.model || '')
      const [contextEnabled, setContextEnabled] = useState(config.contextEnabled === true)
      const [outputFile, setOutputFile] = useState(config.outputFile || '')
      const [confirmTurns, setConfirmTurns] = useState(String(config.confirmTurns ?? DEFAULT_CONFIRM_TURNS))
      const [apiKey, setApiKey] = useState('')
      const [busyKind, setBusyKind] = useState(null)
      const [notice, setNotice] = useState(null)
      const keyConfigured = props.state && props.state.keyConfigured === true

      async function postJson(url, body) {
        const response = await fetch(url, {
          method: 'POST',
          headers: { 'content-type': 'application/json', accept: 'application/json' },
          body: JSON.stringify(body),
        })
        let data = null
        try { data = await response.json() } catch { data = null }
        if (!data) return { ok: false, error: 'http_' + response.status, message: 'HTTP ' + response.status }
        if (!response.ok && data.ok !== false) return { ok: false, error: data.error || 'http_' + response.status, message: data.message || 'HTTP ' + response.status }
        return data
      }

      async function save() {
        if (busyKind) return
        const turnsNumber = Number(confirmTurns)
        if (String(confirmTurns).trim() === '' || !Number.isInteger(turnsNumber) || turnsNumber < 0 || turnsNumber > MAX_CONFIRM_TURNS) {
          setNotice({ kind: 'error', text: t('confirmTurnsInvalid') })
          return
        }
        setBusyKind('saving')
        setNotice(null)
        try {
          const payload = {
            provider,
            endpoint: endpoint.trim(),
            model: model.trim(),
            contextEnabled,
            outputFile: outputFile.trim(),
            confirmTurns: turnsNumber,
          }
          if (apiKey.trim()) payload.apiKey = apiKey.trim()
          const data = await postJson('/ai-word-intro/settings', payload)
          if (data.ok === true) {
            setApiKey('')
            if (props.onSaved) props.onSaved({ config: data.config, keyConfigured: data.keyConfigured })
          } else {
            setNotice({ kind: 'error', text: data.message || t('saveFailed') })
          }
        } catch (error) {
          setNotice({ kind: 'error', text: (error && error.message) || t('saveFailed') })
        }
        setBusyKind(null)
      }

      async function testConnection() {
        if (busyKind) return
        setBusyKind('testing')
        setNotice(null)
        try {
          const payload = { provider, endpoint: endpoint.trim(), model: model.trim() }
          if (apiKey.trim()) payload.apiKey = apiKey.trim()
          const data = await postJson('/ai-word-intro/test', payload)
          if (data.ok === true) setNotice({ kind: 'ok', text: t('testOk') + (data.reply ? '：' + data.reply : '') })
          else setNotice({ kind: 'error', text: (data.message || t('testFail')) })
        } catch (error) {
          setNotice({ kind: 'error', text: (error && error.message) || t('testFail') })
        }
        setBusyKind(null)
      }

      async function clearKey() {
        if (busyKind) return
        setBusyKind('clearing')
        setNotice(null)
        try {
          const data = await postJson('/ai-word-intro/settings', { clearKey: true })
          if (data.ok === true) {
            setApiKey('')
            if (props.onSaved) props.onSaved({ config: data.config, keyConfigured: data.keyConfigured })
            else setNotice({ kind: 'ok', text: t('keyCleared') })
          } else setNotice({ kind: 'error', text: data.message || t('saveFailed') })
        } catch (error) {
          setNotice({ kind: 'error', text: (error && error.message) || t('saveFailed') })
        }
        setBusyKind(null)
      }

      function changeProvider(value) {
        setProvider(value)
        setNotice(null)
        if (value === 'deepseek') {
          setEndpoint('https://api.deepseek.com/v1/chat/completions')
          setModel('deepseek-chat')
        }
      }

      const busy = Boolean(busyKind)

      return h('div', { className: 'aiwi-settings' },
        h('h3', { className: 'aiwi-settings-title' }, t('settingsTitle')),
        h('p', { className: 'aiwi-help' }, t('settingsHint')),

        h('label', { className: 'aiwi-field' },
          h('span', { className: 'aiwi-label' }, t('provider')),
          h('select', { className: 'aiwi-select', value: provider, onChange: (event) => changeProvider(event.target.value) },
            h('option', { value: 'deepseek' }, t('providerDeepseek')),
            h('option', { value: 'custom' }, t('providerCustom')))),

        h('label', { className: 'aiwi-field' },
          h('span', { className: 'aiwi-label' }, t('endpoint')),
          h('input', {
            className: 'aiwi-text-input', type: 'url', value: endpoint, spellCheck: false, autoCapitalize: 'off',
            placeholder: t('endpointPlaceholder'), onChange: (event) => setEndpoint(event.target.value),
          }),
          h('p', { className: 'aiwi-help' }, t('endpointHint'))),

        h('label', { className: 'aiwi-field' },
          h('span', { className: 'aiwi-label' }, t('model')),
          h('input', {
            className: 'aiwi-text-input', type: 'text', value: model, spellCheck: false, autoCapitalize: 'off',
            placeholder: t('modelPlaceholder'), onChange: (event) => setModel(event.target.value),
          })),

        h('label', { className: 'aiwi-field' },
          h('span', { className: 'aiwi-label' }, t('apiKey')),
          h('input', {
            className: 'aiwi-text-input', type: 'password', value: apiKey, autoComplete: 'off', spellCheck: false,
            placeholder: keyConfigured ? t('apiKeyPlaceholderKeep') : t('apiKeyPlaceholderNew'),
            onChange: (event) => setApiKey(event.target.value),
          }),
          h('p', { className: 'aiwi-help' }, (keyConfigured ? t('keyConfigured') + '。 ' : '') + t('apiKeyHint')),
          keyConfigured ? h('div', { className: 'aiwi-row' },
            h('button', { type: 'button', className: 'aiwi-button', disabled: busy, onClick: clearKey }, t('clearKey'))) : null),

        h('label', { className: 'aiwi-switch-row' },
          h('input', {
            type: 'checkbox', className: 'aiwi-checkbox', checked: contextEnabled,
            onChange: (event) => setContextEnabled(event.target.checked),
          }),
          h('span', null,
            h('span', { className: 'aiwi-label' }, t('contextToggle')),
            h('span', { className: 'aiwi-help' }, t('contextHint')))),

        h('label', { className: 'aiwi-field' },
          h('span', { className: 'aiwi-label' }, t('confirmTurns')),
          h('input', {
            className: 'aiwi-text-input aiwi-number-input', type: 'number', min: 0, max: MAX_CONFIRM_TURNS, step: 1,
            value: confirmTurns, onChange: (event) => setConfirmTurns(event.target.value),
          }),
          h('p', { className: 'aiwi-help' }, t('confirmTurnsHint'))),

        h('label', { className: 'aiwi-field' },
          h('span', { className: 'aiwi-label' }, t('outputFile')),
          h('input', {
            className: 'aiwi-text-input', type: 'text', value: outputFile, spellCheck: false, autoCapitalize: 'off',
            placeholder: 'D:\\notes\\未分类.md', onChange: (event) => setOutputFile(event.target.value),
          }),
          h('p', { className: 'aiwi-help' }, t('outputFileHint'))),

        notice ? h('div', {
          className: 'aiwi-notice ' + (notice.kind === 'ok' ? 'is-ok' : notice.kind === 'error' ? 'is-error' : 'is-info'),
          role: notice.kind === 'error' ? 'alert' : 'status',
        }, notice.text) : null,

        h('div', { className: 'aiwi-row' },
          h('button', { type: 'button', className: 'aiwi-button is-primary', disabled: busy, onClick: save }, busyKind === 'saving' ? t('saving') : t('save')),
          h('button', { type: 'button', className: 'aiwi-button', disabled: busy, onClick: testConnection }, busyKind === 'testing' ? t('testing') : t('test'))))
    }

    /* --------------------------------------------------------------- Panel */

    function makePanel(ctx) {
      return function AiWordIntroPanel(props) {
        const t = props.t || ((key) => key)
        const tabInfo = typeof props.useTabInfo === 'function' ? props.useTabInfo() : null
        const nav = tabInfo && tabInfo.tab ? tabInfo.tab.navigation : null
        const params = (nav && nav.params) || {}
        const revision = nav ? nav.revision : 0
        const word = typeof params.word === 'string' ? params.word : ''
        const overlong = params.overlong === true
        const selectedLength = typeof params.selectedLength === 'number' ? params.selectedLength : word.length
        const mode = params.mode === 'ask' ? 'ask' : 'explain'
        const useChatHook = typeof props.useChat === 'function' ? props.useChat : NOOP_CHAT_HOOK
        const chatOrder = useChatHook((snapshot) => snapshot.order) || EMPTY_CHAT_ORDER
        const chatNodeStore = useChatHook((snapshot) => snapshot.nodes) || null

        const [messages, setMessages] = useState([])
        const [draft, setDraft] = useState('')
        const [busy, setBusy] = useState(false)
        const [canFollowup, setCanFollowup] = useState(false)
        const [awaitingQuestion, setAwaitingQuestion] = useState(false)
        const [settingsOpen, setSettingsOpen] = useState(false)
        const [serverState, setServerState] = useState(null)
        const [stateError, setStateError] = useState('')
        const [stateStamp, setStateStamp] = useState(0)
        const [copyNote, setCopyNote] = useState('')

        const epochRef = useRef(0)
        const abortRef = useRef(null)
        const stopRequestedRef = useRef(false)
        const historyRef = useRef([])
        const seqRef = useRef(0)
        const chatRef = useRef(null)
        const inputRef = useRef(null)
        const copyTimerRef = useRef(null)
        const mountedRef = useRef(true)

        useEffect(() => {
          mountedRef.current = true
          return () => {
            mountedRef.current = false
            if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
            if (abortRef.current) { try { abortRef.current.abort() } catch { /* ignore */ } }
          }
        }, [])

        useEffect(() => {
          if (!awaitingQuestion || settingsOpen) return
          const input = inputRef.current
          if (input && typeof input.focus === 'function') {
            try { input.focus() } catch { /* ignore */ }
          }
        }, [awaitingQuestion, settingsOpen, revision])

        useEffect(() => {
          epochRef.current += 1
          const epoch = epochRef.current
          if (abortRef.current) { try { abortRef.current.abort() } catch { /* ignore */ } }
          abortRef.current = null
          historyRef.current = []
          setBusy(false)
          setCanFollowup(false)
          setAwaitingQuestion(false)
          setDraft('')
          setSettingsOpen(false)
          setCopyNote('')
          setMessages([])
          void refreshState(epoch)
          if (word && !overlong) {
            const selectionContext = typeof params.context === 'string' ? params.context : ''
            if (mode === 'ask') setAwaitingQuestion(true)
            else beginInitial(epoch, word, selectionContext)
          }
          return () => {
            if (abortRef.current) { try { abortRef.current.abort() } catch { /* ignore */ } }
          }
        }, [revision])

        async function refreshState(epoch) {
          try {
            const response = await fetch('/ai-word-intro/state', { headers: { accept: 'application/json' }, cache: 'no-store' })
            let data = null
            try { data = await response.json() } catch { data = null }
            if (!response.ok || !data || data.ok !== true) throw new Error((data && data.message) || ('HTTP ' + response.status))
            if (!mountedRef.current) return
            if (epoch !== undefined && epoch !== epochRef.current) return
            setServerState({ config: data.config, keyConfigured: data.keyConfigured === true })
            setStateError('')
            setStateStamp((value) => value + 1)
          } catch (error) {
            if (!mountedRef.current) return
            if (epoch !== undefined && epoch !== epochRef.current) return
            setStateError((error && error.message) || String(error))
          }
        }

        function updateMessage(id, patch) {
          if (!mountedRef.current) return
          setMessages((previous) => previous.map((message) => message.id === id
            ? { ...message, ...(typeof patch === 'function' ? patch(message) : patch) }
            : message))
        }

        async function runRequest(turn, requestBody) {
          const epoch = turn.epoch
          const controller = new AbortController()
          if (abortRef.current) { try { abortRef.current.abort() } catch { /* ignore */ } }
          abortRef.current = controller
          stopRequestedRef.current = false
          const historyBefore = historyRef.current.slice()
          setBusy(true)
          let text = ''
          let streamedDone = false

          try {
            const response = await fetch('/ai-word-intro/explain', {
              method: 'POST',
              headers: { 'content-type': 'application/json', accept: 'text/event-stream' },
              body: JSON.stringify(requestBody),
              signal: controller.signal,
            })
            if (!response.ok) {
              let payload = null
              try { payload = await response.json() } catch { payload = null }
              const error = new Error((payload && (payload.message || payload.error)) || ('HTTP ' + response.status))
              error.code = (payload && payload.error) || ('http_' + response.status)
              throw error
            }
            const contentType = (response.headers.get('content-type') || '').toLowerCase()
            if (!contentType.includes('text/event-stream') || !response.body) {
              let payload = null
              try { payload = await response.json() } catch { payload = null }
              const error = new Error((payload && (payload.message || payload.error)) || '服务返回了无法识别的响应。')
              error.code = (payload && payload.error) || 'invalid_response'
              throw error
            }
            const reader = response.body.getReader()
            const decoder = new TextDecoder()
            let buffer = ''
            const handleBlock = (block) => {
              for (const rawLine of block.split('\n')) {
                const line = rawLine.replace(/\r$/, '')
                if (!line.startsWith('data:')) continue
                const data = line.slice(5).trim()
                if (!data) continue
                let event
                try { event = JSON.parse(data) } catch { continue }
                if (!event || typeof event !== 'object') continue
                if (event.type === 'start') {
                  if ((turn.kind === 'initial' || turn.kind === 'ask') && typeof event.prompt === 'string') {
                    historyRef.current = [{ role: 'user', content: event.prompt }]
                  }
                } else if (event.type === 'delta') {
                  if (typeof event.text === 'string' && event.text) {
                    text += event.text
                    updateMessage(turn.assistantId, { text })
                  }
                } else if (event.type === 'done') {
                  streamedDone = true
                } else if (event.type === 'error') {
                  const error = new Error(event.message || '请求失败。')
                  error.code = event.code || 'upstream_error'
                  throw error
                }
              }
            }
            for (;;) {
              const { value, done } = await reader.read()
              if (done) break
              buffer += decoder.decode(value, { stream: true })
              buffer = buffer.replace(/\r\n/g, '\n')
              let boundary
              while ((boundary = buffer.indexOf('\n\n')) >= 0) {
                const block = buffer.slice(0, boundary)
                buffer = buffer.slice(boundary + 2)
                if (block.trim()) handleBlock(block)
              }
            }
            if (buffer.trim()) handleBlock(buffer)
            if (!streamedDone) {
              const error = new Error('连接中断，回答尚未完整返回。请重试。')
              error.code = 'stream_interrupted'
              throw error
            }
            if (!text.trim()) {
              const error = new Error('接口没有返回内容。请重试，或在设置中更换模型。')
              error.code = 'empty_response'
              throw error
            }
            if (!mountedRef.current || epoch !== epochRef.current || abortRef.current !== controller) return
            if (turn.kind === 'initial' || turn.kind === 'ask') {
              const fallback = turn.kind === 'ask' ? (turn.question || '') : ('请介绍这个词语：' + word)
              const base = historyRef.current.length > 0 ? historyRef.current : [{ role: 'user', content: fallback }]
              historyRef.current = [...base, { role: 'assistant', content: text }]
            } else {
              historyRef.current = [...historyBefore, { role: 'user', content: turn.question }, { role: 'assistant', content: text }]
            }
            updateMessage(turn.assistantId, { text, pending: false, status: 'done', errorMessage: '', errorCode: '' })
            setCanFollowup(true)
          } catch (error) {
            if (epoch !== epochRef.current || !mountedRef.current) return
            if (abortRef.current !== controller) return
            if (controller.signal.aborted && stopRequestedRef.current) {
              if (text.trim()) {
                if (turn.kind === 'initial' || turn.kind === 'ask') {
                  const fallback = turn.kind === 'ask' ? (turn.question || '') : ('请介绍这个词语：' + word)
                  const base = historyRef.current.length > 0 ? historyRef.current.filter((m) => m.role === 'user') : [{ role: 'user', content: fallback }]
                  historyRef.current = [...base, { role: 'assistant', content: text }]
                } else {
                  historyRef.current = [...historyBefore, { role: 'user', content: turn.question }, { role: 'assistant', content: text }]
                }
                updateMessage(turn.assistantId, { text, pending: false, status: 'stopped' })
                setCanFollowup(true)
              } else {
                historyRef.current = historyBefore
                updateMessage(turn.assistantId, {
                  pending: false,
                  status: 'stopped',
                  retryKind: turn.kind,
                  retryQuestion: turn.question || '',
                })
                setCanFollowup(historyBefore.length > 0)
              }
            } else {
              const code = (error && error.code) || 'request_failed'
              const message = (error && error.message) || String(error)
              historyRef.current = historyBefore
              updateMessage(turn.assistantId, {
                pending: false,
                status: code === 'not_configured' || code === 'invalid_endpoint' ? 'config-missing' : 'error',
                errorCode: code,
                errorMessage: message,
                retryKind: turn.kind,
                retryQuestion: turn.question || '',
              })
              setCanFollowup(historyBefore.length > 0)
            }
          } finally {
            if (epoch === epochRef.current && mountedRef.current && abortRef.current === controller) {
              abortRef.current = null
              setBusy(false)
            }
          }
        }

        function buildConfirmInfo(question) {
          if (!isConfirmQuestion(question)) return null
          const raw = serverState && serverState.config ? serverState.config.confirmTurns : DEFAULT_CONFIRM_TURNS
          const requestedNumber = Number(raw)
          const requested = Number.isFinite(requestedNumber)
            ? Math.max(0, Math.min(MAX_CONFIRM_TURNS, Math.trunc(requestedNumber)))
            : DEFAULT_CONFIRM_TURNS
          const mainHistory = collectRecentMainTurns(chatOrder, chatNodeStore, requested)
          return {
            requested,
            used: mainHistory.filter((message) => message.role === 'user').length,
            mainHistory,
          }
        }

        function beginInitial(epoch, wordValue, contextValue) {
          historyRef.current = []
          const userId = ++seqRef.current
          const assistantId = ++seqRef.current
          setMessages([
            { id: userId, role: 'user', text: t('userIntro') + ' ' + wordValue },
            { id: assistantId, role: 'assistant', text: '', pending: true, status: 'streaming' },
          ])
          stopRequestedRef.current = false
          void runRequest({ kind: 'initial', epoch, assistantId }, { word: wordValue, context: contextValue || '' })
        }

        function beginAsk(epoch, wordValue, contextValue, question) {
          const confirmInfo = buildConfirmInfo(question)
          historyRef.current = []
          const userId = ++seqRef.current
          const assistantId = ++seqRef.current
          const userMessage = { id: userId, role: 'user', text: question }
          if (confirmInfo) {
            userMessage.confirmTurnsUsed = confirmInfo.used
            userMessage.confirmTurnsRequested = confirmInfo.requested
          }
          setMessages([
            userMessage,
            { id: assistantId, role: 'assistant', text: '', pending: true, status: 'streaming' },
          ])
          setAwaitingQuestion(false)
          stopRequestedRef.current = false
          const body = { mode: 'ask', word: wordValue, context: contextValue || '', question }
          if (confirmInfo) body.mainHistory = confirmInfo.mainHistory
          void runRequest({ kind: 'ask', epoch, assistantId, question }, body)
        }

        function sendQuestion() {
          if (busy || abortRef.current) return
          const question = draft.trim()
          if (!question) return
          if (historyRef.current.length === 0) {
            if (!awaitingQuestion && mode !== 'ask') return
            setDraft('')
            beginAsk(epochRef.current, word, typeof params.context === 'string' ? params.context : '', question)
            return
          }
          setDraft('')
          const confirmInfo = buildConfirmInfo(question)
          const userId = ++seqRef.current
          const assistantId = ++seqRef.current
          const userMessage = { id: userId, role: 'user', text: question }
          if (confirmInfo) {
            userMessage.confirmTurnsUsed = confirmInfo.used
            userMessage.confirmTurnsRequested = confirmInfo.requested
          }
          setMessages((previous) => [
            ...previous,
            userMessage,
            { id: assistantId, role: 'assistant', text: '', pending: true, status: 'streaming' },
          ])
          stopRequestedRef.current = false
          const body = {
            word,
            question,
            history: historyRef.current.slice(),
          }
          if (confirmInfo) body.mainHistory = confirmInfo.mainHistory
          void runRequest({ kind: 'followup', epoch: epochRef.current, assistantId, question }, body)
        }

        function stopGeneration() {
          if (!abortRef.current) return
          stopRequestedRef.current = true
          try { abortRef.current.abort() } catch { /* ignore */ }
        }

        function retryMessage(message) {
          if (busy) return
          if (message.status === 'config-missing') { setSettingsOpen(true); return }
          if (message.retryKind === 'initial') {
            beginInitial(epochRef.current, word, typeof params.context === 'string' ? params.context : '')
            return
          }
          if (message.retryKind === 'ask' && message.retryQuestion) {
            beginAsk(epochRef.current, word, typeof params.context === 'string' ? params.context : '', message.retryQuestion)
            return
          }
          if (message.retryKind === 'followup' && message.retryQuestion) {
            const question = message.retryQuestion
            const confirmInfo = buildConfirmInfo(question)
            const userId = ++seqRef.current
            const assistantId = ++seqRef.current
            const userMessage = { id: userId, role: 'user', text: question }
            if (confirmInfo) {
              userMessage.confirmTurnsUsed = confirmInfo.used
              userMessage.confirmTurnsRequested = confirmInfo.requested
            }
            setMessages((previous) => {
              const index = previous.findIndex((item) => item.id === message.id)
              if (index < 0) return previous
              const next = previous.slice()
              next.splice(index, 1)
              if (index > 0 && next[index - 1] && next[index - 1].role === 'user') next.splice(index - 1, 1)
              next.push(userMessage)
              next.push({ id: assistantId, role: 'assistant', text: '', pending: true, status: 'streaming' })
              return next
            })
            stopRequestedRef.current = false
            const body = {
              word,
              question,
              history: historyRef.current.slice(),
            }
            if (confirmInfo) body.mainHistory = confirmInfo.mainHistory
            void runRequest({ kind: 'followup', epoch: epochRef.current, assistantId, question }, body)
          }
        }

        function copyFromPanel() {
          let selected = ''
          try {
            const selection = window.getSelection()
            if (selection && !selection.isCollapsed && chatRef.current && selection.anchorNode && selection.focusNode
              && chatRef.current.contains(selection.anchorNode) && chatRef.current.contains(selection.focusNode)) {
              selected = selection.toString().trim()
            }
          } catch { selected = '' }
          let latest = ''
          for (let index = messages.length - 1; index >= 0; index--) {
            const message = messages[index]
            if (message.role === 'assistant' && typeof message.text === 'string' && message.text.trim()) { latest = message.text; break }
          }
          const text = selected || latest
          if (!text) return
          writeClipboard(text).then((ok) => {
            if (!mountedRef.current) return
            if (!ok) { setCopyNote(t('copyFailed')); return }
            setCopyNote(selected ? t('copiedSelection') : t('copiedAnswer'))
            if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current)
            copyTimerRef.current = window.setTimeout(() => { if (mountedRef.current) setCopyNote('') }, 2000)
          })
        }

        async function writeToNote(message) {
          if (!message || !message.text || message.writeState === 'writing' || message.writeState === 'written' || message.writeState === 'exists') return
          updateMessage(message.id, { writeState: 'writing', writeError: '' })
          try {
            const response = await fetch('/ai-word-intro/write', {
              method: 'POST',
              headers: { 'content-type': 'application/json', accept: 'application/json' },
              body: JSON.stringify({
                word,
                answer: message.text,
                anchor: params.anchor && typeof params.anchor === 'object' ? params.anchor : null,
              }),
            })
            let data = null
            try { data = await response.json() } catch { data = null }
            if (!response.ok || !data || data.ok !== true) throw new Error((data && data.message) || ('HTTP ' + response.status))
            updateMessage(message.id, {
              writeState: data.status === 'exists' ? 'exists' : 'written',
              writePath: data.path || '',
              writeError: '',
            })
            void loadNotes(true)
          } catch (error) {
            updateMessage(message.id, { writeState: 'error', writeError: (error && error.message) || t('writeFailed') })
          }
        }

        function handleSaved(payload) {
          setServerState({ config: payload.config, keyConfigured: payload.keyConfigured === true })
          setStateError('')
          setStateStamp((value) => value + 1)
          setSettingsOpen(false)
          void loadNotes(true)
          // Saving an output path, clearing a key, or changing settings while a
          // conversation already exists must not wipe that conversation. Only
          // start the first explanation when there is no answer yet.
          const hasAnswer = messages.some((message) => message.role === 'assistant'
            && typeof message.text === 'string' && message.text.length > 0)
          if (word && !overlong && !busy && !hasAnswer) {
            if (mode === 'ask') {
              historyRef.current = []
              setMessages([])
              setCanFollowup(false)
              setAwaitingQuestion(true)
            } else {
              beginInitial(epochRef.current, word, typeof params.context === 'string' ? params.context : '')
            }
          }
        }

        function renderAssistant(message) {
          const status = message.status
          let content = null
          if (status === 'config-missing') {
            content = h('div', { className: 'aiwi-missing' },
              h('div', { className: 'aiwi-missing-title' }, t('missingConfigTitle')),
              h('div', { className: 'aiwi-missing-hint' }, message.errorMessage || t('missingConfigHint')),
              h('button', { type: 'button', className: 'aiwi-button is-primary', onClick: () => setSettingsOpen(true) }, t('openSettings')))
          } else if (status === 'error') {
            content = h(React.Fragment, null,
              h('div', { className: 'aiwi-error', role: 'alert' }, message.errorMessage || t('requestFailed')),
              h('div', { className: 'aiwi-msg-actions' },
                h('button', { type: 'button', className: 'aiwi-button', onClick: () => retryMessage(message) }, t('retry')),
                h('button', { type: 'button', className: 'aiwi-button', onClick: () => setSettingsOpen(true) }, t('openSettings'))))
          } else if (status === 'stopped' && !message.text) {
            content = h(React.Fragment, null,
              h('div', { className: 'aiwi-msg-status' }, t('stopped')),
              h('div', { className: 'aiwi-msg-actions' },
                h('button', { type: 'button', className: 'aiwi-button', onClick: () => retryMessage(message) }, t('retry'))))
          } else {
            const state = message.writeState || 'idle'
            const label = state === 'writing' ? t('writing')
              : state === 'written' ? t('written')
              : state === 'exists' ? t('alreadyInNote')
              : state === 'error' ? t('writeRetry')
              : t('writeNote')
            content = h(React.Fragment, null,
              message.text
                ? h('div', { className: 'aiwi-answer' }, renderMarkdown(message.text), message.pending ? h('span', { className: 'aiwi-caret', 'aria-hidden': 'true' }) : null)
                : (message.pending ? h('div', { className: 'aiwi-typing', role: 'status', 'aria-label': t('thinking') }, h('i'), h('i'), h('i')) : null),
              !message.pending && message.text
                ? h('div', { className: 'aiwi-msg-actions' },
                    h('button', {
                      type: 'button',
                      className: 'aiwi-button',
                      disabled: state === 'writing' || state === 'written' || state === 'exists',
                      title: message.writePath || undefined,
                      onClick: () => { void writeToNote(message) },
                    }, label),
                    state === 'error' && message.writeError
                      ? h('span', { className: 'aiwi-msg-status is-error', role: 'status' }, message.writeError)
                      : null,
                    state === 'written' || state === 'exists'
                      ? h('span', { className: 'aiwi-msg-status', role: 'status' }, message.writePath || '')
                      : null)
                : null,
              status === 'stopped' && message.text
                ? h('div', { className: 'aiwi-msg-status' }, t('stopped'))
                : null)
          }
          return h('div', { className: 'aiwi-msg-assistant', key: message.id },
            h('div', { className: 'aiwi-msg-brand-row' }, h(SparkleIcon, { size: 15 }), h('span', null, t('brand'))),
            content)
        }

        const latestAnswer = (() => {
          for (let index = messages.length - 1; index >= 0; index--) {
            const message = messages[index]
            if (message.role === 'assistant' && typeof message.text === 'string' && message.text.trim()) return message.text
          }
          return ''
        })()
        const modelLabel = serverState && serverState.config ? serverState.config.model : ''
        const settingsKey = 'settings-' + stateStamp

        let body
        if (settingsOpen) {
          if (serverState) {
            body = h(SettingsView, {
              key: 'settings-' + stateStamp,
              t,
              state: serverState,
              onSaved: handleSaved,
            })
          } else if (stateError) {
            body = h('div', { className: 'aiwi-settings' },
              h('h3', { className: 'aiwi-settings-title' }, t('settingsTitle')),
              h('div', { className: 'aiwi-error', role: 'alert' }, t('settingsStateError') + '：' + stateError),
              h('div', { className: 'aiwi-row' },
                h('button', { type: 'button', className: 'aiwi-button', onClick: () => { void refreshState(epochRef.current) } }, t('reloadState'))))
          } else {
            body = h('div', { className: 'aiwi-settings' }, h('p', { className: 'aiwi-help' }, t('thinking')))
          }
        } else if (overlong) {
          body = h('div', { className: 'aiwi-chat-empty' },
            h('div', { className: 'aiwi-empty-title' }, t('tooLongTitle')),
            h('p', { className: 'aiwi-empty-hint' }, t('tooLongHint')),
            h('p', { className: 'aiwi-help' }, selectedLength + ' / ' + MAX_SELECTION))
        } else if (!word) {
          body = h('div', { className: 'aiwi-chat-empty' },
            h(SparkleIcon, { size: 28 }),
            h('div', { className: 'aiwi-empty-title' }, t('emptyTitle')),
            h('p', { className: 'aiwi-empty-hint' }, t('emptyHint')),
            h('button', { type: 'button', className: 'aiwi-button is-primary', onClick: () => setSettingsOpen(true) }, t('openSettings')))
        } else {
          body = h(React.Fragment, null,
            h('div', { className: 'aiwi-chat', ref: chatRef },
              awaitingQuestion
                ? h('div', { className: 'aiwi-awaiting' },
                    h('div', { className: 'aiwi-awaiting-title' }, t('awaitingTitle')),
                    h('p', { className: 'aiwi-awaiting-hint' }, t('awaitingHint').replace('{word}', word)),
                    h('p', { className: 'aiwi-help' }, t('awaitingConfirmHint')))
                : null,
              messages.map((message) => message.role === 'user'
                ? h('div', { className: 'aiwi-msg-user', key: message.id },
                    h('div', { className: 'aiwi-msg-user-stack' },
                      h('div', { className: 'aiwi-msg-user-bubble' }, message.text),
                      message.confirmTurnsRequested !== undefined
                        ? h('div', { className: 'aiwi-confirm-meta' },
                            t('confirmMeta')
                              .replace('{used}', String(message.confirmTurnsUsed || 0))
                              .replace('{requested}', String(message.confirmTurnsRequested)))
                        : null))
                : renderAssistant(message))),
            (awaitingQuestion || canFollowup || busy)
              ? h(React.Fragment, null,
                  h('div', { className: 'aiwi-composer' },
                    h('input', {
                      ref: inputRef,
                      className: 'aiwi-input', type: 'text', value: draft,
                      placeholder: awaitingQuestion ? t('askPlaceholder') : t('placeholder'),
                      'aria-label': awaitingQuestion ? t('askPlaceholder') : t('placeholder'), spellCheck: false,
                      onChange: (event) => setDraft(event.target.value),
                      onKeyDown: (event) => {
                        if (event.key === 'Enter' && !(event.nativeEvent && event.nativeEvent.isComposing)) {
                          event.preventDefault()
                          sendQuestion()
                        }
                      },
                    }),
                    busy ? h('button', { type: 'button', className: 'aiwi-button', onClick: stopGeneration }, t('stop')) : null,
                    h('button', {
                      type: 'button', className: 'aiwi-button is-primary',
                      disabled: busy || !draft.trim(), onClick: sendQuestion,
                    }, t('send'))),
                  h('div', { className: 'aiwi-footer' }, t('disclaimer')))
              : null)
        }

        return h(React.Fragment, null,
          h('style', null, CSS),
          h('div', { className: 'aiwi-panel' },
            h('div', { className: 'aiwi-header' },
              h('div', { className: 'aiwi-brand' },
                h(SparkleIcon, { size: 18 }),
                h('span', null, t('brand')),
                modelLabel ? h('span', { className: 'aiwi-brand-model' }, modelLabel) : null),
              h('div', { className: 'aiwi-header-actions' },
                h('button', {
                  type: 'button', className: 'aiwi-button', title: t('notesButtonTitle'),
                  onClick: () => { openNotesTab(ctx, {}) },
                }, t('notesButton')),
                h('button', {
                  type: 'button', className: 'aiwi-button', 'aria-label': t('copy'), title: t('copyTitle'),
                  disabled: !latestAnswer, onClick: copyFromPanel,
                }, t('copy')),
                h('button', {
                  type: 'button', className: 'aiwi-button', 'aria-pressed': settingsOpen ? 'true' : 'false',
                  onClick: () => setSettingsOpen((value) => !value),
                }, settingsOpen ? t('back') : t('settings')))),
            copyNote ? h('div', { className: 'aiwi-sr-status', role: 'status' }, copyNote) : null,
            body))
      }
    }

    /* ------------------------------------------------------ Notes overview UI */

    function NoteBookIcon(props) {
      const size = props && props.size ? props.size : 16
      return h('svg', { viewBox: '0 0 24 24', width: size, height: size, fill: 'none', 'aria-hidden': 'true', focusable: 'false' },
        h('path', { d: 'M7 3.75h7.5L18.5 8v12.25H7z', stroke: 'currentColor', strokeWidth: 1.6, strokeLinejoin: 'round' }),
        h('path', { d: 'M14.5 3.75V8h4M9.5 12h6M9.5 15.5h4', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }))
    }

    function makeNotesPanel(ctx) {
      return function AiWordIntroNotesPanel(props) {
        const t = props.t || ((key) => key)
        const info = typeof props.useTabInfo === 'function' ? props.useTabInfo() : null
        const nav = info && info.tab ? info.tab.navigation : null
        const params = (nav && nav.params) || {}
        const revision = nav ? nav.revision : 0
        const notes = useNotesSnapshot()
        const [query, setQuery] = useState('')
        const [focusId, setFocusId] = useState('')
        const rootRef = useRef(null)

        useEffect(() => {
          void loadNotes(true)
        }, [revision])

        useEffect(() => {
          const nextFocus = typeof params.focusId === 'string' ? params.focusId : ''
          setFocusId(nextFocus)
          if (nextFocus) setQuery('')
        }, [revision])

        useEffect(() => {
          if (!focusId || !notes.loaded) return
          const root = rootRef.current
          if (!root) return
          let target = null
          try {
            const escape = window.CSS && typeof window.CSS.escape === 'function'
              ? window.CSS.escape(focusId)
              : String(focusId).replace(/["\\]/g, '\\$&')
            target = root.querySelector('[data-aiwi-entry-id="' + escape + '"]')
          } catch { target = null }
          if (target && typeof target.scrollIntoView === 'function') {
            try { target.scrollIntoView({ block: 'center' }) } catch { /* ignore */ }
          }
        }, [focusId, notes.loaded, notes.stamp, query])

        const entries = Array.isArray(notes.entries) ? notes.entries : []
        const anchored = entries.filter((entry) => Array.isArray(entry.anchors) && entry.anchors.length > 0).length
        const normalizedQuery = query.trim().toLowerCase()
        const filtered = normalizedQuery
          ? entries.filter((entry) => String(entry.word || '').toLowerCase().includes(normalizedQuery)
              || String(entry.answer || '').toLowerCase().includes(normalizedQuery))
          : entries
        const focusMissing = Boolean(focusId) && notes.loaded && notes.exists && !notes.loading
          && !entries.some((entry) => entry.id === focusId)

        let content
        if (!notes.loaded && notes.loading) {
          content = h('div', { className: 'aiwi-notes-state' },
            h('div', { className: 'aiwi-notes-state-title' }, t('notesLoading')))
        } else if (notes.error) {
          content = h('div', { className: 'aiwi-notes-state' },
            h('div', { className: 'aiwi-notes-state-title' }, t('notesErrorTitle')),
            h('p', { className: 'aiwi-notes-state-hint aiwi-error', role: 'alert' }, notes.error),
            h('button', { type: 'button', className: 'aiwi-button is-primary', onClick: () => { void loadNotes(true) } }, t('notesRefresh')))
        } else if (!notes.configured) {
          content = h('div', { className: 'aiwi-notes-state' },
            h('div', { className: 'aiwi-notes-state-title' }, t('notesNoFileTitle')),
            h('p', { className: 'aiwi-notes-state-hint' }, t('notesNoFileHint')))
        } else if (!notes.exists || entries.length === 0) {
          content = h('div', { className: 'aiwi-notes-state' },
            h(NoteBookIcon, { size: 26 }),
            h('div', { className: 'aiwi-notes-state-title' }, t('notesEmpty')),
            h('p', { className: 'aiwi-notes-state-hint' }, t('notesEmptyHint')))
        } else if (filtered.length === 0) {
          content = h('div', { className: 'aiwi-notes-state' },
            h('div', { className: 'aiwi-notes-state-title' }, t('notesNoMatch')))
        } else {
          content = h('div', { className: 'aiwi-notes-list' },
            focusMissing ? h('div', { className: 'aiwi-notes-missing-focus', role: 'status' }, t('notesFocusMissing')) : null,
            filtered.map((entry) => {
              const anchors = Array.isArray(entry.anchors) ? entry.anchors : []
              const answer = typeof entry.answer === 'string' ? entry.answer : ''
              return h('article', {
                key: entry.id,
                className: 'aiwi-note-card' + (entry.id === focusId ? ' is-focused' : ''),
                'data-aiwi-entry-id': entry.id,
              },
                h('div', { className: 'aiwi-note-head' },
                  h('h4', { className: 'aiwi-note-word' }, entry.word || ''),
                  h('div', { className: 'aiwi-note-tags' },
                    anchors.length > 0
                      ? h('span', { className: 'aiwi-note-tag is-anchored' }, t('notesAnchored').replace('{count}', String(anchors.length)))
                      : h('span', { className: 'aiwi-note-tag' }, t('notesUnanchored')))),
                h('div', { className: 'aiwi-note-answer' },
                  answer
                    ? h('div', { className: 'aiwi-answer' }, renderMarkdown(answer))
                    : h('div', { className: 'aiwi-note-empty-answer' }, t('notesEmptyAnswer'))))
            }))
        }

        return h(React.Fragment, null,
          h('style', null, CSS),
          h('div', { className: 'aiwi-panel aiwi-notes', ref: rootRef },
            h('div', { className: 'aiwi-header' },
              h('div', { className: 'aiwi-notes-title-wrap' },
                h(NoteBookIcon, { size: 18 }),
                h('span', { className: 'aiwi-brand', style: { flex: '0 0 auto' } }, t('notesTitle'))),
              h('div', { className: 'aiwi-header-actions' },
                h('button', {
                  type: 'button', className: 'aiwi-button',
                  disabled: notes.loading,
                  onClick: () => { void loadNotes(true) },
                }, notes.loading ? t('thinking') : t('notesRefresh')))),
            h('div', { className: 'aiwi-notes-toolbar' },
              h('div', { className: 'aiwi-notes-count', title: notes.file || '' },
                t('notesCount').replace('{total}', String(notes.total || entries.length)).replace('{anchored}', String(anchored))),
              notes.exists && entries.length > 0
                ? h('input', {
                    className: 'aiwi-input aiwi-notes-search', type: 'search', value: query,
                    placeholder: t('notesSearch'), 'aria-label': t('notesSearch'),
                    onChange: (event) => setQuery(event.target.value),
                  })
                : null,
              h('p', { className: 'aiwi-notes-hint' }, t('notesHint'))),
            content))
      }
    }

    /* -------------------------------------------------- Inline quote markers */

    function makeNoteMarkers(ctx) {
      return function AiWordIntroNoteMarkers(props) {
        const t = props.t || ((key) => key)
        const sessionId = props.sessionId || ''
        const notes = useNotesSnapshot()
        const hostRef = useRef(null)

        useEffect(() => {
          void loadNotes(false)
        }, [])

        useEffect(() => {
          const host = hostRef.current
          if (!host) return undefined
          const view = host.ownerDocument.defaultView || window
          const contentRoot = host.closest('[data-conversation-content]')
            || host.closest('[data-conversation-scroll]')
            || host.ownerDocument
          const layer = host.ownerDocument.createElement('div')
          layer.className = 'aiwi-marker-layer'
          host.ownerDocument.body.appendChild(layer)
          let frame = 0
          let highlightApplied = false
          const clearHighlight = () => {
            if (!highlightApplied) return
            try { if (view.CSS && view.CSS.highlights) view.CSS.highlights.delete(HIGHLIGHT_NAME) } catch { /* ignore */ }
            highlightApplied = false
          }
          const render = () => {
            frame = 0
            while (layer.firstChild) layer.removeChild(layer.firstChild)
            clearHighlight()
            if (!sessionId || !Array.isArray(notes.entries) || notes.entries.length === 0) return
            const groups = new Map()
            for (const entry of notes.entries) {
              if (!entry || !Array.isArray(entry.anchors)) continue
              for (const anchor of entry.anchors) {
                if (!anchor || anchor.sessionId !== sessionId || !anchor.nodeKey) continue
                let hosts = []
                try {
                  if (typeof contentRoot.querySelectorAll === 'function') {
                    const escape = view.CSS && typeof view.CSS.escape === 'function'
                      ? view.CSS.escape(anchor.nodeKey)
                      : String(anchor.nodeKey).replace(/["\\]/g, '\\$&')
                    hosts = Array.from(contentRoot.querySelectorAll('[data-chat-node-key="' + escape + '"]'))
                  }
                } catch { hosts = [] }
                for (const hostEl of hosts) {
                  if (!groups.has(hostEl)) groups.set(hostEl, [])
                  groups.get(hostEl).push({ entryId: entry.id, word: entry.word || anchor.quote || '', anchor })
                }
              }
            }
            const highlightRanges = []
            for (const [hostEl, items] of groups) {
              let index
              try { index = buildTextIndex(hostEl) } catch { continue }
              const located = []
              for (const item of items) {
                let found = null
                try { found = locateAnchorRange(index, item.anchor) } catch { found = null }
                if (!found) continue
                located.push({ ...item, ...found })
                highlightRanges.push(found.range)
              }
              const byPos = new Map()
              for (const item of located) {
                if (!byPos.has(item.pos)) byPos.set(item.pos, [])
                byPos.get(item.pos).push(item)
              }
              for (const [pos, group] of byPos) {
                let rects = []
                try {
                  rects = Array.from(group[0].range.getClientRects()).filter((rect) =>
                    rect && rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < view.innerHeight
                    && rect.right > 0 && rect.left < view.innerWidth)
                } catch { rects = [] }
                if (rects.length === 0) continue
                const rect = rects[rects.length - 1]
                const btn = host.ownerDocument.createElement('button')
                btn.type = 'button'
                btn.className = 'aiwi-quote-marker'
                btn.dataset.aiwiMarker = '1'
                const count = group.length
                btn.textContent = count > 1 ? t('markerLabel') + ' ' + count : t('markerLabel')
                btn.title = count > 1
                  ? notesTickText(t, 'markerCountTitle', { count })
                  : notesTickText(t, 'markerTitle', { word: group[0].word })
                btn.setAttribute('aria-label', btn.title)
                let left = Math.round(rect.right + 3)
                let top = Math.round(rect.top - 15)
                if (left + 54 > view.innerWidth - 4) left = Math.max(4, Math.round(view.innerWidth - 58))
                if (top < 4) top = Math.round(Math.min(view.innerHeight - 22, rect.bottom + 1))
                btn.style.position = 'fixed'
                btn.style.left = left + 'px'
                btn.style.top = top + 'px'
                const entryIds = group.map((item) => item.entryId)
                btn.addEventListener('click', (event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  openNotesTab(ctx, { focusId: entryIds[0] })
                })
                layer.appendChild(btn)
              }
            }
            try {
              const HighlightCtor = typeof view.Highlight === 'function' ? view.Highlight : (typeof Highlight === 'function' ? Highlight : null)
              if (HighlightCtor && view.CSS && view.CSS.highlights && highlightRanges.length > 0) {
                const highlight = new HighlightCtor(...highlightRanges)
                view.CSS.highlights.set(HIGHLIGHT_NAME, highlight)
                highlightApplied = true
              }
            } catch { highlightApplied = false }
          }
          const schedule = () => {
            if (frame) return
            frame = view.requestAnimationFrame(render)
          }
          render()
          try { contentRoot.addEventListener('scroll', schedule, true) } catch { /* ignore */ }
          view.addEventListener('resize', schedule)
          let resizeObserver = null
          if (typeof view.ResizeObserver === 'function' && contentRoot.querySelector) {
            resizeObserver = new view.ResizeObserver(schedule)
            try { resizeObserver.observe(contentRoot) } catch { /* ignore */ }
            const flow = contentRoot.querySelector('[data-chat-flow]')
            if (flow) { try { resizeObserver.observe(flow) } catch { /* ignore */ } }
          }
          const mutationObserver = new view.MutationObserver((records) => {
            for (const record of records) {
              let target = record.target
              if (target && layer.contains(target)) continue
              schedule()
              return
            }
          })
          try { mutationObserver.observe(contentRoot, { childList: true, subtree: true, characterData: true }) } catch { /* ignore */ }
          return () => {
            if (frame) { try { view.cancelAnimationFrame(frame) } catch { /* ignore */ } }
            try { contentRoot.removeEventListener('scroll', schedule, true) } catch { /* ignore */ }
            view.removeEventListener('resize', schedule)
            if (resizeObserver) { try { resizeObserver.disconnect() } catch { /* ignore */ } }
            try { mutationObserver.disconnect() } catch { /* ignore */ }
            clearHighlight()
            try { layer.remove() } catch { /* ignore */ }
          }
        }, [sessionId, notes.entries, notes.loaded, t])

        return h(React.Fragment, null,
          h('style', null, CSS),
          h('span', { ref: hostRef, style: { display: 'none' }, 'data-aiwi-marker-layer-host': '1' }))
      }
    }

    /* -------------------------------------------------- Sidebar footer action */

    function makeNotesFooterAction(ctx) {
      return function AiWordIntroNotesFooterAction(props) {
        const t = props.t || ((key) => key)
        const wide = props.wide !== false
        return h(React.Fragment, null,
          h('style', null, CSS),
          h('button', {
            type: 'button',
            className: 'aiwi-footer-btn' + (wide ? '' : ' is-rail'),
            title: t('notesFooter'),
            'aria-label': t('notesFooter'),
            onClick: () => {
              if (!openNotesTab(ctx, {})) console.error('[ai-word-intro] notes overview could not open in the current layout')
            },
          }, h(NoteBookIcon, { size: 15 }), wide ? h('span', null, t('notesFooter')) : null))
      }
    }

    return {
      inject: ['slots', 'locale', 'sidebarRight', 'sidebarRightTabs'],
      __test: {
        isConfirmQuestion, extractBlockText, collectRecentMainTurns, DEFAULT_CONFIRM_TURNS, MAX_CONFIRM_TURNS,
        buildTextIndex, captureSelectionAnchor, locateAnchorRange, notesTickText,
        NOTES_KIND, NOTES_TAB_ID,
      },
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, 'zh', ZH), 'ai-word-intro: zh copy')
        ctx.effect(() => ctx.locale.register(NS, 'en', EN), 'ai-word-intro: en copy')

        const bundle = ctx.locale.bind(NS)
        ctx.effect(() => ctx.sidebarRightTabs.register({
          id: TAB_ID,
          kind: KIND,
          title: () => bundle('brand'),
        }), 'ai-word-intro: rightbar tab type')
        ctx.effect(() => ctx.sidebarRightTabs.register({
          id: NOTES_TAB_ID,
          kind: NOTES_KIND,
          title: () => bundle('notesTitle'),
          guide: [{
            id: 'aiwi-notes-overview',
            order: 40,
            title: () => bundle('notesGuideTitle'),
            description: () => bundle('notesGuideDesc'),
          }],
        }), 'ai-word-intro: notes tab type')

        ctx.slots.inject('conversation.chat.selection-actions', () => ctx.slots.register({
          name: 'conversation.chat.selection-actions',
          id: 'ai-word-intro',
          order: 20,
          locale: NS,
          label: () => bundle('action'),
        }, makeSelectionAction(ctx)))

        ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab',
          key: TAB_ID,
          locale: NS,
        }, makePanel(ctx)))

        ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register({
          name: 'sidebar.right.pane.tab',
          key: NOTES_TAB_ID,
          locale: NS,
        }, makeNotesPanel(ctx)))

        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'ai-word-intro-markers',
          order: 50,
          locale: NS,
          label: () => bundle('markerLabel'),
        }, makeNoteMarkers(ctx)))

        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'ai-word-intro-notes',
          order: 30,
          locale: NS,
          label: () => bundle('notesFooter'),
        }, makeNotesFooterAction(ctx)))
      },
    }
  },
})
