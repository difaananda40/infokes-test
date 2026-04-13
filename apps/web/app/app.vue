<script setup lang="ts">
const { $apiClient } = useNuxtApp();
import { createFolderFocus } from "~/composables/useFolderFocus";

interface FolderItem {
  id?: number;
  name: string;
  parent_id?: number | null;
}

const { data } = await $apiClient.folder.get();
const folders: FolderItem[] = data?.data || [];

// Create focus state
const folderFocus = createFolderFocus();
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-gray-950 py-12 px-4">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-10">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-2">
          Explorer
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          Deeply nested folder structure
        </p>
      </div>

      <!-- 2-Panel Layout -->
      <div class="grid grid-cols-2 gap-6 h-150">
        <!-- Left Panel with Deeply Nested Folders -->
        <NestedExplorerPanel
          title="Folder Explorer"
          :items="folders"
          :folderFocus="folderFocus"
        />

        <!-- Right Panel -->
        <ExplorerPanel title="Folder Details" :folderFocus="folderFocus" />
      </div>
    </div>
  </div>
</template>
