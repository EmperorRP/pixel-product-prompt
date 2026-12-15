import { cp, mkdir } from "node:fs/promises";

const source = new URL("../dist/", import.meta.url);
const output = new URL("../dist-tools/", import.meta.url);

await mkdir(output, { recursive: true });
await cp(new URL("assets/", source), new URL("assets/", output), { recursive: true });
await cp(new URL("fonts/", source), new URL("fonts/", output), { recursive: true });
await cp(new URL("rp.svg", source), new URL("rp.svg", output));
await cp(new URL("theme.js", source), new URL("theme.js", output));
await cp(new URL("job-application-template.md", source), new URL("job-application-template.md", output));
await cp(new URL("tools/index.html", source), new URL("index.html", output));
