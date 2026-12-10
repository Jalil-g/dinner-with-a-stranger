// Deletes one signup by email, for removal requests.
// Usage: npm run delete-signup -w backend -- someone@example.com
import "dotenv/config";
import { prisma } from "../db.js";

async function main() {
  const args = process.argv.slice(2);
  if (args.length !== 1 || !args[0].includes("@")) {
    console.error("Usage: npm run delete-signup -w backend -- <email>");
    process.exitCode = 2;
    return;
  }

  // Emails are stored trimmed and lower-cased (see shared/submission.ts)
  const email = args[0].trim().toLowerCase();
  const { count } = await prisma.submission.deleteMany({ where: { email } });
  console.log(count > 0 ? `Deleted the signup for ${email}.` : `No signup found for ${email}. Nothing deleted.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
