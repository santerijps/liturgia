import { expect, test } from "bun:test";
import { renderToString } from "preact-render-to-string";
import { Page, parts } from "../src/page";

const html = renderToString(<Page />);
const moments = parts.flatMap((part) => part.moments);

test("every moment has its own id, a section and a place in the contents", () => {
	expect(new Set(moments.map(({ id }) => id)).size).toBe(moments.length);
	for (const { id } of moments) {
		expect(html).toContain(`<section id="${id}"`);
		expect(html).toContain(`href="#${id}"`);
	}
});

test("every moment explains its Scripture, history and practice", () => {
	const count = (heading: string) =>
		html.split(`<h3>${heading}</h3>`).length - 1;
	expect(count("In Scripture")).toBe(moments.length);
	expect(count("Its history")).toBe(moments.length);
	expect(count("What happens")).toBe(moments.length);
});

test("no space is lost around references and other inline elements", () => {
	const text = html.replace(/<svg.*?<\/svg>/g, "");
	expect(text.match(/[\p{L}.,”]<cite>/gu)).toBeNull();
	expect(text.match(/<\/cite>\p{L}/gu)).toBeNull();
});
