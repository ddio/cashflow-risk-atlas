<template>
  <div class="card">
    <h2 class="section-title">現金可用性時間軸</h2>
    <p style="color: var(--text-secondary); margin-bottom: 20px; font-size: 14px;">
      選擇可能發生的生活事件，了解何時需要現金
    </p>
    
    <!-- Life Events Checkboxes -->
    <div style="margin-bottom: 24px;">
      <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 12px;">可能的生活事件</h3>
      <div style="display: grid; gap: 12px;">
        <label 
          v-for="event in lifeEvents" 
          :key="event.id"
          style="display: flex; align-items: center; gap: 12px; padding: 12px; background: white; border-radius: 8px; cursor: pointer; border: 2px solid var(--border);"
          :style="{ borderColor: event.selected ? 'var(--primary)' : 'var(--border)' }"
        >
          <input 
            type="checkbox" 
            v-model="event.selected"
          />
          <div style="flex: 1;">
            <div style="font-weight: 500;">{{ event.name }}</div>
            <div style="font-size: 13px; color: var(--text-secondary);">
              需求金額：${{ event.amount.toLocaleString('zh-TW') }}
            </div>
          </div>
        </label>
      </div>
    </div>
    
    <!-- Warnings -->
    <div v-if="hasSelectedEvents" style="margin-bottom: 24px;">
      <div 
        v-for="warning in activeWarnings" 
        :key="warning.event"
        :style="{
          background: warning.severity === 'high' ? '#fee2e2' : '#fef3c7',
          borderLeft: `4px solid ${warning.severity === 'high' ? 'var(--danger)' : 'var(--warning)'}`,
          padding: '12px',
          marginBottom: '8px',
          borderRadius: '4px',
          fontSize: '14px'
        }"
      >
        <div style="font-weight: 600; margin-bottom: 4px;">⚠️ {{ warning.event }}</div>
        <div style="color: var(--text-secondary);">{{ warning.message }}</div>
      </div>
    </div>
    
    <!-- Timeline Chart -->
    <div style="background: white; padding: 16px; border-radius: 8px; margin-bottom: 16px; height: 640px; max-height: 100vh; overflow: hidden;">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
    
    <!-- Summary -->
    <div v-if="hasSelectedEvents" style="background: white; padding: 16px; border-radius: 8px;">
      <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 12px;">現金需求總覽</h3>
      <div style="display: grid; gap: 8px;">
        <div style="display: flex; justify-content: space-between;">
          <span>總需求金額</span>
          <strong style="color: var(--primary);">${{ totalCashNeeded.toLocaleString('zh-TW') }}</strong>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span>選擇事件數</span>
          <strong>{{ selectedEventsCount }}</strong>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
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

interface LifeEvent {
  id: string
  name: string
  amount: number
  selected: boolean
  urgency: 'immediate' | 'short' | 'medium'
}

const lifeEvents = reactive<LifeEvent[]>([
  { id: 'unemployment', name: '失業緊急備用金', amount: 180000, selected: false, urgency: 'immediate' },
  { id: 'medical', name: '醫療支出', amount: 150000, selected: false, urgency: 'immediate' },
  { id: 'care', name: '長期照護', amount: 500000, selected: false, urgency: 'medium' },
  { id: 'moving', name: '搬家/換屋', amount: 200000, selected: false, urgency: 'short' }
])

const hasSelectedEvents = computed(() => lifeEvents.some(e => e.selected))

const selectedEventsCount = computed(() => lifeEvents.filter(e => e.selected).length)

const totalCashNeeded = computed(() => {
  return lifeEvents.filter(e => e.selected).reduce((sum, e) => sum + e.amount, 0)
})

const activeWarnings = computed(() => {
  const warnings: Array<{ event: string; message: string; severity: 'high' | 'medium' }> = []
  
  lifeEvents.forEach(event => {
    if (event.selected) {
      if (event.urgency === 'immediate') {
        warnings.push({
          event: event.name,
          message: '此類事件可能隨時發生，建議保留流動性高的現金或活存',
          severity: 'high'
        })
      } else if (event.urgency === 'short') {
        warnings.push({
          event: event.name,
          message: '建議在 6-12 個月內準備充足資金',
          severity: 'medium'
        })
      } else if (event.urgency === 'medium') {
        warnings.push({
          event: event.name,
          message: '可考慮部分資金放在中期投資工具，但需注意變現時間',
          severity: 'medium'
        })
      }
    }
  })
  
  return warnings
})

const chartData = computed(() => {
  const selectedEvents = lifeEvents.filter(e => e.selected)
  
  if (selectedEvents.length === 0) {
    return {
      labels: ['無選擇事件'],
      datasets: [{
        label: '現金需求',
        data: [0],
        backgroundColor: '#e5e7eb'
      }]
    }
  }
  
  const labels = selectedEvents.map(e => e.name)
  const data = selectedEvents.map(e => e.amount)
  const colors = selectedEvents.map(e => {
    switch (e.urgency) {
      case 'immediate': return '#ef4444'
      case 'short': return '#f59e0b'
      case 'medium': return '#10b981'
      default: return '#6b7280'
    }
  })
  
  return {
    labels,
    datasets: [{
      label: '所需金額',
      data,
      backgroundColor: colors,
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
          return '$' + context.parsed.y.toLocaleString('zh-TW')
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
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
