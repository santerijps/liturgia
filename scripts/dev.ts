// Builds the page, serves it, and starts again when a source file changes. Run: bun run dev
import "./build";
// Imported only so that --watch notices them.
import "../src/index.html" with { type: "text" };
import "../src/main.ts" with { type: "text" };
import "../src/styles.css" with { type: "text" };
import "../src/tokens.css" with { type: "text" };

const dist = `${import.meta.dir}/../dist`;

const server = Bun.serve({
	port: 3000,
	async fetch(request) {
		const { pathname } = new URL(request.url);
		const file = Bun.file(
			dist + (pathname === "/" ? "/index.html" : pathname),
		);
		return (await file.exists())
			? new Response(file)
			: new Response("Not found", { status: 404 });
	},
});

console.log(`Open ${server.url}`);
