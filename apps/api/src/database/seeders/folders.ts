import { db } from "../index";
import { seed } from "drizzle-seed";
import { foldersTable } from "../schema/folders";

export async function seedFolders() {
  const data = await db.$count(foldersTable);

  if (data && data > 0) {
    return Promise.reject("Folders table is not empty");
  }

  await seed(db, { foldersTable }).refine((funcs) => ({
    foldersTable: {
      count: 20,
      columns: {
        name: funcs.valuesFromArray({
          values: [
            "Documents",
            "Work",
            "Personal",
            "Projects",
            "Invoices",
            "Images",
            "Videos",
            "Archive",
            "Drafts",
            "Legal",
          ],
        }),
        parentId: funcs.weightedRandom([
          { weight: 0.3, value: funcs.default({ defaultValue: null }) },
          { weight: 0.7, value: funcs.int({ minValue: 1, maxValue: 10 }) },
        ]),
      },
    },
  }));
}
