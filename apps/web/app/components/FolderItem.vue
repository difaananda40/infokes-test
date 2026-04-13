<script setup lang="ts">
import { ref } from "vue";
import type { UseFolderFocusReturn } from "~/composables/useFolderFocus";

interface FolderItem {
  id?: number;
  name: string;
  parent_id?: number | null;
}

interface Props {
  item: FolderItem;
  level?: number;
  folderFocus: UseFolderFocusReturn;
}

const props = withDefaults(defineProps<Props>(), {
  level: 0,
});

const isExpanded = ref(false);
const isLoadingThisItem = ref(false);
const loadedChildren = ref<FolderItem[]>([]);
const hasLoadedFromAPI = ref(false);

const handleFolderClick = async () => {
  if (!props.item.id) {
    isExpanded.value = !isExpanded.value;
    return;
  }

  // Always set focus on every click (expand or collapse)
  if (!hasLoadedFromAPI.value) {
    // First time clicking - fetch data
    isLoadingThisItem.value = true;
    try {
      await props.folderFocus.setFocus(props.item.id);
      loadedChildren.value = props.folderFocus.selectedFolderChildren.value;
      hasLoadedFromAPI.value = true;
    } finally {
      isLoadingThisItem.value = false;
    }
  } else {
    // Data already loaded - just set focus without fetching
    await props.folderFocus.setFocus(props.item.id);
  }

  // Toggle expand/collapse
  isExpanded.value = !isExpanded.value;
};
</script>

<template>
  <div class="space-y-1">
    <button
      @click="handleFolderClick"
      @keydown.enter="handleFolderClick"
      @keydown.space.prevent="handleFolderClick"
      :class="[
        'w-full flex items-center gap-2 px-3 py-2.5 rounded-md transition-colors duration-150',
        'focus:outline-none',
        'text-left cursor-pointer',
        props.folderFocus.isFocused(props.item.id)
          ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-900 dark:text-blue-100 border-l-2 border-blue-500'
          : 'text-gray-700 dark:text-gray-300 border-l-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-800/50',
      ]"
      role="button"
      :aria-pressed="props.folderFocus.isFocused(props.item.id)"
      :style="{ paddingLeft: `${props.level * 16}px` }"
    >
      <!-- Expand/Collapse Indicator -->
      <div class="shrink-0 w-5 h-5 flex items-center justify-center">
        <div v-if="isLoadingThisItem" class="w-4 h-4 animate-spin">
          <svg
            class="w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
        <svg
          v-else
          :class="[
            'w-4 h-4 transition-transform duration-200',
            isExpanded && 'rotate-90',
          ]"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fill-rule="evenodd"
            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
            clip-rule="evenodd"
          />
        </svg>
      </div>

      <!-- Folder Icon -->
      <svg class="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path
          d="M3 4a2 2 0 012-2h6a1 1 0 01.707.293l2.828 2.829A1 1 0 0113 4h2a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V4z"
        />
      </svg>

      <!-- Name -->
      <span class="text-sm font-medium truncate flex-1">
        {{ item.name }}
      </span>
    </button>

    <!-- Children or Empty State -->
    <div v-if="isExpanded && hasLoadedFromAPI" class="space-y-1">
      <div
        v-if="loadedChildren.length === 0"
        class="flex items-center gap-2 py-2 text-xs text-gray-500 dark:text-gray-400"
        :style="{ paddingLeft: `${props.level * 16 + 12}px` }"
      >
        <div class="w-5 shrink-0" />
        <div class="w-4 shrink-0" />
        No Item.
      </div>
      <FolderItem
        v-for="(child, index) in loadedChildren"
        :key="`${item.name}-${index}`"
        :item="child"
        :level="props.level + 1"
        :folderFocus="props.folderFocus"
      />
    </div>
  </div>
</template>
