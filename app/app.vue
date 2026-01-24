<template>
  <div class="container">
    <!-- Disclaimer -->
    <div class="disclaimer">
      ⚠️ <strong>免責聲明：</strong>本網站僅供教育與資訊用途，不構成任何投資建議。投資有風險，請謹慎評估個人財務狀況。
    </div>
    
    <!-- Chart 1: Investment Growth -->
    <ClientOnly>
      <InvestmentGrowthChart />
    </ClientOnly>
    
    <!-- Footer -->
    <footer style="text-align: center; padding: 32px 0; color: var(--text-secondary); font-size: 14px;">
      <p>
        MIT 授權 | 歡迎協作分享 | <a href="https://github.com/ddio/cashflow-risk-atlas" target="_blank" rel="noopener" style="color: var(--primary); text-decoration: none;">原始碼</a>
      </p>
    </footer>
  </div>
</template>

<script setup lang="ts">
// Components are auto-imported in Nuxt 4
</script>

