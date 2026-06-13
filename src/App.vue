<template>
  <div class="app-shell">
    <nav class="top-nav">
      <RouterLink to="/" class="brand">
        <span class="brand-mark">✓</span>
        <span class="brand-name">协作任务板</span>
      </RouterLink>
      <div class="nav-links">
        <RouterLink to="/">任务看板</RouterLink>
        <RouterLink to="/stats">统计分析</RouterLink>
      </div>
    </nav>
    <RouterView />
  </div>
</template>
