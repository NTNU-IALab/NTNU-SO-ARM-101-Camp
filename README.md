# 臺師大人工智慧機器人實作營｜NTNU Embodied AI Robotics Camp

**我的第一台 AI 機器人** — 國立臺灣師範大學機電工程學系主辦、Intelligent Automatic Lab 執行的高中職學生 AI 機器人營隊。

**活動網站：<https://ntnu-ialab.github.io/NTNU-SO-ARM-101-Camp/>**

三天實作課程，使用開源機器手臂 SO-ARM 101 與 Hugging Face LeRobot / SmolVLA，帶領學員親手遙操作機器手臂、蒐集示範資料、訓練 AI 模型，最後讓機器人自主完成任務。無須程式或人工智慧基礎。

| 項目 | 內容 |
| --- | --- |
| 活動日期 | 2027 年 1 月 25 日（一）至 1 月 27 日（三），每日 09:00 – 17:00 |
| 活動地點 | 國立臺灣師範大學 機電工程學系 1.5F 機電整合實驗室 |
| 招生對象 | 高中職學生（15–18 歲） |
| 招生名額 | 14 人 |
| 活動費用 | 新臺幣 6,000 元 |
| 報名期間 | 2026 年 12 月 14 日（一）至 2027 年 1 月 15 日（五） |

報名方式、課程規劃與常見問題請見[活動網站](https://ntnu-ialab.github.io/NTNU-SO-ARM-101-Camp/)。

## 關於這個 Repository

此處為活動網站的原始碼，以純靜態 HTML / CSS / JavaScript 撰寫，透過 GitHub Pages 發布。

- `index.html`：頁面結構、SEO 標籤與結構化資料（JSON-LD）
- `assets/js/config.js`：所有活動資訊（日期、費用、課程表、常見問題、報名連結）
- `assets/js/main.js`：頁面互動與內容渲染
- `sitemap.xml`：提供搜尋引擎的網站地圖

修改 `config.js` 中的日期、地點、費用、報名連結或常見問題時，請同步更新 `index.html` 內的 JSON-LD 與本檔案。

## 相關資源

- [SO-ARM100 / SO-ARM101](https://github.com/TheRobotStudio/SO-ARM100)
- [LeRobot](https://github.com/huggingface/lerobot)
- [SmolVLA](https://huggingface.co/lerobot/smolvla_base)
