/* =========================================================================
 * AI 智慧機器人實作暨競賽營 — 網站設定檔
 * -------------------------------------------------------------------------
 * 所有會變動的活動資訊都集中在這個檔案。修改後重新整理網頁即可看到結果。
 *
 * 維護原則：
 *  1. 尚未確認的資訊一律保留 "待公告"，不要填入猜測值。
 *  2. 外部連結 url 留空字串 ""，網站會自動顯示「即將公開」或「報名尚未開放」。
 *  3. 絕對不要在這裡放入 API Key、密碼或任何學生個人資料。
 *  4. 字串請使用雙引號，每個項目結尾記得加逗號。
 * ========================================================================= */

window.CAMP_CONFIG = {
  /* ---------- 基本資訊 ---------- */
  site: {
    nameZh: "人工智慧機器人實作營",
    nameEn: "NTNU Embodied AI Robotics Camp",
    lab: "Intelligent Automatic Lab",
    tagline: "BUILD · LEARN · COMPETE",
    // 年份或梯次，例如 "2027 Winter"；未確定請保持 "待公告"
    edition: "待公告",
    // 首頁顯示的簡短日期；未確定時留空 ""
    dateShort: "2027.01.25 — 01.27",
    university: "國立臺灣師範大學",
    universityEn: "National Taiwan Normal University",
    department: "機電工程學系",
    departmentEn: "Department of Mechatronic Engineering",
    departmentUrl: "https://www.me.ntnu.edu.tw/",
    /* 校徽 / 系徽：請放入學校提供的「官方」檔案（建議 SVG 或透明背景 PNG），例如
     * "assets/img/brand/ntnu-logo.svg"。留空時只顯示文字標準字。請勿自行描繪或修改校徽。 */
    // 取自臺師大官網 logo-ntnu.png 之校徽部分；如取得官方向量檔（SVG/AI），請替換以獲得更清晰的顯示
    logo: "assets/img/brand/ntnu-emblem.png",
    // 機電工程學系系徽（取自系上舊海報）；留空則不顯示
    deptLogo: "assets/img/brand/me-dept-logo-web.png",
    logoAlt: "國立臺灣師範大學校徽",
  },

  /* ---------- 圖片 ----------
   * 首頁主視覺照片。請使用具使用權的 SO-ARM 101 真實照片，放到 assets/img/photos/。
   * 留空 "" 則隱藏主視覺圖片。
   */
  images: {
    hero: "assets/img/photos/so-arm101-lab.jpg",
    heroAlt: "實驗室中的 SO-ARM 101：前方紅色為附手持握把的 Leader 手臂，後方黃色為裝有腕部攝影機的 Follower 手臂",
    heroCaption: "實驗室實拍：紅色為 Leader，黃色為 Follower",
  },

  /* ---------- 影片 ----------
   * 建議 H.264 編碼的 .mp4、單檔 10 MB 以下，放在 assets/video/。留空 "" 則隱藏該影片區塊。
   * 影片會自動靜音循環播放，只在畫面中時播放，並提供暫停按鈕。
   */
  videos: {
    inference: "assets/video/so-arm101-inference.mp4",   // 首頁：SmolVLA 模型推論實測
    inferenceCaption: "",                                 // 留空使用預設說明
    hero: "assets/video/so-arm101-pick-cube.mp4",        // 首頁主視覺：SmolVLA 推論夾取方塊
    heroCaption: "AI 機器人自己夾取方塊（SmolVLA 推論實測）",
    bimanual: "assets/video/so-arm101-bimanual.mp4",     // 第一章：雙臂遙操作
    recording: "assets/video/so-arm101-recording-ui.mp4", // 第一章：資料錄製介面         // 技術區：遙操作
  },

  /* ---------- 活動資訊（報名專區） ---------- */
  event: [
    { label: "活動日期", en: "Date", value: "116 年 1 月 25 日（一）至 1 月 27 日（三）" },
    { label: "活動時間", en: "Time", value: "每日 09:00 – 17:00" },
    { label: "活動地點", en: "Venue", value: "國立臺灣師範大學 機電工程學系 1.5F 機電整合實驗室" },
    { label: "招生對象", en: "Eligibility", value: "高中職學生，15–18 歲（無須具備人工智慧或程式設計基礎）" },
    { label: "招生名額", en: "Capacity", value: "14 人" },
    { label: "活動費用", en: "Fee", value: "新臺幣 6,000 元" },
    { label: "報名期間", en: "Registration", value: "115 年 12 月 14 日（一）至 12 月 31 日（四）" },
    { label: "主辦單位", en: "Organizer", value: "國立臺灣師範大學 機電工程學系" },
    { label: "執行單位", en: "Host Lab", value: "Intelligent Automatic Lab" },
  ],

  /* ---------- 報名 ----------
   * formUrl：Google Forms 公開填答連結。留空時按鈕顯示「報名尚未開放」。
   * 報名資料只會存在 Google Forms，本網站不儲存任何個資。
   */
  registration: {
    formUrl: "https://forms.gle/GVWtn6BX3H71VfqRA",
    // 報名表單 QR Code 圖片（留空則不顯示）
    qrImage: "assets/img/registration-qr.png",
    openLabel: "立即報名",
    closedLabel: "報名尚未開放（12/14 開放）",
    note: "報名將透過 Google 表單進行。本網站不蒐集、不儲存任何報名者個人資料。",
  },

  /* ---------- 報名及退費須知 ----------
   * items：每條一項；sub 為子項目（可省略）
   */
  policy: {
    title: "報名及退費須知",
    items: [
      { text: "完成報名及繳費，並經主辦單位確認後，始視為報名成功。" },
      { text: "完成繳費後，若因個人因素無法參加營隊，退費標準如下：", sub: [
        "營隊開始日前申請退費：退還 90% 費用。",
        "營隊開始後，未逾全期課程三分之一：退還 50% 費用。",
        "營隊開始後，已逾全期課程三分之一：不予退費。",
      ] },
      { text: "營隊期間因個人因素請假或缺席，原則上不另提供單日退費及補課。" },
      { text: "若因故未能開辦營隊，將全額退還已繳費用。" },
      { text: "如需申請退費，請主動聯繫主辦單位，並依本校相關程序辦理。" },
    ],
    basis: "上述退費規定依教育部《專科以上學校推廣教育實施辦法》第十七條辦理，其他依法應予退費之情形，依相關法令辦理。",
  },

  /* ---------- 聯絡資訊 ---------- */
  contact: [
    { label: "聯絡人", value: "陳傑聖、郭羽庭、洪展誠" },
    { label: "電話", value: "02-7749-3494", href: "tel:+886277493494" },
    { label: "Email", value: "ialabrobot@gmail.com", href: "mailto:ialabrobot@gmail.com" },
    { label: "系所網站", value: "www.me.ntnu.edu.tw", href: "https://www.me.ntnu.edu.tw/" },
  ],

  /* ---------- 三天課程 ----------
   * 每個時段格式：{ time: "09:00–09:30", title: "課程內容", note: "備註", type: "..." }
   * type 可用：lecture（講授）、lab（實作）、break（休息/用餐）、event（活動）
   */
  program: [
    {
      day: "01",
      date: "01/25",
      theme: "BUILD",
      short: "控制",
      titleZh: "AI 機器人控制與資料收集",
      summary: "完成 AI 機器人校正與遙操作，開始錄製示範資料。",
      goal: "完成機器手臂校正、遙操作及初步示範資料錄製。",
      outcomes: ["完成 AI 機器人校正", "完成遙操作練習", "初步示範資料錄製"],
      sessions: [
        { time: "09:00–09:30", title: "學員報到、開幕與分組", note: "營隊說明及安全事項", type: "event" },
        { time: "09:30–10:00", title: "認識 AI 機器人與 AI 大腦（VLA）", note: "影像、指令與動作", type: "lecture" },
        { time: "10:00–12:00", title: "操作環境設定與手臂校正", note: "設備連線、遙操作練習", type: "lab" },
        { time: "12:00–13:00", title: "午餐時間", note: "", type: "break" },
        { time: "13:00–14:00", title: "競賽任務與資料收集說明", note: "攝影機及錄製設定", type: "lecture" },
        { time: "14:00–14:40", title: "示範資料收集（一）", note: "操作練習及資料錄製", type: "lab" },
        { time: "14:40–15:20", title: "示範資料收集（二）", note: "分組實作", type: "lab" },
        { time: "15:20–15:30", title: "休息時間", note: "", type: "break" },
        { time: "15:30–16:00", title: "資料回放與檢查", note: "影像與關節資料", type: "lab" },
        { time: "16:00–17:00", title: "示範資料補錄", note: "補足資料及確認進度", type: "lab" },
      ],
    },
    {
      day: "02",
      date: "01/26",
      theme: "LEARN",
      short: "訓練",
      titleZh: "人工智慧模型訓練",
      summary: "完成資料檢查，開始訓練各組專屬的 AI 機器人大腦。",
      goal: "完成資料錄製與檢查，啟動模型訓練，課後持續進行雲端訓練。",
      outcomes: ["完成示範資料錄製與檢查", "啟動 AI 大腦雲端訓練", "規劃成功率測試方法"],
      sessions: [
        { time: "09:00–09:30", title: "資料收集策略", note: "任務成功條件及場景變化", type: "lecture" },
        { time: "09:30–10:30", title: "示範資料收集（一）", note: "分組錄製", type: "lab" },
        { time: "10:30–10:40", title: "休息時間", note: "", type: "break" },
        { time: "10:40–12:00", title: "示範資料收集（二）", note: "補足示範資料", type: "lab" },
        { time: "12:00–13:00", title: "午餐時間", note: "", type: "break" },
        { time: "13:00–13:40", title: "資料品質檢查", note: "回放及排除異常資料", type: "lab" },
        { time: "13:40–14:30", title: "AI 模型訓練 - SmolVLA", note: "使用雲端運算資源", type: "lab" },
        { time: "14:30–15:20", title: "AI 模型原理 - SmolVLA", note: "視覺、語言與動作生成", type: "lecture" },
        { time: "15:20–15:30", title: "休息時間", note: "", type: "break" },
        { time: "15:30–16:00", title: "訓練參數與結果分析", note: "訓練誤差及模型儲存", type: "lecture" },
        { time: "16:00–17:00", title: "實驗設計與訓練進度確認", note: "成功率測試方法", type: "lecture" },
      ],
    },
    {
      day: "03",
      date: "01/27",
      theme: "COMPETE",
      short: "部署",
      titleZh: "AI 模型部署與 AI 機器人競賽",
      summary: "將訓練完成的 AI 模型部署到 AI 機器人上，完成測試與競賽。",
      goal: "完成 AI 模型部署、實機測試及 AI 機器人競賽。",
      outcomes: ["AI 模型實機部署", "完成效能測試", "參加 AI 機器人競賽與成果發表"],
      sessions: [
        { time: "09:00–09:30", title: "模型部署原理", note: "模型推論與動作輸出", type: "lecture" },
        { time: "09:30–10:30", title: "AI 模型實機部署 - SmolVLA", note: "載入各組模型", type: "lab" },
        { time: "10:30–10:40", title: "休息時間", note: "", type: "break" },
        { time: "10:40–12:00", title: "模型效能測試", note: "成功率及失敗原因", type: "lab" },
        { time: "12:00–13:00", title: "午餐時間", note: "", type: "break" },
        { time: "13:00–14:00", title: "賽前調整與練習", note: "實機測試及問題排除", type: "lab" },
        { time: "14:00–14:20", title: "競賽準備", note: "場地設定及出場順序", type: "event" },
        { time: "14:20–16:00", title: "AI 機器人競賽", note: "分組自主控制", type: "event" },
        { time: "16:00–16:40", title: "團隊成果發表", note: "實作成果及問題說明", type: "event" },
        { time: "16:40–17:00", title: "頒獎暨閉幕", note: "", type: "event" },
      ],
    },
  ],

  /* ---------- 競賽（暫定） ---------- */
  challenge: {
    levels: [
      { id: "01", title: "基礎物件搬運", en: "Pick & Place", desc: "將指定物件從起點穩定搬運至目標區域。" },
      { id: "02", title: "隨機位置挑戰", en: "Randomized Position", desc: "物件起始位置隨機配置，評估模型之泛化能力。" },
      { id: "03", title: "環境干擾挑戰", en: "Environmental Disturbance", desc: "於光線、背景或干擾物變化下執行任務，評估模型之穩健性。" },
    ],
    scoring: [
      { item: "基礎任務成功率", weight: 30 },
      { item: "隨機位置任務成功率", weight: 30 },
      { item: "環境干擾任務成功率", weight: 30 },
      { item: "成果說明與問題分析", weight: 10 },
    ],
    rules: [
      "各組使用營隊期間自行收集資料並訓練之模型。",
      "詳細規則將於營隊期間公布，主辦單位保留調整之權利。",
    ],
    awards: ["冠軍", "亞軍", "季軍", "最佳 AI 模型獎", "最佳工程團隊獎"],
    status: "以上規則及獎項均為暫定，正式內容以營隊公告為準。",
  },

  /* ---------- 排行榜 ----------
   * 串接方式（Google Sheets）：
   *  1. 建立試算表，第一列欄位名稱必須為：team, level1, level2, level3, report
   *     （分數請直接填「已加權後」的得分，例如 level1 滿分 30、report 滿分 10）
   *  2. 檔案 → 共用 → 發布到網路 → 選擇該工作表 → 格式選「逗號分隔值 (.csv)」
   *  3. 將產生的網址貼到下方 csvUrl。
   * 只能填寫隊伍名稱與分數，請勿放入學生姓名、學校或任何個資。
   */
  leaderboard: {
    csvUrl: "",
    refreshSeconds: 30,
    emptyMessage: "競賽尚未開始",
    emptySub: "正式競賽開始後，成績將即時同步於此。",
  },

  /* ---------- 教學資源（目前「不公開」，網站上不顯示）----------
   * 講義與工具連結僅供營隊內部使用。此資料保留供日後需要時使用；
   * 若要公開，請依 README「教學資源」一節把區塊加回 index.html。
   * links 中 url 留空即顯示「即將公開」。type 可用：github, huggingface, drive, pdf, video, web
   */
  resources: [
    {
      step: "01", title: "SO-ARM 101 組裝教學", en: "Assembly",
      desc: "零件清點、馬達安裝順序與 Leader / Follower 結構差異。",
      links: [
        { type: "pdf", label: "組裝講義", url: "" },
        { type: "video", label: "組裝影片", url: "" },
        { type: "github", label: "SO-ARM100 官方 Repository", url: "https://github.com/TheRobotStudio/SO-ARM100" },
      ],
    },
    {
      step: "02", title: "馬達設定與 Calibration", en: "Motor Setup",
      desc: "設定馬達 ID、校正關節零點，讓兩支手臂對齊。",
      links: [
        { type: "web", label: "LeRobot SO-101 文件", url: "https://huggingface.co/docs/lerobot/so101" },
        { type: "pdf", label: "校正步驟講義", url: "" },
      ],
    },
    {
      step: "03", title: "Leader & Follower 遙操作", en: "Teleoperation",
      desc: "用 Leader 手臂即時控制 Follower 手臂並設定攝影機。",
      links: [
        { type: "pdf", label: "遙操作講義", url: "" },
        { type: "video", label: "操作示範影片", url: "" },
      ],
    },
    {
      step: "04", title: "Dataset Recording", en: "Data Collection",
      desc: "錄製示範資料的流程、技巧與常見錯誤。",
      links: [
        { type: "pdf", label: "資料收集指南", url: "" },
        { type: "github", label: "營隊範例程式", url: "" },
      ],
    },
    {
      step: "05", title: "Dataset Visualization", en: "Data Review",
      desc: "在 Hugging Face 上檢視資料，判斷資料品質。",
      links: [
        { type: "huggingface", label: "資料集視覺化工具", url: "" },
      ],
    },
    {
      step: "06", title: "SmolVLA Training", en: "Model Training",
      desc: "使用雲端 GPU 訓練 SmolVLA，理解主要訓練參數。",
      links: [
        { type: "huggingface", label: "SmolVLA 模型頁面", url: "https://huggingface.co/lerobot/smolvla_base" },
        { type: "drive", label: "訓練 Notebook", url: "" },
      ],
    },
    {
      step: "07", title: "Model Deployment", en: "Deployment",
      desc: "將訓練完成的模型部署到實體手臂並測試成功率。",
      links: [
        { type: "pdf", label: "部署講義", url: "" },
      ],
    },
    {
      step: "08", title: "常見問題與異常排除", en: "Troubleshooting",
      desc: "馬達無回應、校正偏移、連線失敗等問題的排除方式。",
      links: [
        { type: "drive", label: "異常排除手冊", url: "" },
        { type: "github", label: "LeRobot Repository", url: "https://github.com/huggingface/lerobot" },
      ],
    },
  ],

  /* ---------- 常見問題 ---------- */
  faq: [
    { q: "沒有程式設計經驗可以參加嗎？", a: "可以。課程自 AI 機器人操作開始，程式相關步驟均由講師與助教引導，無須具備程式設計基礎。" },
    { q: "需要具備人工智慧相關知識嗎？", a: "不需要。課程以高中職學生可理解之方式介紹相關概念，並以實作為主。" },
    { q: "營隊需要自行攜帶電腦嗎？", a: "需要。請自行攜帶筆記型電腦，詳細規格將於錄取通知中說明。" },
    { q: "是否需要自行購買機器人設備？", a: "不需要自行購買。營隊期間使用的 SO-ARM 101 設備由主辦單位準備，詳細借用規定待公告。" },
    { q: "競賽是個人還是團隊進行？", a: "採團隊形式，各組共同完成 AI 機器人操作、資料收集、AI 大腦訓練與競賽。分組方式待公告。" },
    { q: "三天內會完成哪些作品？", a: "各組將完成示範資料集一份及專屬的 AI 機器人大腦（SmolVLA 模型）一個，並以該模型參與 AI Robot Challenge。" },
    { q: "是否提供參與證明？", a: "提供。完成營隊課程並參與競賽之學員，將獲頒參賽證明。" },
    { q: "如何進行報名？", a: "報名採 Google 表單線上報名，開放時間與連結將公告於本網站「活動報名」專區。" },
  ],
};
