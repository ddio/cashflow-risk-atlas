# 現金流風險圖鑑 (Cashflow Risk Atlas)

> An interactive project about time, compounding, and the real risk of not having cash when life happens.

一個互動式的金融風險教育工具，幫助使用者理解時間、複利與現金流動性之間的關係。

## 🎯 專案目標

本專案旨在透過三個互動式圖表，以視覺化方式呈現不同金融工具的特性與風險：

1. **投資工具成長比較**：展示定存、儲蓄險、大盤ETF在相同本金下的成長差異
2. **現金可用性時間軸**：說明不同生活事件對現金需求的影響
3. **複利分布圖**：比較ETF的報酬範圍與定存的穩定性

## 🛠️ 技術棧

- **Framework**: Nuxt 4
- **Language**: TypeScript
- **UI**: Vue 3 (Composition API)
- **Charts**: Chart.js + vue-chartjs
- **Design**: Mobile-first responsive design
- **Locale**: 繁體中文 (zh-TW)

## 📱 功能特色

### 1. 投資工具成長比較
- 調整投資年數（0-20年）
- 切換通貨膨脹調整
- 即時顯示三種工具的報酬差異
- 視覺化成長曲線

### 2. 現金可用性時間軸
- 選擇可能發生的生活事件：
  - 失業緊急備用金
  - 醫療支出
  - 長期照護
  - 搬家/換屋
- 顯示各事件的現金需求與緊急程度
- 提供風險警告與建議

### 3. 複利分布圖
- 調整投資期間（5-20年）
- 比較 ETF 最佳/中位/最差情境
- 對比定存的穩定報酬
- 展示風險與報酬的權衡

## 🚀 快速開始

### 安裝依賴

```bash
npm install
```

### 開發模式

```bash
npm run dev
```

專案將在 http://localhost:3000 啟動

### 建置生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

## 📂 專案結構

```
cashflow-risk-atlas/
├── app/
│   └── app.vue                 # 主應用程式進入點
├── components/
│   ├── InvestmentGrowthChart.vue        # 投資成長比較圖表
│   ├── CashAvailabilityChart.vue        # 現金可用性圖表
│   └── CompoundingDistributionChart.vue # 複利分布圖表
├── assets/
│   └── css/
│       └── main.css            # 全域樣式（mobile-first）
├── nuxt.config.ts              # Nuxt 設定檔
└── package.json                # 專案依賴
```

## 🎨 設計原則

### Mobile-First
- 所有互動元素至少 44x44px (符合觸控標準)
- 使用大型、易點擊的按鈕和滑桿
- 響應式設計，優先考慮行動裝置體驗

### 無障礙設計
- 語意化 HTML
- 適當的色彩對比
- 鍵盤導航支援

### 繁體中文優先
- 所有文字內容使用繁體中文
- 金額格式使用台灣慣例
- 數字格式使用千分位分隔

## ⚠️ 免責聲明

本網站僅供教育與資訊用途，不構成任何投資建議。所有數據僅為示例，實際投資報酬會因市場條件而有所不同。投資有風險，請謹慎評估個人財務狀況並諮詢專業財務顧問。

## 📊 數據說明

### 假設參數
- **定存年化報酬率**: 1.5%
- **儲蓄險年化報酬率**: 2.2%
- **大盤ETF年化報酬率**: 8% (中位數)
- **通貨膨脹率**: 2%
- **ETF報酬範圍**: 3% (保守) 至 12% (樂觀)

這些數字基於歷史數據的簡化估算，實際結果可能有顯著差異。

## 🤝 貢獻

歡迎提出問題和建議！請透過 GitHub Issues 進行討論。

## 📄 授權

請參閱 LICENSE 檔案。

## 👨‍💻 開發資訊

### 相依套件

- `nuxt`: ^4.2.2
- `vue`: ^3.5.27
- `chart.js`: 用於圖表渲染
- `vue-chartjs`: Vue 3 的 Chart.js 包裝器

### 瀏覽器支援

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)
- 主流行動瀏覽器

---

**現金流風險圖鑑** - 了解金融工具特性，做出適合自己的決策 🎯

