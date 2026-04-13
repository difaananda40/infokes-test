import { ref } from "vue";
import type { Ref } from "vue";

interface FolderItem {
  id?: number;
  name: string;
  parent_id?: number | null;
}

export interface UseFolderFocusReturn {
  focusedFolderId: Ref<number | null>;
  selectedFolderName: Ref<string>;
  selectedFolderChildren: Ref<FolderItem[]>;
  isLoading: Ref<boolean>;
  setFocus: (id: number | null) => Promise<void>;
  isFocused: (id: number | undefined) => boolean;
}

export const createFolderFocus = (): UseFolderFocusReturn => {
  const focusedFolderId = ref<number | null>(null);
  const selectedFolderName = ref<string>("");
  const selectedFolderChildren = ref<FolderItem[]>([]);
  const isLoading = ref(false);
  const { $apiClient } = useNuxtApp();

  const setFocus = async (id: number | null) => {
    focusedFolderId.value = id;

    // Clear data if no folder selected
    if (!id) {
      selectedFolderName.value = "";
      selectedFolderChildren.value = [];
      return;
    }

    // Fetch folder details
    try {
      isLoading.value = true;
      const response = await $apiClient.folder({ id }).get();

      if (response.status === 200 && response.data?.data) {
        const folderData = response.data.data;
        selectedFolderName.value = folderData.name || "";
        selectedFolderChildren.value = folderData.children || [];
      } else {
        selectedFolderChildren.value = [];
      }
    } catch (error) {
      console.error("Failed to fetch folder details:", error);
      selectedFolderChildren.value = [];
    } finally {
      isLoading.value = false;
    }
  };

  const isFocused = (id: number | undefined) => {
    return id !== undefined && focusedFolderId.value === id;
  };

  return {
    focusedFolderId,
    selectedFolderName,
    selectedFolderChildren,
    isLoading,
    setFocus,
    isFocused,
  };
};
