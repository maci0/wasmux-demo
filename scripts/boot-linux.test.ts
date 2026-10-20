import { expect, test } from "bun:test";

// Build dist/ first so the regression uses the same patched module as the demo.
test("scripted reboot exits cleanly", () => {
  const result = Bun.spawnSync({
    cmd: ["bun", "scripts/boot-linux.ts", "dist/vmlinux.wasm"],
    cwd: `${import.meta.dir}/..`,
    env: { ...process.env, SHELL_SCRIPT: "version\necho boot-check\nreboot\n" },
    timeout: 20000,
  });
  expect(result.exitCode).toBe(0);
  const output = new TextDecoder().decode(result.stdout);
  expect(output).toContain("boot-check");
  expect(output).toContain("boot ended: wasm_exit(0)");
});
