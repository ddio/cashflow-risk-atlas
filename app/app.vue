<template>
  <div class="container">
    <!-- Header -->
    <header style="text-align: center; padding: 32px 0 24px;">
      <h1 style="font-size: 28px; font-weight: 700; margin-bottom: 12px; color: var(--primary);">
        現金流風險圖鑑
      </h1>
      <p style="color: var(--text-secondary); font-size: 16px; max-width: 600px; margin: 0 auto;">
        探索時間、複利與現金流動性風險的互動式圖表
      </p>
    </header>
    
    <!-- Disclaimer -->
    <div class="disclaimer">
      ⚠️ <strong>免責聲明：</strong>本網站僅供教育與資訊用途，不構成任何投資建議。投資有風險，請謹慎評估個人財務狀況。
    </div>
    
    <!-- Chart 1: Investment Growth -->
    <ClientOnly>
      <InvestmentGrowthChart />
    </ClientOnly>
    
    <!-- Chart 2: Cash Availability -->
    <ClientOnly>
      <CashAvailabilityChart />
    </ClientOnly>
    
    <!-- Chart 3: Compounding Distribution -->
    <ClientOnly>
      <CompoundingDistributionChart />
    </ClientOnly>
    
    <!-- Footer -->
    <footer style="text-align: center; padding: 32px 0; color: var(--text-secondary); font-size: 14px;">
      <p>現金流風險圖鑑 © 2026</p>
      <p style="margin-top: 8px;">
        了解金融工具特性，做出適合自己的決策
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
// Components are auto-imported in Nuxt 4
</script>

