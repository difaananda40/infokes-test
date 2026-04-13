<script setup lang="ts">
import type { UseFolderFocusReturn } from "~/composables/useFolderFocus";

interface Props {
  title: string;
  folderFocus: UseFolderFocusReturn;
}

defineProps<Props>();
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

    <!-- Content Area -->
    <div class="flex-1 overflow-y-auto">
      <!-- No folder selected -->
      <div
        v-if="!folderFocus.focusedFolderId.value"
        class="flex items-center justify-center h-full"
      >
        <p class="text-sm text-gray-500 dark:text-gray-400">
          Pilih folder di kiri untuk melihat children
        </p>
      </div>

      <!-- Loading -->
      <div
        v-else-if="folderFocus.isLoading.value"
        class="flex items-center justify-center h-full"
      >
        <div class="flex flex-col items-center gap-3">
          <div class="w-6 h-6 animate-spin">
            <svg
              class="w-6 h-6"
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
          <p class="text-sm text-gray-500 dark:text-gray-400">Loading...</p>
        </div>
      </div>

      <!-- Content -->
      <div v-else class="p-4">
        <div
          v-if="folderFocus.selectedFolderChildren.value.length === 0"
          class="text-sm text-gray-500 dark:text-gray-400"
        >
          <p class="mb-2 font-semibold">
            {{ folderFocus.selectedFolderName.value }}
          </p>
          <p>No Item.</p>
        </div>
        <div v-else>
          <p class="mb-3 font-semibold text-gray-900 dark:text-gray-50">
            {{ folderFocus.selectedFolderName.value }}
          </p>
          <div class="space-y-2">
            <div
              v-for="(child, index) in folderFocus.selectedFolderChildren.value"
              :key="index"
              class="flex items-center gap-3 p-3 rounded-md bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <svg
                class="w-4 h-4 shrink-0 text-gray-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  d="M3 4a2 2 0 012-2h6a1 1 0 01.707.293l2.828 2.829A1 1 0 0113 4h2a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V4z"
                />
              </svg>
              <span class="text-sm text-gray-700 dark:text-gray-300">{{
                child.name
              }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div
      class="px-5 py-3 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 text-xs text-gray-500 dark:text-gray-400"
    >
      {{ folderFocus.selectedFolderChildren.value.length }} children
    </div>
  </div>
</template>
