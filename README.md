# 协作任务板系统

基于 Vue 3、Vite、Pinia 和 Vue Router 实现的任务管理看板系统。系统支持任务新增、编辑、删除、状态移动、搜索筛选、统计分析和本地持久化。

## 功能

- 三列任务看板：待处理、进行中、已完成
- Pinia 管理任务状态和用户信息
- `pinia-plugin-persistedstate` 自动持久化任务数据
- 标题与描述实时搜索
- 优先级筛选和多标签筛选
- 任务详情页跨页面共享状态
- CSS 图表展示状态、优先级和标签分布
- 响应式布局，适配桌面与移动端

## 运行步骤

```bash
npm install
npm run dev
```

访问地址：

```text
http://localhost:5173
```

## 构建

```bash
npm run build
```

## 项目结构

```text
src/
├── stores/
│   ├── index.js
│   ├── taskStore.js
│   └── userStore.js
├── components/
│   ├── TaskColumn.vue
│   ├── TaskCard.vue
│   ├── TaskForm.vue
│   ├── StatsChart.vue
│   └── FilterBar.vue
├── views/
│   ├── Board.vue
│   ├── TaskDetail.vue
│   └── Stats.vue
├── router/
│   └── index.js
├── App.vue
└── main.js
```
