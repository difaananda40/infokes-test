import {
  pgTable,
  serial,
  text,
  integer,
  foreignKey,
} from "drizzle-orm/pg-core";

import { relations } from "drizzle-orm";

export const foldersTable = pgTable(
  "folders",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    parentId: integer("parent_id"),
  },
  (table) => [
    foreignKey({
      columns: [table.parentId],
      foreignColumns: [table.id],
      name: "folders_parent_id_fkey",
    }).onDelete("cascade"),
  ],
);

export const foldersTableRelations = relations(
  foldersTable,
  ({ many, one }) => ({
    children: many(foldersTable, { relationName: "hierarchy" }),
    parent: one(foldersTable, {
      fields: [foldersTable.parentId],
      references: [foldersTable.id],
      relationName: "hierarchy",
    }),
  }),
);

export type Folder = typeof foldersTable.$inferSelect;
