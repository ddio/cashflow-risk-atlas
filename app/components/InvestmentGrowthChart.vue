<template>
  <div class="card">
    <h2 class="section-title">投資工具成長比較</h2>
    <p style="color: var(--text-secondary); margin-bottom: 20px; font-size: 14px;">
      相同本金在不同投資工具的成長差異
    </p>
    
    <!-- Year Slider -->
    <div style="margin-bottom: 24px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <label style="font-weight: 500;">投資年數</label>
        <span style="color: var(--primary); font-weight: 600; font-size: 18px;">{{ years }} 年</span>
      </div>
      <input 
        type="range" 
        v-model.number="years" 
        min="0" 
        max="20" 
        step="1"
      />
    </div>
    
    <!-- Inflation Toggle -->
    <div style="margin-bottom: 24px;">
      <label style="display: flex; align-items: center; gap: 12px; cursor: pointer;">
        <input type="checkbox" v-model="adjustForInflation" />
        <span style="font-weight: 500;">考慮通貨膨脹 (年率 {{ inflationRate * 100 }}%)</span>
      </label>
    </div>
    
    <!-- Results Display -->
    <div style="display: grid; gap: 16px; margin-bottom: 24px;">
      <div 
        v-for="option in investmentOptions" 
        :key="option.id"
        style="background: white; border-radius: 8px; padding: 16px; border: 2px solid var(--border);"
      >
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <h3 style="font-size: 16px; font-weight: 600;">{{ option.name }}</h3>
          <span style="font-size: 12px; color: var(--text-secondary);">年化 {{ option.rate * 100 }}%</span>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: baseline;">
          <span style="font-size: 24px; font-weight: 700; color: var(--primary);">
            ${{ calculateValue(option.rate).toLocaleString('zh-TW', { maximumFractionDigits: 0 }) }}
          </span>
          <span style="font-size: 14px; color: var(--text-secondary);">
            {{ calculateGrowth(option.rate) }}
          </span>
        </div>
      </div>
    </div>
    
    <!-- Chart -->
    <div style="background: white; padding: 16px; border-radius: 8px;">
      <Line :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  type TooltipItem
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const principal = 1000000 // 100萬本金
const years = ref(10)
const adjustForInflation = ref(false)
const inflationRate = 0.02 // 2% 通膨率

const investmentOptions = [
  { id: 'deposit', name: '定存', rate: 0.015 },
  { id: 'insurance', name: '儲蓄險', rate: 0.022 },
  { id: 'etf', name: '大盤ETF', rate: 0.08 }
]

const calculateValue = (rate: number) => {
  const futureValue = principal * Math.pow(1 + rate, years.value)
  if (adjustForInflation.value) {
    return futureValue / Math.pow(1 + inflationRate, years.value)
  }
  return futureValue
}

const calculateGrowth = (rate: number) => {
  const futureValue = calculateValue(rate)
  const growth = ((futureValue - principal) / principal * 100).toFixed(1)
  return `${growth > 0 ? '+' : ''}${growth}%`
}

const chartData = computed(() => {
  const labels = Array.from({ length: years.value + 1 }, (_, i) => `${i}年`)
  
  const datasets = investmentOptions.map(option => {
    const data = Array.from({ length: years.value + 1 }, (_, i) => {
      const futureValue = principal * Math.pow(1 + option.rate, i)
      if (adjustForInflation.value) {
        return futureValue / Math.pow(1 + inflationRate, i)
      }
      return futureValue
    })
    
    return {
      label: option.name,
      data,
      borderColor: option.id === 'etf' ? '#2563eb' : option.id === 'insurance' ? '#10b981' : '#f59e0b',
      backgroundColor: option.id === 'etf' ? 'rgba(37, 99, 235, 0.1)' : option.id === 'insurance' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
      borderWidth: 3,
      tension: 0.4,
      fill: false,
      pointRadius: years.value <= 10 ? 4 : 0
    }
  })
  
  return { labels, datasets }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  aspectRatio: 1.5,
  plugins: {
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
        label: function(context: TooltipItem<'line'>) {
          let label = context.dataset.label || ''
          if (label) {
            label += ': '
          }
          label += '$' + context.parsed.y.toLocaleString('zh-TW', { maximumFractionDigits: 0 })
          return label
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
