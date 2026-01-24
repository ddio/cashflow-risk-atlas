<template>
  <div class="container">
    <!-- Disclaimer -->
    <div class="disclaimer">
      <span>
        ⚠️ <strong>免責聲明：</strong>本網站僅供教育與資訊用途，不構成任何投資建議。投資有風險，請謹慎評估個人財務狀況。
      </span>
      <a href="https://github.com/ddio/cashflow-risk-atlas" target="_blank" rel="noopener" class="source-link">歡迎 Fork</a>
    </div>
    
    <!-- Chart 1: Investment Growth -->
    <ClientOnly>
      <InvestmentGrowthChart />
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
// Components are auto-imported in Nuxt 4
</script>

