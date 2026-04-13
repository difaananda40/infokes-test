import { seedFolders } from "./folders";

async function main() {
  try {
    console.log("Starting global seeding...");

    await seedFolders();

    console.log("All seeders completed successfully!");
  } catch (error) {
    console.error("Global seeding failed:", error);
  } finally {
    process.exit(0);
  }
}

main();
