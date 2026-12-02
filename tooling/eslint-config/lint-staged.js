import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";

const groups = new Map();

for (const file of process.argv.slice(2)) {
  const absolutePath = resolve(file);
  let directory = dirname(absolutePath);

  while (
    dirname(directory) !== directory &&
    !existsSync(resolve(directory, "package.json"))
  ) {
    directory = dirname(directory);
  }

  const files = groups.get(directory) ?? [];
  files.push(relative(directory, absolutePath));
  groups.set(directory, files);
}

for (const [directory, files] of groups) {
  const hasConfig = ["js", "mjs", "cjs"].some((extension) =>
    existsSync(resolve(directory, `eslint.config.${extension}`))
  );

  if (!hasConfig) continue;

  try {
    execFileSync("bun", ["run", "eslint", "--fix", "--", ...files], {
      cwd: directory,
      stdio: "inherit",
    });
  } catch (error) {
    if (error.status == null) console.error(error.message);
    process.exitCode = 1;
  }
}
