// Runs after `next build`. Moves Notion-hosted images to Cloudinary.
// The build has just made many Notion API calls, so Notion often rate-limits
// this step. Wait first, then retry a few times before giving up.
import { spawnSync } from "node:child_process";

const ATTEMPTS = 4;
const WAIT_SECONDS = 60;
const sleep = (seconds) => new Promise((r) => setTimeout(r, seconds * 1000));

for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
  console.log(`Waiting ${WAIT_SECONDS}s for Notion's rate limit to reset...`);
  await sleep(WAIT_SECONDS);
  const result = spawnSync("upload-notion-images-to-cloudinary", {
    stdio: "inherit",
    shell: true,
  });
  if (result.status === 0) process.exit(0);
  console.log(`Image upload attempt ${attempt} of ${ATTEMPTS} failed.`);
}
process.exit(1);
