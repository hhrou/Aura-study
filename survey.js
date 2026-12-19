// ============================================================
// Aura Study — 正式問卷題目檔（正式施測 phase=main 專用；前測不填正式問卷）
// 題目文字、選項與順序請只在此檔修改，不要動 index.html 的邏輯。
// 題目若有任何修改，請同時更新 SURVEY_VERSION，以便後台區分不同版本的資料。
// 題項依據：第三章表 3-8（PE、PA、PC、ATT、ITU）與表 3-9（背景題）。
// ============================================================

// 版本紀錄：
// main_v1_2026-12-04：正式問卷初版。
// main_v2_2026-12-20：BG2、BG5 題幹改為「第一次使用至今」，以明確定義使用期間；選項與其他題目皆未更動。
export const SURVEY_VERSION = "main_v2_2026-12-20";

// 作答尺度端點
const AGREE = { min: "非常不同意", max: "非常同意" };          // PC、ITU
const DEGREE = { min: "完全不具備", max: "非常具備" };         // PE、PA

// 注意力檢核題：受測者應選擇的分數（記錄作答值，是否據此排除由研究者於分析前決定）
export const ATTENTION_CHECK = { code: "ATTN", expected: 6 };

// 進入正式問卷前的轉場說明
export const SURVEY_INTRO =
  "五段對話已全部完成。接下來是一份整體問卷，請回想您剛才閱讀的五段對話，依照對 Aura 的整體印象作答，而不是只針對其中某一段。問卷共 5 頁，最後一頁為基本資料。";

// 構念題組：呈現順序為 PE、PA、PC、ATT、ITU（與第三章表 3-8 相同）
export const SURVEY_PAGES = [
  {
    id: "mind",
    type: "likert",
    instruction: "請根據您剛才閱讀的五段對話，評估您認為 Aura 在多大程度上具有下列特質或能力。",
    scale: DEGREE,
    items: [
      { code: "PE1", text: "感受到愉悅" },
      { code: "PE2", text: "感受到痛苦" },
      { code: "PE3", text: "具有個性" },
      { code: "PE4", text: "具有意識" },
      { code: "PE5", text: "產生渴望或願望" },
      { code: "PE6", text: "感受到害怕或恐懼" },
      { code: "PA1", text: "辨識他人的情緒" },
      { code: "PA2", text: "進行思考" },
      { code: "PA3", text: "記住事情" },
      { code: "PA4", text: "進行自我控制" },
      { code: "PA5", text: "進行規劃" },
      { code: "PA6", text: "具有道德判斷能力" },
    ],
  },
  {
    id: "pc",
    type: "likert",
    instruction: "請根據您剛才閱讀的五段對話，想像自己是對話中的使用者，評估您對下列敘述的同意程度。",
    scale: AGREE,
    items: [
      { code: "PC1", text: "與 Aura 互動時，我感到不安。" },
      { code: "PC2", text: "與 Aura 互動時，我有一種難以形容的害怕感。" },
      { code: "ATTN", text: "為確認作答品質，本題請直接選擇 6。" },
      { code: "PC3", text: "與 Aura 互動時，我有一種不自在、令人不舒服的感覺。" },
      { code: "PC4", text: "與 Aura 互動時，我感到某種威脅。" },
    ],
  },
  {
    id: "att",
    type: "semantic",
    // 作答說明與第三章第四節「（四）AI 陪伴使用態度」所列相同。
    instruction: "請根據您剛才閱讀的五段對話，評估您對於使用 Aura 作為 AI Companion 的整體看法。",
    items: [
      { code: "ATT1", text: "使用 Aura 作為 AI Companion 是一個……", min: "非常不好的想法", max: "非常好的想法" },
      { code: "ATT2", text: "使用 Aura 作為 AI Companion 是一個……", min: "非常不明智的想法", max: "非常明智的想法" },
      { code: "ATT3", text: "對於使用 Aura 作為 AI Companion 這個想法，我……", min: "非常不喜歡", max: "非常喜歡" },
      { code: "ATT4", text: "使用 Aura 作為 AI Companion 對我而言是……", min: "非常不愉快", max: "非常愉快" },
    ],
  },
  {
    id: "itu",
    type: "likert",
    instruction: "請假設 Aura 是一款實際可供使用的 AI Companion，並根據您剛才閱讀的五段對話，評估您對下列敘述的同意程度。",
    scale: AGREE,
    items: [
      { code: "ITU1", text: "我有意在未來使用它。" },
      { code: "ITU2", text: "我預期自己未來會使用它。" },
      { code: "ITU3", text: "我計畫在未來使用它。" },
    ],
  },
  { id: "bg", type: "background" },
];

// 背景題（第三章表 3-9）。單選題儲存選項序號（1 起算）；複選題儲存選項代碼陣列。
const FREQ = ["從未使用", "曾使用（平均每月一次或更少）", "每月數次", "每週一次", "每週數次", "每天一次", "每天數次"];
const DURATION = ["從未使用", "不滿 1 個月", "1～3 個月", "4～6 個月", "7～12 個月", "超過 1 年"];

export const BACKGROUND_SECTIONS = [
  {
    title: "AI Companion 使用經驗",
    note: "本研究所稱 AI Companion，是指主要用於陪伴、情感互動、日常聊天或建立持續互動關係的 AI 聊天服務。請依參與本研究前的實際使用經驗作答，本次閱讀 Aura 對話不列入計算。",
    questions: [
      { code: "BG1", type: "single", text: "您平均多久使用一次 AI Companion？", options: FREQ, gate: true },
      { code: "BG2", type: "single", text: "您第一次使用 AI Companion 至今大約多久？（即使中間曾停止使用，也請以第一次使用的時間計算）", options: DURATION, gatedBy: "BG1" },
      {
        code: "BG3", type: "multi", text: "您曾使用過哪些 AI Companion？（可複選）", gatedBy: "BG1",
        options: [
          { value: "replika", label: "Replika" },
          { value: "characterai", label: "Character.AI" },
          { value: "other", label: "其他（請填寫）", other: true },
          { value: "never", label: "從未使用過", exclusive: true },
        ],
      },
    ],
  },
  {
    title: "一般生成式 AI 使用經驗",
    note: "本研究所稱生成式 AI 工具，是指能依使用者輸入產生文字、圖片、程式碼或其他內容的 AI 工具，例如 ChatGPT、Gemini、Claude 等。請依參與本研究前的實際使用經驗作答。",
    questions: [
      { code: "BG4", type: "single", text: "您平均多久使用一次生成式 AI 工具？", options: FREQ, gate: true },
      { code: "BG5", type: "single", text: "您第一次使用生成式 AI 工具至今大約多久？（即使中間曾停止使用，也請以第一次使用的時間計算）", options: DURATION, gatedBy: "BG4" },
      {
        code: "BG6", type: "multi", text: "您曾使用過哪些生成式 AI 工具？（可複選）", gatedBy: "BG4",
        options: [
          { value: "chatgpt", label: "ChatGPT" },
          { value: "gemini", label: "Gemini" },
          { value: "claude", label: "Claude" },
          { value: "copilot", label: "Microsoft Copilot" },
          { value: "perplexity", label: "Perplexity" },
          { value: "other", label: "其他（請填寫）", other: true },
          { value: "never", label: "從未使用過", exclusive: true },
        ],
      },
    ],
  },
  {
    title: "基本資料",
    note: "",
    questions: [
      { code: "BG7", type: "single", text: "您的年齡為何？", options: ["18～24 歲", "25～34 歲", "35～44 歲", "45～54 歲", "55～64 歲", "65 歲以上"] },
      { code: "BG8", type: "single", text: "您的性別為何？", options: ["男性", "女性", "非二元／其他性別認同", "不願回答"] },
      { code: "BG9", type: "single", text: "您的最高教育程度為何？", options: ["高中職以下", "專科", "大學", "碩士", "博士", "其他"] },
    ],
  },
];

// 供後台匯出 CSV 使用的欄位順序
export const SURVEY_ITEM_CODES = SURVEY_PAGES
  .filter(p => p.items)
  .flatMap(p => p.items.map(i => i.code));
export const BACKGROUND_CODES = BACKGROUND_SECTIONS.flatMap(s => s.questions.map(q => q.code));
export const MULTI_OPTIONS = Object.fromEntries(
  BACKGROUND_SECTIONS.flatMap(s => s.questions.filter(q => q.type === "multi").map(q => [q.code, q.options.map(o => o.value)]))
);
