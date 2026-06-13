<script setup>
import { computed } from 'vue'

const props = defineProps({
  filter: {
    type: Object,
    required: true,
  },
  tags: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['update:filter', 'clear'])

const priorities = [
  { label: '全部', value: 'all' },
  { label: '低', value: 'low' },
  { label: '中', value: 'medium' },
  { label: '高', value: 'high' },
]

const selectedTags = computed(() => props.filter.tags)

const updatePriority = (priority) => {
  emit('update:filter', { ...props.filter, priority })
}

const toggleTag = (tag) => {
  const tags = selectedTags.value.includes(tag)
    ? selectedTags.value.filter((item) => item !== tag)
    : [...selectedTags.value, tag]
  emit('update:filter', { ...props.filter, tags })
}
</script>

<template>
  <div class="filter-bar">
    <div class="filter-group">
      <span>优先级</span>
      <button
        v-for="item in priorities"
        :key="item.value"
        type="button"
        :class="{ active: filter.priority === item.value }"
        @click="updatePriority(item.value)"
      >
        {{ item.label }}
      </button>
    </div>

    <div class="filter-group">
      <span>标签</span>
      <button
        v-for="tag in tags"
        :key="tag"
        type="button"
        :class="{ active: selectedTags.includes(tag) }"
        @click="toggleTag(tag)"
      >
        {{ tag }}
      </button>
      <em v-if="!tags.length">暂无标签</em>
    </div>

    <button type="button" class="ghost" @click="emit('clear')">清除筛选</button>
  </div>
</template>
