import type { Folder } from "../../database/schema/folders";

export type FolderWithChildren = Folder & {
  children?: Folder[];
};

export type FolderResponse = {
  id: number;
  name: string;
  parent_id: number | null;
  children?: FolderResponse[];
};

export function toFolderResponse(folder: FolderWithChildren): FolderResponse {
  return {
    id: folder.id,
    name: folder.name,
    parent_id: folder.parentId ?? null,
    children: folder.children?.map(toFolderResponse),
  };
}
