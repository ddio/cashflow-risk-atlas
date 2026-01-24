<template>
  <div class="card">
    <h2 class="section-title">複利分布圖：風險與報酬</h2>
    <p style="color: var(--text-secondary); margin-bottom: 20px; font-size: 14px;">
      同樣起點，不同結果：ETF的範圍波動 vs 定存的穩定性
    </p>
    
    <!-- Time Period Selector -->
    <div style="margin-bottom: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <label style="font-weight: 500;">投資期間</label>
        <span style="color: var(--primary); font-weight: 600; font-size: 18px;">{{ selectedPeriod }} 年</span>
      </div>
      <input 
        type="range" 
        v-model.number="selectedPeriod" 
        min="5" 
        max="20" 
        step="5"
      />
    </div>
    
    <!-- Distribution Chart -->
    <div style="background: white; padding: 16px; border-radius: 8px; margin-bottom: 24px; height: 640px; max-height: 100vh; overflow: hidden;">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
    
    <!-- Comparison Cards -->
    <div style="display: grid; gap: 16px; margin-bottom: 24px;">
      <!-- Fixed Deposit -->
      <div style="background: white; border-radius: 8px; padding: 16px; border: 2px solid #f59e0b;">
        <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 12px; color: #f59e0b;">
          📊 定存（低風險）
        </h3>
        <div style="display: grid; gap: 8px;">
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-secondary);">預期報酬</span>
            <strong>${{ depositReturn.toLocaleString('zh-TW', { maximumFractionDigits: 0 }) }}</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-secondary);">變動範圍</span>
            <strong style="color: #10b981;">極小</strong>
          </div>
        </div>
        <div style="margin-top: 12px; padding: 8px; background: #fef3c7; border-radius: 4px; font-size: 13px;">
          ✓ 穩定可預測<br/>
          ✗ 可能不敵通膨
        </div>
      </div>
      
      <!-- ETF -->
      <div style="background: white; border-radius: 8px; padding: 16px; border: 2px solid #2563eb;">
        <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 12px; color: #2563eb;">
          📈 大盤ETF（中高風險）
        </h3>
        <div style="display: grid; gap: 8px;">
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-secondary);">最佳情況</span>
            <strong style="color: #10b981;">${{ etfBest.toLocaleString('zh-TW', { maximumFractionDigits: 0 }) }}</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-secondary);">中位數</span>
            <strong>${{ etfMedian.toLocaleString('zh-TW', { maximumFractionDigits: 0 }) }}</strong>
          </div>
          <div style="display: flex; justify-content: space-between;">
            <span style="color: var(--text-secondary);">最差情況</span>
            <strong style="color: #ef4444;">${{ etfWorst.toLocaleString('zh-TW', { maximumFractionDigits: 0 }) }}</strong>
          </div>
        </div>
        <div style="margin-top: 12px; padding: 8px; background: #dbeafe; border-radius: 4px; font-size: 13px;">
          ✓ 長期成長潛力高<br/>
          ✗ 短期可能大幅波動
        </div>
      </div>
    </div>
    
    <!-- Key Insights -->
    <div style="background: #f0fdf4; border-left: 4px solid #10b981; padding: 16px; border-radius: 4px;">
      <h3 style="font-size: 14px; font-weight: 600; margin-bottom: 8px; color: #10b981;">💡 重點提醒</h3>
      <ul style="margin: 0; padding-left: 20px; font-size: 14px; color: var(--text-secondary); line-height: 1.8;">
        <li>時間越長，ETF複利效果越明顯</li>
        <li>短期需要的資金不適合投入高風險工具</li>
        <li>分散投資可以平衡風險與報酬</li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type TooltipItem
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const principal = 1000000 // 100萬本金
const selectedPeriod = ref(10)

// 定存計算（固定報酬）
const depositRate = 0.015
const depositReturn = computed(() => {
  return principal * Math.pow(1 + depositRate, selectedPeriod.value)
})

// ETF 計算（基於歷史數據的估算）
const etfMedianRate = 0.08
const etfBestRate = 0.12 // 樂觀情境
const etfWorstRate = 0.03 // 保守情境

const etfMedian = computed(() => {
  return principal * Math.pow(1 + etfMedianRate, selectedPeriod.value)
})

const etfBest = computed(() => {
  return principal * Math.pow(1 + etfBestRate, selectedPeriod.value)
})

const etfWorst = computed(() => {
  return principal * Math.pow(1 + etfWorstRate, selectedPeriod.value)
})

const chartData = computed(() => {
  return {
    labels: ['定存', 'ETF 最差', 'ETF 中位', 'ETF 最佳'],
    datasets: [{
      label: '最終金額',
      data: [
        depositReturn.value,
        etfWorst.value,
        etfMedian.value,
        etfBest.value
      ],
      backgroundColor: [
        '#f59e0b',
        'rgba(239, 68, 68, 0.7)',
        'rgba(37, 99, 235, 0.7)',
        'rgba(16, 185, 129, 0.7)'
      ],
      borderColor: [
        '#f59e0b',
        '#ef4444',
        '#2563eb',
        '#10b981'
      ],
      borderWidth: 2,
      borderRadius: 8
    }]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      callbacks: {
        label: function(context: TooltipItem<'bar'>) {
          return '$' + context.parsed.y.toLocaleString('zh-TW', { maximumFractionDigits: 0 })
        },
        afterLabel: function(context: TooltipItem<'bar'>) {
          const value = context.parsed.y
          const growth = ((value - principal) / principal * 100).toFixed(1)
          return `成長率: ${growth}%`
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: false,
      ticks: {
        callback: function(value: number | string) {
          const numValue = typeof value === 'string' ? parseFloat(value) : value
          return '$' + (numValue / 10000).toFixed(0) + '萬'
        }
      }
    }
  }
}
</script>
