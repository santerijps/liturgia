// Ornament in the manner of Byzantine headpieces: vine roundels with petalled flowers.
// Stage 0 is ink alone; red, then blue and green, then gold leaf are added as the service goes on.
import type { Stage } from "./moment";

const r = (n: number) => Math.round(n * 100) / 100;
interface Paint {
	ground: string;
	line: string;
	vine: string;
	a: string;
	b: string;
	c: string;
	pale: string;
}
const stages: Record<Stage, Paint> = [
	{
		ground: "none",
		line: "#3a2a20",
		vine: "#3a2a20",
		a: "none",
		b: "none",
		c: "none",
		pale: "none",
	},
	{
		ground: "none",
		line: "#3a2a20",
		vine: "#a4261c",
		a: "#a4261c",
		b: "none",
		c: "#e3a596",
		pale: "#f8efe0",
	},
	{
		ground: "#f1dfae",
		line: "#2c2230",
		vine: "#24508a",
		a: "#a4261c",
		b: "#24508a",
		c: "#4d7c5a",
		pale: "#fbf4e4",
	},
	{
		ground: "url(#leaf)",
		line: "#4a2a12",
		vine: "#1d437a",
		a: "#a4261c",
		b: "#1d437a",
		c: "#3d7050",
		pale: "#fff8e6",
	},
];
/** The gold leaf. A frame file carries its own copy; the drawings in the page share one. */
const leaf = `<defs><linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9c766"/><stop offset=".45" stop-color="#d3a23a"/><stop offset=".6" stop-color="#eccd74"/><stop offset="1" stop-color="#c8942f"/></linearGradient></defs>`;
const petal = (len: number, w: number) =>
	`M0 0C${r(-w)} ${r(-len * 0.4)} ${r(-w * 0.9)} ${r(-len * 0.85)} 0 ${r(-len)}C${r(w * 0.9)} ${r(-len * 0.85)} ${r(w)} ${r(-len * 0.4)} 0 0Z`;

function flower(cx: number, cy: number, R: number, p: Paint, turn: number) {
	const s: string[] = [
		`<g transform="translate(${r(cx)} ${r(cy)})" stroke="${p.line}" stroke-width=".9" stroke-linejoin="round">`,
		`<circle r="${r(R)}" fill="none" stroke="${p.vine}" stroke-width="2.6"/><circle r="${r(R - 3.6)}" fill="${p.pale}" stroke-width=".7"/>`,
	];
	for (let i = 0; i < 8; i++)
		s.push(
			`<path transform="rotate(${turn + 22.5 + i * 45})" d="${petal(R * 0.8, R * 0.17)}" fill="${p.c}"/>`,
		);
	for (let i = 0; i < 8; i++)
		s.push(
			`<path transform="rotate(${turn + i * 45})" d="${petal(R * 0.74, R * 0.24)}" fill="${i % 2 ? p.b : p.a}"/><path transform="rotate(${turn + i * 45})" d="M0 ${r(-R * 0.26)}V${r(-R * 0.6)}" stroke="${p.pale === "none" ? p.line : p.pale}" stroke-width=".9" fill="none"/>`,
		);
	s.push(
		`<circle r="${r(R * 0.19)}" fill="${p.pale === "none" ? "none" : p.a}"/><circle r="${r(R * 0.08)}" fill="${p.pale}"/></g>`,
	);
	return s.join("");
}
const spandrel = (x: number, y: number, p: Paint, q = 9.5) =>
	`<g transform="translate(${r(x)} ${r(y)})" stroke="${p.line}" stroke-width=".8">${[45, 135, 225, 315].map((a) => `<path transform="rotate(${a})" d="${petal(q, 3)}" fill="${p.a}"/>`).join("")}<circle r="1.7" fill="${p.pale}"/></g>`;

/** 3x3 tile for border-image: roundels all round, empty middle. */
export function frame(stage: Stage) {
	const p = stages[stage],
		S = 64,
		W = 3 * S,
		m = 7;
	let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${W}" viewBox="0 0 ${W} ${W}">${leaf}`;
	s += `<path fill-rule="evenodd" d="M1.500 1.500H${W - 1.5}V${W - 1.5}H1.500ZM${S - 1.5} ${S - 1.5}V${2 * S + 1.5}H${2 * S + 1.5}V${S - 1.5}Z" fill="${p.ground}" stroke="${p.line}" stroke-width="1.6"/>`;
	s += `<path d="M5 5H${W - 5}V${W - 5}H5ZM${S - 5} ${S - 5}V${2 * S + 5}H${2 * S + 5}V${S - 5}Z" fill="none" stroke="${stage ? p.a : p.line}" stroke-width="1"/>`;
	for (let y = 0; y < 3; y++)
		for (let x = 0; x < 3; x++)
			if (x !== 1 || y !== 1)
				s += flower(x * S + S / 2, y * S + S / 2, S / 2 - m, p, 0);
	const joints: [x: number, y: number][] = [
		[S, S / 2],
		[2 * S, S / 2],
		[S, 2.5 * S],
		[2 * S, 2.5 * S],
		[S / 2, S],
		[S / 2, 2 * S],
		[2.5 * S, S],
		[2.5 * S, 2 * S],
	];
	for (const [x, y] of joints) s += spandrel(x, y, p);
	return s + "</svg>";
}

interface DrawingProps {
	class?: string;
	viewBox: string;
	markup: string;
}

function Drawing({ markup, ...props }: DrawingProps) {
	return (
		<svg
			{...props}
			aria-hidden="true"
			dangerouslySetInnerHTML={{ __html: markup }}
		/>
	);
}

interface StageProps {
	stage: Stage;
}

export function GoldLeaf() {
	return <Drawing class="hidden" viewBox="0 0 1 1" markup={leaf} />;
}

/** A cross among leaves, set above the opening frame. */
export function Crest({ stage }: StageProps) {
	const p = stages[stage];
	const leaves: [turn: number, size: number, colour: string][] = [
		[-58, 0.62, p.c],
		[58, 0.62, p.c],
		[-30, 0.82, p.b],
		[30, 0.82, p.b],
		[0, 1, p.a],
	];
	const sprig = leaves
		.map(
			([turn, size, colour]) =>
				`<path transform="rotate(${turn})" d="${petal(34 * size, 4.42)}" fill="${colour}" stroke="${p.line}" stroke-width="1"/>`,
		)
		.join("");
	const cross = `<path d="M0 -34V-80M-12 -64H12M-6 -73H6M-7 -45L7 -51" stroke="${stage ? p.a : p.line}" stroke-width="3.2" fill="none"/>`;
	const vines = `<path d="M-18 -2C-40 -2 -48 -22 -34 -28C-24 -32 -18 -20 -28 -17M18 -2C40 -2 48 -22 34 -28C24 -32 18 -20 28 -17M-38 -2C-62 -2 -72 -14 -62 -20C-54 -24 -50 -14 -57 -12M38 -2C62 -2 72 -14 62 -20C54 -24 50 -14 57 -12" fill="none" stroke="${p.vine}" stroke-width="1.8" stroke-linecap="round"/>`;
	return (
		<Drawing
			class="crest"
			viewBox="-90 -84 180 86"
			markup={sprig + cross + vines}
		/>
	);
}

function curl(x: number, y: number, start: number, direction: number) {
	const points = Array.from({ length: 27 }, (_, i) => {
		const t = i / 26;
		const angle = start + direction * t * 4.3 * Math.PI;
		const radius = 19 * (1 - t * 0.86);
		return `${r(x + radius * Math.cos(angle))} ${r(y + radius * Math.sin(angle))}`;
	});
	return `M${points.join("L")}`;
}

interface InitialProps extends StageProps {
	letter: string;
}

/** Large initial with penwork, drawn round a letter set in the page's own type. */
export function Initial({ letter, stage }: InitialProps) {
	const p = stages[stage];
	const size = letter === "W" ? 76 : 98; // the one letter too wide for its box
	const coloured = stage >= 2;
	const box = coloured
		? `<path d="M3 3H105V105H3Z" fill="${p.ground}" stroke="${p.line}" stroke-width="1.6"/><path d="M8 8H100V100H8Z" fill="${p.pale}" stroke="${p.a}" stroke-width="1"/>`
		: `<path d="M8 8H100V100H8Z" fill="none" stroke="${p.line}" stroke-width=".9"/>`;
	const curls =
		curl(29, 29, 0, 1) +
		curl(79, 29, Math.PI, -1) +
		curl(29, 79, 0, -1) +
		curl(79, 79, Math.PI, 1);
	const pen = `<path d="${curls}" fill="none" stroke="${coloured ? p.b : p.line}" stroke-width=".9" opacity=".65"/>`;
	const text = `<text x="54" y="${r(54 + size * 0.327)}" text-anchor="middle" font-size="${size}" font-weight="600" fill="#a4261c" stroke="${coloured ? p.pale : "#fbf6ea"}" stroke-width="5" paint-order="stroke">${letter}</text>`;
	return (
		<Drawing
			class="initial"
			viewBox="0 0 108 108"
			markup={box + pen + text}
		/>
	);
}

/** Small divider before a quiet moment. */
export function Divider({ stage }: StageProps) {
	const p = stages[stage];
	const flower = [0, 90, 180, 270]
		.map(
			(turn) =>
				`<path transform="rotate(${turn})" d="${petal(11, 3.4)}" fill="${stage ? p.a : "none"}"/>`,
		)
		.join("");
	const markup = `<g transform="translate(120 12)" stroke="${p.line}" stroke-width=".8">${flower}</g><path d="M104 12C86 12 84 3 76 5C69 7 73 15 78 12M136 12C154 12 156 3 164 5C171 7 167 15 162 12M76 5C62 2 50 12 20 12M164 5C178 2 190 12 220 12" fill="none" stroke="${p.vine}" stroke-width="1.2" stroke-linecap="round"/>`;
	return <Drawing class="divider" viewBox="0 0 240 24" markup={markup} />;
}
