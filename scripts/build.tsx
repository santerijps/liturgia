// Renders the whole page to static HTML and bundles it into dist/. Run: bun run build
import { rm } from "node:fs/promises";
import { renderToString } from "preact-render-to-string";
import { frame } from "../src/ornament";
import { Page } from "../src/page";

const root = `${import.meta.dir}/..`;
const placeholder = '<div id="page"></div>';

// The frames are drawn by code, so src/ornament/ is generated and not in git.
for (const stage of [0, 1, 2, 3] as const) {
	await Bun.write(`${root}/src/ornament/frame-${stage}.svg`, frame(stage));
}

await rm(`${root}/dist`, { recursive: true, force: true });
const result = await Bun.build({
	entrypoints: [`${root}/src/index.html`],
	outdir: `${root}/dist`,
	minify: true,
	external: ["*.woff2"],
});

const page = Bun.file(`${root}/dist/index.html`);
const shell = await page.text();
if (!shell.includes(placeholder))
	throw new Error(`index.html has lost ${placeholder}`);
await Bun.write(
	page,
	shell.replace(placeholder, () => renderToString(<Page />)),
);

const fonts = `${root}/node_modules/@fontsource-variable/eb-garamond`;
for (const style of ["normal", "italic"]) {
	const name = `eb-garamond-latin-wght-${style}.woff2`;
	await Bun.write(
		`${root}/dist/fonts/${name}`,
		Bun.file(`${fonts}/files/${name}`),
	);
}
await Bun.write(`${root}/dist/fonts/LICENSE`, Bun.file(`${fonts}/LICENSE`));

for (const file of new Bun.Glob("*").scanSync(`${root}/public`)) {
	await Bun.write(`${root}/dist/${file}`, Bun.file(`${root}/public/${file}`));
}

console.log(`Built ${result.outputs.length} files into dist/`);
