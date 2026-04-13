<script setup lang="ts">
import type { UseFolderFocusReturn } from "~/composables/useFolderFocus";

interface FolderItem {
  id?: number;
  name: string;
  parent_id?: number | null;
}

interface Props {
  title: string;
  items: FolderItem[];
  folderFocus: UseFolderFocusReturn;
}

const props = defineProps<Props>();
</script>

<template>
  <div
    class="flex flex-col h-full rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 overflow-hidden"
  >
    <!-- Header -->
    <div
      class="px-5 py-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900"
    >
      <h2 class="text-base font-semibold text-gray-900 dark:text-gray-50">
        {{ title }}
      </h2>
    </div>

    <!-- Items List -->
    <div class="flex-1 overflow-y-auto">
      <div class="space-y-1 p-3">
        <FolderItem
          v-for="(item, index) in props.items"
          :key="`root-${index}`"
          :item="item"
          :level="0"
          :folderFocus="props.folderFocus"
        />
      </div>
    </div>

    <!-- Footer -->
    <div
      class="px-5 py-3 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs text-gray-500 dark:text-gray-400"
    >
      {{ props.items.length }} items
    </div>
  </div>
</template>
