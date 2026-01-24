<template>
  <div class="card">
    <!-- Title and Results Row -->
    <div class="header-section">
      <div class="header-text">
        <h2 class="section-title">現金流風險圖鑑</h2>
        <p class="header-description">
          探索時間、複利與現金流動性風險的互動式圖表
        </p>
      </div>
      
      <!-- Results Display -->
      <div class="results-grid">
        <div 
          v-for="option in investmentOptions" 
          :key="option.id"
          class="result-card"
        >
          <div class="result-card-header">
            <h3>{{ option.name }}</h3>
            <span class="result-rate">{{ getDisplayRate(option.id) }}%</span>
          </div>
          <div class="result-card-body">
            <span class="result-value">
              ${{ (calculateFinalValue(option.id) / 10000).toFixed(0) }}萬
            </span>
            <span class="result-growth">
              {{ calculateGrowth(option.id) }}
            </span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Controls Section (Accordion on portrait mobile only) -->
    <div class="layout-wrapper">
      <!-- Mobile Accordion (portrait only) -->
      <div class="controls-accordion">
        <button @click="sidebarCollapsed = !sidebarCollapsed" class="controls-toggle">
          <span class="controls-title">風險情境模擬</span>
          <span class="controls-icon">{{ sidebarCollapsed ? '▼' : '▲' }}</span>
        </button>
        
        <div v-show="!sidebarCollapsed" class="controls-content">
          <!-- 投資年數控制 -->
          <div class="control-item">
            <label style="display: block; margin-bottom: 8px;">投資年數</label>
            <div style="display: flex; align-items: center; gap: 8px;">
              <button @click="years = Math.max(0, years - 1)" class="year-btn">-</button>
              <input 
                type="number" 
                v-model.number="years" 
                min="0" 
                max="20" 
                class="year-input"
              />
              <button @click="years = Math.min(20, years + 1)" class="year-btn">+</button>
              <span style="font-size: 12px; color: var(--text-secondary); margin-left: 4px;">年</span>
            </div>
          </div>
          
          <!-- 記入通膨 -->
          <div class="control-item">
            <label>
              <input type="checkbox" v-model="adjustForInflation" />
              <span>記入歷史平均通膨 2%</span>
            </label>
          </div>
          
          <!-- 模擬 ETF 起伏 -->
          <div class="control-item">
            <label>
              <input type="checkbox" v-model="simulateVolatility" />
              <span>模擬 ETF 起伏</span>
            </label>
            <p class="hint">10 年平均維持 6%，每年波動 -40% ~ +40%</p>
          </div>
          
          <!-- ETF 低年化報酬 -->
          <div class="control-item">
            <label>
              <input type="checkbox" v-model="useLowETFRate" />
              <span>ETF 低年化報酬 4%</span>
            </label>
          </div>
          
          <!-- 醫療支出 -->
          <div class="control-item">
            <label>
              <input type="checkbox" v-model="includeMedical" />
              <span>一筆醫療支出 20萬</span>
            </label>
            <p class="hint">隨機發生於第 2-5 年</p>
          </div>
          
          <!-- 長期照護 -->
          <div class="control-item">
            <label>
              <input type="checkbox" v-model="includeLongTermCare" />
              <span>長期照護 10萬/年</span>
            </label>
            <p class="hint">隨機起始於第 5-15 年</p>
          </div>
          
          <!-- 重新模擬按鈕 -->
          <button @click="regenerateSimulation" class="resimulate-btn">
            🔄 重新模擬
          </button>
        </div>
      </div>
      
      <!-- Sidebar (tablet and desktop) -->
      <div :class="['sidebar', { collapsed: sidebarCollapsed }]">
        <button @click="sidebarCollapsed = !sidebarCollapsed" class="collapse-btn">
          {{ sidebarCollapsed ? '▶' : '◀' }}
        </button>
        
        <div v-if="!sidebarCollapsed" class="sidebar-wrapper">
          <div class="sidebar-content">
            <h3 class="sidebar-title">風險情境模擬</h3>
            
            <!-- 投資年數控制 -->
            <div class="control-item">
              <label style="display: block; margin-bottom: 8px;">投資年數</label>
              <div style="display: flex; align-items: center; gap: 8px;">
                <button @click="years = Math.max(0, years - 1)" class="year-btn">-</button>
                <input 
                  type="number" 
                  v-model.number="years" 
                  min="0" 
                  max="20" 
                  class="year-input"
                />
                <button @click="years = Math.min(20, years + 1)" class="year-btn">+</button>
                <span style="font-size: 12px; color: var(--text-secondary); margin-left: 4px;">年</span>
              </div>
            </div>
            
            <!-- 記入通膨 -->
            <div class="control-item">
              <label>
                <input type="checkbox" v-model="adjustForInflation" />
                <span>記入歷史平均通膨 2%</span>
              </label>
            </div>
            
            <!-- 模擬 ETF 起伏 -->
            <div class="control-item">
              <label>
                <input type="checkbox" v-model="simulateVolatility" />
                <span>模擬 ETF 起伏</span>
              </label>
              <p class="hint">10 年平均維持 6%，每年波動 -40% ~ +40%</p>
            </div>
            
            <!-- ETF 低年化報酬 -->
            <div class="control-item">
              <label>
                <input type="checkbox" v-model="useLowETFRate" />
                <span>ETF 低年化報酬 4%</span>
              </label>
            </div>
            
            <!-- 醫療支出 -->
            <div class="control-item">
              <label>
                <input type="checkbox" v-model="includeMedical" />
                <span>一筆醫療支出 20萬</span>
              </label>
              <p class="hint">隨機發生於第 2-5 年</p>
            </div>
            
            <!-- 長期照護 -->
            <div class="control-item">
              <label>
                <input type="checkbox" v-model="includeLongTermCare" />
                <span>長期照護 10萬/年</span>
              </label>
              <p class="hint">隨機起始於第 5-15 年</p>
            </div>
          </div>
          
          <!-- 重新模擬按鈕 -->
          <button @click="regenerateSimulation" class="resimulate-btn">
            🔄 重新模擬
          </button>
        </div>
      </div>
      
      <!-- Chart -->
      <div class="chart-wrapper">
        <div class="chart-container">
          <Chart type="bar" :data="chartData" :options="chartOptions" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { Chart } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  LineController,
  BarController,
  Title,
  Tooltip,
  Legend,
  Filler,
  type TooltipItem
} from 'chart.js'
import annotationPlugin from 'chartjs-plugin-annotation'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  LineController,
  BarController,
  Title,
  Tooltip,
  Legend,
  Filler,
  annotationPlugin
)

const principal = 1000000 // 100萬本金
const years = ref(10)
const inflationRate = 0.02 // 2% 通膨率

// Sidebar controls
const sidebarCollapsed = ref(false)
const adjustForInflation = ref(false)
const simulateVolatility = ref(false)
const useLowETFRate = ref(false)
const includeMedical = ref(false)
const includeLongTermCare = ref(false)

// Random events
const medicalExpenseYear = ref(Math.floor(Math.random() * 4) + 2) // 2-5
const longTermCareStartYear = ref(Math.floor(Math.random() * 11) + 5) // 5-15
const simulationSeed = ref(Date.now())

const investmentOptions = [
  { id: 'deposit', name: '定存', rate: 0.017 },
  { id: 'insurance', name: '儲蓄險', rate: 0.022 },
  { id: 'etf', name: '大盤ETF', rate: 0.06 }
]

// 生成 ETF 年度波動率（確保任何連續 10 年的算術平均為 6%）
const generateVolatileReturns = () => {
  const targetAvgRate = 0.06
  const windowSize = 10
  const totalYears = 20
  const returns: number[] = []
  
  // 生成 20 年的隨機報酬率
  for (let i = 0; i < totalYears; i++) {
    const randomReturn = (Math.random() * 0.8 - 0.4) // -40% to 40%
    returns.push(randomReturn)
  }
  
  // 調整使得任何連續 10 年的算術平均都是 6%
  // 使用疑代方法逐步調整
  for (let iteration = 0; iteration < 100; iteration++) {
    let adjusted = false
    
    for (let start = 0; start <= totalYears - windowSize; start++) {
      const window = returns.slice(start, start + windowSize)
      const currentAvg = window.reduce((sum, r) => sum + r, 0) / windowSize
      const diff = targetAvgRate - currentAvg
      
      if (Math.abs(diff) > 0.001) {
        // 均均分配調整量到這 10 年
        for (let i = start; i < start + windowSize; i++) {
          returns[i] += diff / windowSize
          // 確保在 -40% ~ 40% 範圍內
          returns[i] = Math.max(-0.4, Math.min(0.4, returns[i]))
        }
        adjusted = true
      }
    }
    
    if (!adjusted) break
  }
  
  return returns
}

const volatileReturns = ref(generateVolatileReturns())

// Y 軸範圍的快取
const cachedYAxisMin = ref(0)
const cachedYAxisMax = ref(principal * 2)

// 計算所有 toggle 組合下的 y 軸範圍
const calculateYAxisRange = () => {
  let globalMin = Infinity
  let globalMax = -Infinity
  
  // 所有 toggle 組合
  const toggleCombinations = [
    { adjustForInflation: false, simulateVolatility: false, useLowETFRate: false, includeMedical: false, includeLongTermCare: false },
    { adjustForInflation: true, simulateVolatility: false, useLowETFRate: false, includeMedical: false, includeLongTermCare: false },
    { adjustForInflation: false, simulateVolatility: true, useLowETFRate: false, includeMedical: false, includeLongTermCare: false },
    { adjustForInflation: false, simulateVolatility: false, useLowETFRate: true, includeMedical: false, includeLongTermCare: false },
    { adjustForInflation: false, simulateVolatility: false, useLowETFRate: false, includeMedical: true, includeLongTermCare: false },
    { adjustForInflation: false, simulateVolatility: false, useLowETFRate: false, includeMedical: false, includeLongTermCare: true },
    { adjustForInflation: true, simulateVolatility: true, useLowETFRate: false, includeMedical: false, includeLongTermCare: false },
    { adjustForInflation: true, simulateVolatility: false, useLowETFRate: true, includeMedical: false, includeLongTermCare: false },
    { adjustForInflation: true, simulateVolatility: false, useLowETFRate: false, includeMedical: true, includeLongTermCare: false },
    { adjustForInflation: true, simulateVolatility: false, useLowETFRate: false, includeMedical: false, includeLongTermCare: true },
    { adjustForInflation: false, simulateVolatility: true, useLowETFRate: false, includeMedical: true, includeLongTermCare: false },
    { adjustForInflation: false, simulateVolatility: true, useLowETFRate: false, includeMedical: false, includeLongTermCare: true },
    { adjustForInflation: false, simulateVolatility: false, useLowETFRate: true, includeMedical: true, includeLongTermCare: false },
    { adjustForInflation: false, simulateVolatility: false, useLowETFRate: true, includeMedical: false, includeLongTermCare: true },
    { adjustForInflation: false, simulateVolatility: false, useLowETFRate: false, includeMedical: true, includeLongTermCare: true },
    { adjustForInflation: true, simulateVolatility: true, useLowETFRate: true, includeMedical: false, includeLongTermCare: false },
    { adjustForInflation: true, simulateVolatility: true, useLowETFRate: false, includeMedical: true, includeLongTermCare: false },
    { adjustForInflation: true, simulateVolatility: true, useLowETFRate: false, includeMedical: false, includeLongTermCare: true },
    { adjustForInflation: true, simulateVolatility: false, useLowETFRate: true, includeMedical: true, includeLongTermCare: false },
    { adjustForInflation: true, simulateVolatility: false, useLowETFRate: true, includeMedical: false, includeLongTermCare: true },
    { adjustForInflation: true, simulateVolatility: false, useLowETFRate: false, includeMedical: true, includeLongTermCare: true },
    { adjustForInflation: false, simulateVolatility: true, useLowETFRate: true, includeMedical: true, includeLongTermCare: false },
    { adjustForInflation: false, simulateVolatility: true, useLowETFRate: true, includeMedical: false, includeLongTermCare: true },
    { adjustForInflation: false, simulateVolatility: true, useLowETFRate: false, includeMedical: true, includeLongTermCare: true },
    { adjustForInflation: false, simulateVolatility: false, useLowETFRate: true, includeMedical: true, includeLongTermCare: true },
    { adjustForInflation: true, simulateVolatility: true, useLowETFRate: true, includeMedical: true, includeLongTermCare: false },
    { adjustForInflation: true, simulateVolatility: true, useLowETFRate: true, includeMedical: false, includeLongTermCare: true },
    { adjustForInflation: true, simulateVolatility: true, useLowETFRate: false, includeMedical: true, includeLongTermCare: true },
    { adjustForInflation: true, simulateVolatility: false, useLowETFRate: true, includeMedical: true, includeLongTermCare: true },
    { adjustForInflation: false, simulateVolatility: true, useLowETFRate: true, includeMedical: true, includeLongTermCare: true },
    { adjustForInflation: true, simulateVolatility: true, useLowETFRate: true, includeMedical: true, includeLongTermCare: true },
  ]
  
  // 保存原始設定
  const originalSettings = {
    adjustForInflation: adjustForInflation.value,
    simulateVolatility: simulateVolatility.value,
    useLowETFRate: useLowETFRate.value,
    includeMedical: includeMedical.value,
    includeLongTermCare: includeLongTermCare.value,
  }
  
  // 遍歷所有組合
  for (const combo of toggleCombinations) {
    adjustForInflation.value = combo.adjustForInflation
    simulateVolatility.value = combo.simulateVolatility
    useLowETFRate.value = combo.useLowETFRate
    includeMedical.value = combo.includeMedical
    includeLongTermCare.value = combo.includeLongTermCare
    
    // 計算這個組合下的所有數據點
    for (let i = 0; i <= years.value; i++) {
      for (const option of investmentOptions) {
        const value = calculateValue(option.id, i, true)
        globalMin = Math.min(globalMin, value)
        globalMax = Math.max(globalMax, value)
      }
      
      // 如果開啟波動模擬，也要考慮波動線
      if (combo.simulateVolatility && i > 0) {
        let volatileValue = principal
        for (let j = 1; j <= i; j++) {
          volatileValue *= (1 + volatileReturns.value[j - 1])
          volatileValue = applyExpensesForCombo(volatileValue, j, combo)
        }
        if (combo.adjustForInflation) {
          volatileValue = volatileValue / Math.pow(1 + inflationRate, i)
        }
        volatileValue = Math.max(0, volatileValue)
        globalMin = Math.min(globalMin, volatileValue)
        globalMax = Math.max(globalMax, volatileValue)
      }
    }
  }
  
  // 還原原始設定
  adjustForInflation.value = originalSettings.adjustForInflation
  simulateVolatility.value = originalSettings.simulateVolatility
  useLowETFRate.value = originalSettings.useLowETFRate
  includeMedical.value = originalSettings.includeMedical
  includeLongTermCare.value = originalSettings.includeLongTermCare
  
  // Round 到 10 萬為單位
  const roundTo100k = (value: number) => Math.floor(value / 100000) * 100000
  
  // 計算 min 和 max，並確保 > 0
  let minRounded = roundTo100k(globalMin) - 100000
  let maxRounded = roundTo100k(globalMax) + 100000
  
  minRounded = Math.max(0, minRounded)
  maxRounded = Math.max(100000, maxRounded)
  
  cachedYAxisMin.value = minRounded
  cachedYAxisMax.value = maxRounded
}

// 輔助函數：根據特定組合套用支出
const applyExpensesForCombo = (value: number, year: number, combo: any): number => {
  let result = value
  
  if (combo.includeMedical && year === medicalExpenseYear.value) {
    result -= 200000
  }
  
  if (combo.includeLongTermCare && year >= longTermCareStartYear.value) {
    result -= 100000
  }
  
  return Math.max(0, result)
}

const regenerateSimulation = () => {
  medicalExpenseYear.value = Math.floor(Math.random() * 4) + 2
  longTermCareStartYear.value = Math.floor(Math.random() * 11) + 5
  volatileReturns.value = generateVolatileReturns()
  simulationSeed.value = Date.now()
  calculateYAxisRange()
}

// 計算儲蓄險的值（前 4 年特殊處理）
const calculateInsuranceValue = (year: number, withExpenses: boolean = false): number => {
  if (!withExpenses) {
    // 不考慮支出，直接用公式計算
    let value: number
    
    if (year === 0) {
      value = principal
    } else if (year === 1) {
      value = principal * 0.96
    } else if (year <= 4) {
      value = principal * 0.96 * Math.pow(1.04, year - 1)
    } else {
      const year4Value = principal * 0.96 * Math.pow(1.04, 3)
      value = year4Value * Math.pow(1.022, year - 4)
    }
    
    if (adjustForInflation.value && year > 0) {
      value = value / Math.pow(1 + inflationRate, year)
    }
    
    return value
  }
  
  // 考慮支出，逐年計算
  let value = principal
  
  for (let i = 1; i <= year; i++) {
    // 套用儲蓄險的報酬規則
    if (i === 1) {
      value = value * 0.96
    } else if (i <= 4) {
      value = value * 1.04
    } else {
      value = value * 1.022
    }
    
    // 扣除當年支出
    value = applyExpenses(value, i)
  }
  
  // 最後調整通膨
  if (adjustForInflation.value && year > 0) {
    value = value / Math.pow(1 + inflationRate, year)
  }
  
  return Math.max(0, value)
}

// 套用支出（醫療、長期照護）
const applyExpenses = (value: number, year: number): number => {
  let result = value
  
  if (includeMedical.value && year === medicalExpenseYear.value) {
    result -= 200000
  }
  
  if (includeLongTermCare.value && year >= longTermCareStartYear.value) {
    result -= 100000
  }
  
  return Math.max(0, result)
}

// 計算各投資方式的值
const calculateValue = (optionId: string, year: number, withExpenses: boolean = false): number => {
  if (optionId === 'insurance') {
    return calculateInsuranceValue(year, withExpenses)
  }
  
  const option = investmentOptions.find(o => o.id === optionId)!
  let rate = option.rate
  
  if (optionId === 'etf' && useLowETFRate.value) {
    rate = 0.04
  }
  
  // 如果不需要考慮支出，直接用公式計算
  if (!withExpenses) {
    let value = principal * Math.pow(1 + rate, year)
    if (adjustForInflation.value && year > 0) {
      value = value / Math.pow(1 + inflationRate, year)
    }
    return value
  }
  
  // 如果需要考慮支出，逐年計算
  let value = principal
  for (let i = 1; i <= year; i++) {
    // 先套用當年報酬
    value = value * (1 + rate)
    // 再扣除當年支出
    value = applyExpenses(value, i)
  }
  
  // 最後調整通膨
  if (adjustForInflation.value && year > 0) {
    value = value / Math.pow(1 + inflationRate, year)
  }
  
  return Math.max(0, value)
}

const calculateFinalValue = (optionId: string): number => {
  return calculateValue(optionId, years.value, true)
}

const getDisplayRate = (optionId: string): string => {
  if (optionId === 'etf') {
    if (useLowETFRate.value) return '4'
    if (simulateVolatility.value) return '6 (波動)'
    return '6'
  }
  if (optionId === 'insurance') {
    return '2.2'
  }
  if (optionId === 'deposit') {
    return '1.7'
  }
  const option = investmentOptions.find(o => o.id === optionId)!
  return (option.rate * 100).toString()
}

const calculateGrowth = (optionId: string): string => {
  const finalValue = calculateFinalValue(optionId)
  const growth = ((finalValue - principal) / principal * 100).toFixed(1)
  return `${growth > 0 ? '+' : ''}${growth}%`
}

const chartData = computed(() => {
  const labels = Array.from({ length: years.value + 1 }, (_, i) => `${i}年`)
  
  // Line datasets for investment options
  const lineDatasets = []
  
  for (const option of investmentOptions) {
    const data = Array.from({ length: years.value + 1 }, (_, i) => {
      return calculateValue(option.id, i, true)
    })
    
    lineDatasets.push({
      type: 'line' as const,
      label: option.name,
      data,
      borderColor: option.id === 'etf' ? '#2563eb' : option.id === 'insurance' ? '#10b981' : '#f59e0b',
      backgroundColor: option.id === 'etf' ? 'rgba(37, 99, 235, 0.1)' : option.id === 'insurance' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
      borderWidth: 3,
      tension: 0.4,
      fill: false,
      pointRadius: years.value <= 10 ? 4 : 0,
      order: 1
    })
  }
  
  // 如果開啟波動模擬，額外添加一條波動的 ETF 線
  if (simulateVolatility.value) {
    const volatileData = Array.from({ length: years.value + 1 }, (_, i) => {
      if (i === 0) return principal
      
      // 逐年計算，確保支出持續影響後續複利
      let value = principal
      for (let j = 1; j <= i; j++) {
        // 先套用當年波動率
        value *= (1 + volatileReturns.value[j - 1])
        // 再扣除當年支出
        value = applyExpenses(value, j)
      }
      
      // 調整通膨
      if (adjustForInflation.value) {
        value = value / Math.pow(1 + inflationRate, i)
      }
      
      return Math.max(0, value)
    })
    
    lineDatasets.push({
      type: 'line' as const,
      label: '大盤ETF (波動)',
      data: volatileData,
      borderColor: '#60a5fa',
      backgroundColor: 'rgba(96, 165, 250, 0.1)',
      borderWidth: 3,
      borderDash: [5, 5],
      tension: 0.4,
      fill: false,
      pointRadius: years.value <= 10 ? 3 : 0,
      order: 1
    })
  }
  
  return { labels, datasets: lineDatasets }
})

// 計算 Y 軸範圍
const yAxisMin = computed(() => {
  return cachedYAxisMin.value
})

const yAxisMax = computed(() => {
  return cachedYAxisMax.value
})

// 監聽年數變化，重新計算 Y 軸範圍
watch(years, () => {
  calculateYAxisRange()
})

// 初始化計算 Y 軸範圍
calculateYAxisRange()

const chartOptions = computed(() => {
  const annotations: any = {}
  
  // 醫療支出標註
  if (includeMedical.value && medicalExpenseYear.value <= years.value) {
    annotations.medicalLine = {
      type: 'line',
      xMin: medicalExpenseYear.value,
      xMax: medicalExpenseYear.value,
      borderColor: '#ef4444',
      borderWidth: 2,
      borderDash: [5, 5],
      label: {
        display: true,
        content: '醫療支出 20萬',
        position: 'start',
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        color: 'white',
        font: {
          size: 11,
          weight: 'bold'
        },
        padding: 4
      }
    }
  }
  
  // 長期照護標註
  if (includeLongTermCare.value && longTermCareStartYear.value <= years.value) {
    annotations.ltcLine = {
      type: 'line',
      xMin: longTermCareStartYear.value,
      xMax: longTermCareStartYear.value,
      borderColor: '#fb923c',
      borderWidth: 2,
      borderDash: [5, 5],
      label: {
        display: true,
        content: '長照支出，每年 10萬',
        position: 'start',
        backgroundColor: 'rgba(251, 146, 60, 0.8)',
        color: 'white',
        font: {
          size: 11,
          weight: 'bold'
        },
        padding: 4
      }
    }
  }
  
  return {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    annotation: {
      annotations
    },
    legend: {
      position: 'bottom' as const,
      labels: {
        usePointStyle: true,
        padding: 15,
        font: {
          size: 14
        }
      }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          let label = context.dataset.label || ''
          if (label) {
            label += ': '
          }
          const value = context.parsed.y
          if (value < 0) {
            label += '-$' + Math.abs(value).toLocaleString('zh-TW', { maximumFractionDigits: 0 })
          } else {
            label += '$' + value.toLocaleString('zh-TW', { maximumFractionDigits: 0 })
          }
          return label
        }
      }
    }
  },
  scales: {
    y: {
      min: yAxisMin.value,
      max: yAxisMax.value,
      ticks: {
        callback: function(value: number | string) {
          const numValue = typeof value === 'string' ? parseFloat(value) : value
          if (numValue < 0) {
            return '-$' + (Math.abs(numValue) / 10000).toFixed(0) + '萬'
          }
          return '$' + (numValue / 10000).toFixed(0) + '萬'
        }
      }
    }
  }
  }
})

// 檢測側邊欄滾動狀態以顯示 sticky shadow
onMounted(() => {
  const sidebarContent = document.querySelector('.sidebar-content') as HTMLElement
  if (sidebarContent) {
    const handleScroll = () => {
      const isScrolled = sidebarContent.scrollTop > 10
      sidebarContent.setAttribute('data-scrolled', isScrolled.toString())
    }
    sidebarContent.addEventListener('scroll', handleScroll)
    handleScroll() // 初始檢查
    
    // 清理
    onUnmounted(() => {
      sidebarContent.removeEventListener('scroll', handleScroll)
    })
  }
})
</script>

<style scoped>
/* Header Section */
.header-section {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
  gap: 20px;
}

.header-text {
  flex: 1;
  min-width: 0;
}

.section-title {
  margin-bottom: 8px;
  font-size: 28px;
  font-weight: 700;
  color: var(--primary);
}

.header-description {
  color: var(--text-secondary);
  font-size: 16px;
  margin: 0;
}

/* Results Grid */
.results-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  flex-shrink: 0;
}

.result-card {
  background: white;
  border-radius: 0;
  padding: 12px;
  border: 1px solid var(--border);
  min-width: 140px;
}

.result-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.result-card-header h3 {
  font-size: 14px;
  font-weight: 600;
  margin: 0;
}

.result-rate {
  font-size: 11px;
  color: var(--text-secondary);
}

.result-card-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.result-value {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary);
}

.result-growth {
  font-size: 12px;
  color: var(--text-secondary);
}

/* Layout Wrapper */
.layout-wrapper {
  display: flex;
  gap: 20px;
}

/* Sidebar (tablet and desktop) */
.sidebar {
  width: 240px;
  background: white;
  border-radius: 0;
  padding: 0;
  padding-top: 40px;
  position: relative;
  transition: all 0.3s ease;
  border: 1px solid var(--border);
  flex-shrink: 0;
  height: 640px;
  max-height: calc(100vh - 50px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.sidebar.collapsed {
  width: 40px;
  padding: 8px;
}

.collapse-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  background: var(--primary);
  color: white;
  border: none;
  width: 24px;
  height: 24px;
  border-radius: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  z-index: 10;
}

.collapse-btn:hover {
  opacity: 0.8;
}

.sidebar-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
  overflow-y: auto;
  padding: 0 16px 16px 16px;
}

.sidebar-wrapper {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
}

.sidebar-content .control-item {
  flex-shrink: 0;
}

.sidebar-title {
  font-size: 14px;
  font-weight: 600;
  margin: 0;
  padding: 0 16px 16px 16px;
  flex-shrink: 0;
}

/* Mobile Accordion (portrait only) */
.controls-accordion {
  display: none;
  background: white;
  border-radius: 0;
  border: 1px solid var(--border);
  margin-bottom: 16px;
  overflow: hidden;
  order: 2;
}

.controls-toggle {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: white;
  border: none;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  color: var(--primary);
  transition: background 0.2s;
}

.controls-toggle:hover {
  background: #f9fafb;
}

.controls-title {
  font-size: 16px;
  font-weight: 600;
}

.controls-icon {
  font-size: 14px;
  transition: transform 0.3s;
}

.controls-content {
  padding: 0 16px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Chart Wrapper */
.chart-wrapper {
  flex: 1;
  min-width: 0;
  order: 1;
}

/* Chart Container */
.chart-container {
  background: white;
  padding: 16px;
  border-radius: 0;
  border: 1px solid var(--border);
  height: 640px;
  max-height: calc(100vh - 50px);
  overflow: hidden;
}

.control-item {
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
}

.control-item:last-of-type {
  border-bottom: none;
}

.control-item label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
}

.control-item input[type="checkbox"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.hint {
  margin: 6px 0 0 24px;
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.4;
}

.resimulate-btn {
  width: 100%;
  padding: 10px;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: 0;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.2s;
  flex-shrink: 0;
}

/* 在 sidebar 中的重新模擬按鈕 - sticky 在底部 */
.sidebar-wrapper .resimulate-btn {
  position: sticky;
  bottom: 0;
  margin: 0;
  border-radius: 0;
}

/* 在 sticky 狀態時顯示 shadow (通過偽元素實現) */
.sidebar-wrapper .resimulate-btn::before {
  content: '';
  position: absolute;
  top: -20px;
  left: -16px;
  right: -16px;
  height: 20px;
  background: linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.08));
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
}

/* 當 sidebar-content 滾動時顯示 shadow */
.sidebar-content[data-scrolled="true"] ~ .resimulate-btn::before {
  opacity: 1;
}

/* 在手機版 accordion 中的重新模擬按鈕 */
.controls-content .resimulate-btn {
  position: static;
  margin: 0;
  border-radius: 0;
}

.resimulate-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.resimulate-btn:active {
  transform: translateY(0);
}

.year-btn {
  width: 32px;
  height: 32px;
  background: white;
  color: #374151;
  border: 1px solid var(--border);
  border-radius: 0;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.year-btn:hover {
  background: #f3f4f6;
  border-color: var(--primary);
}

.year-btn:active {
  transform: scale(0.95);
}

.year-input {
  width: 60px;
  height: 32px;
  text-align: center;
  border: 1px solid var(--border);
  border-radius: 0;
  font-size: 14px;
  font-weight: 600;
}

.year-input:focus {
  outline: none;
  border-color: var(--primary);
}

/* Mobile Responsive Styles - Portrait Mode Only */
@media (max-width: 640px) {
  /* Switch to accordion layout on portrait mobile */
  .layout-wrapper {
    flex-direction: column;
  }
  
  .sidebar {
    display: none;
  }
  
  .controls-accordion {
    display: block;
    margin-bottom: 0;
    margin-top: 16px;
  }
  
  .header-section {
    flex-direction: column;
    gap: 16px;
  }
  
  .section-title {
    font-size: 20px;
  }
  
  .header-description {
    font-size: 13px;
  }
  
  .results-grid {
    grid-template-columns: 1fr;
    width: 100%;
  }
  
  .result-card {
    min-width: unset;
  }
  
  .result-value {
    font-size: 16px;
  }
  
  .result-card-header h3 {
    font-size: 13px;
  }
  
  .chart-container {
    height: 300px;
    max-height: calc(100vh - 100px);
    padding: 8px;
  }
  
  .controls-toggle {
    padding: 12px;
    font-size: 15px;
  }
  
  .controls-content {
    padding: 0 12px 12px;
  }
}

/* Tablet adjustments */
@media (max-width: 768px) and (min-width: 641px) {
  .header-section {
    flex-direction: column;
    gap: 16px;
  }
  
  .section-title {
    font-size: 24px;
  }
  
  .header-description {
    font-size: 14px;
  }
  
  .results-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .chart-container {
    height: 640px;
  }
}
</style>
