import { Elysia, t } from "elysia";
import { folderService } from "./service";
import { response } from "../../utils/response";

export const folderModule = new Elysia({ prefix: "/folder" })
  // Get all folders
  .get("/", async ({ status }) => {
    const folders = await folderService.getAllFolders();

    return status(200, response.success({ data: folders }));
  })

  // Get folder with children
  .get(
    "/:id",
    async ({ status, params: { id } }) => {
      const folder = await folderService.getFolderWithChildren(id);

      if (!folder) {
        return status(404, response.fail("Folder not found"));
      }

      return status(200, response.success({ data: folder }));
    },
    {
      params: t.Object({
        id: t.Number(),
      }),
    },
  );
