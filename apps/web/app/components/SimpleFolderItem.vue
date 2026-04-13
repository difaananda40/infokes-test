<script setup lang="ts">
interface Props {
  label: string;
}

defineProps<Props>();

const isFocused = ref(false);

const toggleFocus = () => {
  isFocused.value = !isFocused.value;
};
</script>

<template>
  <button
    @click="toggleFocus"
    @keydown.enter="toggleFocus"
    @keydown.space.prevent="toggleFocus"
    :class="[
      'w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors duration-150',
      'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 dark:focus:ring-offset-0',
      'text-left',
      isFocused
        ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-900 dark:text-blue-100 border-l-2 border-blue-500'
        : 'text-gray-700 dark:text-gray-300 border-l-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-800/50',
    ]"
    role="button"
    :aria-pressed="isFocused"
  >
    <!-- Folder Icon -->
    <svg class="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
      <path
        d="M3 4a2 2 0 012-2h6a1 1 0 01.707.293l2.828 2.829A1 1 0 0113 4h2a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V4z"
      />
    </svg>

    <!-- Label -->
    <span class="text-sm font-medium truncate flex-1">
      {{ label }}
    </span>
  </button>
</template>
