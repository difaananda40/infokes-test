import { db } from "../../database";
import { FolderResponse, toFolderResponse } from "./model";

export const folderService = {
  getAllFolders: async (): Promise<FolderResponse[]> => {
    const data = await db.query.foldersTable.findMany({
      where: (folder, { isNull }) => isNull(folder.parentId),
    });
    const dataMapped = data.map((folder) => toFolderResponse(folder));
    return dataMapped;
  },

  getFolderWithChildren: async (id: number): Promise<FolderResponse | null> => {
    const data = await db.query.foldersTable.findFirst({
      where: (folders, { eq }) => eq(folders.id, id),
      with: {
        children: true,
      },
    });

    if (!data) return null;

    return toFolderResponse(data);
  },
};
