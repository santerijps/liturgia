// All drawings use CSS variables: --l line, --f fill, --d deep, --g glow
const r = (n: number) => Math.round(n * 10) / 10;
const line = (d: string, w = 2, x = "") => `<path d="${d}" fill="none" stroke="var(--l)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;

// Head with hair, a quiet face and optionally a beard. s = half the face height.
function head(cx: number, cy: number, s: number, beard: boolean, hood = "var(--h)") {
	const p = (x: number, y: number) => `${r(cx + x * s)} ${r(cy + y * s)}`;
	const w = r(Math.max(0.8, s * 0.07));
	return `<path d="M${p(-0.95, 0.75)}C${p(-1.25, -1.7)} ${p(1.25, -1.7)} ${p(0.95, 0.75)}Z" fill="${hood}"/>
<path d="M${p(0, -0.95)}C${p(0.85, -0.95)} ${p(0.8, 0.2)} ${p(0.5, 0.7)}C${p(0.3, 1.05)} ${p(-0.3, 1.05)} ${p(-0.5, 0.7)}C${p(-0.8, 0.2)} ${p(-0.85, -0.95)} ${p(0, -0.95)}Z" fill="var(--k)"/>
${beard ? `<path d="M${p(-0.66, 0.2)}C${p(-0.5, 0.5)} ${p(-0.3, 0.34)} ${p(0, 0.36)}C${p(0.3, 0.34)} ${p(0.5, 0.5)} ${p(0.66, 0.2)}C${p(0.7, 0.95)} ${p(0.35, 1.45)} ${p(0, 1.6)}C${p(-0.35, 1.45)} ${p(-0.7, 0.95)} ${p(-0.66, 0.2)}Z" fill="var(--h)"/>` : ""}
<path d="M${p(-0.5, -0.2)}Q${p(-0.3, -0.36)} ${p(-0.12, -0.2)}M${p(0.12, -0.2)}Q${p(0.3, -0.36)} ${p(0.5, -0.2)}M${p(0.02, -0.2)}V${r(cy + 0.2 * s)}M${p(-0.16, 0.6)}H${r(cx + 0.16 * s)}" fill="none" stroke="${beard ? "var(--h)" : "var(--h)"}" stroke-width="${w}" stroke-linecap="round"/>`;
}
// Haloed saint standing in an arched panel.
function saint(cx: number, base: number, h: number, robe = "var(--r)", child = false, beard = true) {
	const u = h / 10;
	const p = (x: number, y: number) => `${r(cx + x * u * 0.68)} ${r(base - y * u)}`;
	return `<circle cx="${cx}" cy="${r(base - 8 * u)}" r="${r(1.6 * u)}" fill="var(--g)" stroke="var(--l)" stroke-width="1.2"/>
${child ? head(cx, r(base - 7.95 * u), 0.86 * u, false, robe) : ""}<path d="M${p(-2.5, 0)}C${p(-2.7, 3)} ${p(-2.9, 6)} ${p(-1, 6.9)}Q${p(0, 6.4)} ${p(1, 6.9)}C${p(2.9, 6)} ${p(2.7, 3)} ${p(2.5, 0)}Z" fill="${robe}" stroke="var(--l)" stroke-width="1.5"/>
<path d="M${p(-1.5, 0)}C${p(-1.2, 3)} ${p(0.4, 4)} ${p(1.8, 5.4)}M${p(0.6, 0)}C${p(0.4, 2)} ${p(1, 3)} ${p(2, 3.8)}M${p(-2, 4.6)}Q${p(-0.6, 3.6)} ${p(0.5, 4.6)}" fill="none" stroke="var(--l)" stroke-width="1.2" opacity=".75"/>
${child ? `<circle cx="${r(cx + 0.7 * u)}" cy="${r(base - 5 * u)}" r="${r(0.85 * u)}" fill="var(--g)" stroke="var(--l)"/>${head(r(cx + 0.7 * u), r(base - 5 * u), 0.46 * u, false)}` : head(cx, r(base - 7.95 * u), 0.82 * u, beard)}`;
}
const arch = (x: number, y: number, w: number, h: number) => `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`;
const panel = (x: number, y: number, w: number, h: number, inner: string) =>
	`<path d="${arch(x, y, w, h)}" fill="var(--f)" stroke="var(--l)" stroke-width="2.5"/><path d="${arch(x + 7, y + 7, w - 14, h - 14)}" fill="none" stroke="var(--l)" stroke-width="1" opacity=".6"/>${inner}`;

function lamp(x: number, y: number, lit: boolean) {
	return `${line(`M${x} ${x === 600 ? 100 : 0}V${y}`, 1, 'opacity=".55"')}${lit ? `<circle cx="${x}" cy="${y + 6}" r="58" fill="url(#halo)"/>` : ""}
<path d="M${x - 11} ${y + 12}H${x + 11}C${x + 11} ${y + 26} ${x + 4} ${y + 31} ${x} ${y + 36}C${x - 4} ${y + 31} ${x - 11} ${y + 26} ${x - 11} ${y + 12}Z" fill="var(--lamp,#a3322b)" stroke="var(--l)" stroke-width="1.5"/>${line(`M${x} ${y}L${x - 10} ${y + 12}M${x} ${y}L${x + 10} ${y + 12}`, 1)}
${lit ? `<path d="M${x} ${y - 4}C${x + 6} ${y + 5} ${x + 4} ${y + 11} ${x} ${y + 11}C${x - 4} ${y + 11} ${x - 6} ${y + 5} ${x} ${y - 4}Z" fill="#ffe9ad"/>` : ""}`;
}

/** The icon screen. open: holy doors open. lit: number of lamps burning (0-6). */
export function screen(open: boolean, lit: number, label: string) {
	const lamps = [600, 455, 745, 175, 1025, 315].map((x, i) => lamp(x, 236, i < lit)).join("");
	const apostles = Array.from({ length: 13 }, (_, i) => {
		const x = 120 + i * 80;
		return panel(x - 31, 108, 62, 112, saint(x, 213, 84, i % 2 ? "var(--r)" : "var(--b)"));
	}).join("");
	const door = (s: number) => {
		const x = (n: number) => r(600 + s * n);
		return open
			? `<path d="M${x(76)} 640V352C${x(92)} 338 ${x(100)} 326 ${x(104)} 306V668Z" fill="var(--f)" stroke="var(--l)" stroke-width="2.5"/>`
			: `<path d="M600 640V318C${x(28)} 330 ${x(40)} 372 ${x(74)} 376V640Z" fill="var(--f)" stroke="var(--l)" stroke-width="2.5"/>${line(`M${x(12)} 626V350C${x(26)} 368 ${x(38)} 386 ${x(63)} 389V626ZM${x(12)} 500H${x(63)}`, 1.2)}${saint(600 + s * 38, 492, 82)}${line(`M${x(37)} 514C${x(8)} 545 ${x(8)} 590 ${x(37)} 615C${x(66)} 590 ${x(66)} 545 ${x(37)} 514M${x(37)} 514V615M${x(18)} 564H${x(57)}`, 1.4)}`;
	};
	const beyond = open
		? `<path d="${arch(524, 276, 152, 364)}" fill="var(--g)"/><circle cx="600" cy="440" r="210" fill="url(#halo)"/>
<path d="M548 640V556H652V640Z" fill="var(--altar,#a3322b)" stroke="var(--l)" stroke-width="2"/>${line("M600 572V624M582 590H618M540 556H660", 2.4)}
<path d="M588 556H612L604 540C618 536 620 520 619 508H581C580 520 582 536 596 540Z" fill="var(--f)" stroke="var(--l)" stroke-width="2"/>`
		: "";
	return `<svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${label}">
<defs><radialGradient id="halo"><stop offset="0" stop-color="var(--g)" stop-opacity=".75"/><stop offset=".35" stop-color="var(--g)" stop-opacity=".22"/><stop offset="1" stop-color="var(--g)" stop-opacity="0"/></radialGradient></defs>
<path d="M-1400 720V92H2600V720Z" fill="var(--w)"/>
<path d="M600 8V84M576 34H624M586 20H614M584 66L616 54" fill="none" stroke="var(--l)" stroke-width="6"/>
${line("M-1400 92H2600M-1400 100H2600M-1400 228H2600M-1400 236H2600M-1400 640H2600", 2)}${apostles}
${panel(104, 268, 122, 330, saint(165, 596, 262))}${panel(254, 268, 122, 372, saint(315, 638, 290, "var(--b)", false, false))}
${panel(394, 268, 112, 330, saint(450, 596, 262, "var(--r)", true))}
${panel(694, 268, 112, 330, saint(750, 596, 262, "var(--b)"))}${panel(824, 268, 122, 372, saint(885, 638, 290, "var(--r)", false, false))}${panel(974, 268, 122, 330, saint(1035, 596, 262, "var(--b)"))}
<path d="M244 640V268M386 640V268M514 640V268M686 640V268M814 640V268M956 640V268" stroke="var(--l)" stroke-width="5"/>
<path d="${arch(516, 262, 168, 378)}" fill="var(--d)" stroke="var(--l)" stroke-width="3"/>${beyond}${door(-1)}${door(1)}
${line("M516 346A84 84 0 0 1 684 346", 6)}
<path d="M-1400 640H2600V720H-1400Z" fill="var(--d)"/><path d="M430 668H770L800 720H400ZM470 640H730L770 668H430Z" fill="var(--f)" stroke="var(--l)" stroke-width="2"/>
${lamps}</svg>`;
}

/** Six-winged cherub. */
export function cherub(label: string) {
	const wing = (cx: number, cy: number, a: number, len: number, n: number, flip: number) => {
		let s = "";
		for (let i = n - 1; i >= 0; i--) {
			const L = len * (1 - i * 0.085), w = 15 + i * 0.6, t = a + flip * i * 9.5;
			s += `<g transform="translate(${cx} ${cy}) rotate(${r(t)})"><path d="M0 0C${-w} ${r(-L * 0.35)} ${-w} ${r(-L * 0.82)} 0 ${r(-L)}C${w} ${r(-L * 0.82)} ${w} ${r(-L * 0.35)} 0 0Z" fill="${i % 2 ? "var(--f)" : "var(--d)"}" stroke="var(--l)" stroke-width="1.8"/><path d="M0 ${r(-L * 0.3)}V${r(-L * 0.92)}" stroke="var(--l)" stroke-width="1" opacity=".7"/><circle cx="0" cy="${r(-L * 0.76)}" r="3.4" fill="var(--g)"/></g>`;
		}
		return s;
	};
	return `<svg viewBox="0 0 720 560" role="img" aria-label="${label}">
<defs><radialGradient id="ch"><stop offset="0" stop-color="var(--g)" stop-opacity=".5"/><stop offset="1" stop-color="var(--g)" stop-opacity="0"/></radialGradient></defs>
<circle cx="360" cy="270" r="270" fill="url(#ch)"/>
${wing(336, 282, -62, 318, 8, -1)}${wing(384, 282, 62, 318, 8, 1)}
${wing(350, 296, 188, 250, 6, 1)}${wing(370, 296, 172, 250, 6, -1)}
${wing(346, 262, 6, 246, 6, -1)}${wing(374, 262, -6, 246, 6, 1)}
<circle cx="360" cy="270" r="62" fill="var(--g)"/><circle cx="360" cy="270" r="54" fill="none" stroke="var(--d)" stroke-width="1.5"/>
<path d="M360 229C390 229 394 258 390 280C387 299 374 312 360 314C346 312 333 299 330 280C326 258 330 229 360 229Z" fill="var(--d)"/>
<path d="M341 268Q348 262 355 268M365 268Q372 262 379 268M360 268V288Q357 291 354 290M352 300Q360 304 368 300M334 262C336 244 346 238 360 238C374 238 384 244 386 262" fill="none" stroke="var(--g)" stroke-width="2" stroke-linecap="round"/></svg>`;
}

/** The Great Entrance: taper, deacon with paten, priest with chalice. */
export function procession(label: string) {
	const robe = (x: number, h: number, wide: number, extra: string, cope = false, beard = true) => {
		const b = 520, t = b - h;
		return `<g><path d="M${x - wide} ${b}C${x - wide * 0.9} ${b - h * 0.45} ${x - wide * 0.75} ${t + h * 0.26} ${x - 14} ${t + h * 0.19}H${x + 14}C${x + wide * 0.75} ${t + h * 0.26} ${x + wide * 0.95} ${b - h * 0.45} ${x + wide * 1.1} ${b}Z" fill="var(--f)" stroke="var(--l)" stroke-width="2.4"/>
${line(`M${x - wide * 0.45} ${b}C${x - wide * 0.4} ${b - h * 0.4} ${x - 12} ${b - h * 0.5} ${x - 6} ${t + h * 0.3}M${x + wide * 0.5} ${b}C${x + wide * 0.4} ${b - h * 0.3} ${x + 16} ${b - h * 0.45} ${x + 12} ${t + h * 0.32}`, 1.3, 'opacity=".75"')}
${line(`M${x - wide} ${b - 16}Q${x} ${b - 4} ${x + wide * 1.08} ${b - 16}`, 1.6)}
${cope ? `<path d="M${x - wide * 0.86} ${b - h * 0.34}C${x - 30} ${b - h * 0.22} ${x + 34} ${b - h * 0.22} ${x + wide * 0.98} ${b - h * 0.36}" fill="none" stroke="var(--l)" stroke-width="3"/>${line(`M${x} ${b - h * 0.62}v44M${x - 15} ${b - h * 0.62 + 16}h30`, 3)}` : `<path d="M${x - 24} ${t + h * 0.22}L${x - 34} ${b - 40}H${x - 18}L${x - 11} ${t + h * 0.2}Z" fill="var(--g)" stroke="var(--l)" stroke-width="1.4"/>`}
${head(x, t + h * 0.12, 30, beard)}
${extra}</g>`;
	};
	const arm = (d: string) => `<path d="${d}" fill="var(--f)" stroke="var(--l)" stroke-width="2.2" stroke-linejoin="round"/>`;
	return `<svg viewBox="0 0 1200 580" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${label}">
<defs><radialGradient id="fl"><stop offset="0" stop-color="#ffe9ad" stop-opacity=".7"/><stop offset="1" stop-color="var(--g)" stop-opacity="0"/></radialGradient></defs>
<path d="M150 520V170A92 92 0 0 1 334 170V520Z" fill="var(--g)" fill-opacity=".9"/><path d="M150 520V170A92 92 0 0 1 334 170V520M136 520V170A106 106 0 0 1 348 170V520" fill="none" stroke="var(--l)" stroke-width="3"/>
<path d="M334 520L520 580H-40L150 520Z" fill="var(--g)" fill-opacity=".16"/>
<circle cx="878" cy="150" r="148" fill="url(#fl)"/>
${robe(400, 366, 78, `${arm("M424 288C452 292 470 280 484 262L496 276C484 306 456 326 424 326Z")}<path d="M470 262H514L500 238C520 230 526 206 524 178H460C458 206 464 230 484 238Z" fill="var(--g)" stroke="var(--l)" stroke-width="2.2"/><path d="M452 178Q492 150 532 178L540 226Q528 216 520 224Q506 212 492 224Q478 212 464 224Q454 216 444 226Z" fill="var(--d)" stroke="var(--l)" stroke-width="2"/>${line("M492 180V206M481 192H503", 2.4)}`, true)}
${robe(640, 372, 68, `${arm("M622 262C600 226 606 180 624 146L640 152C634 184 634 214 646 238Z")}${arm("M660 262C690 232 690 184 674 146L658 152C664 184 662 214 650 238Z")}<path d="M590 140H708L692 152H606Z" fill="var(--g)" stroke="var(--l)" stroke-width="2.2"/><path d="M602 140C608 92 690 92 696 140Z" fill="var(--d)" stroke="var(--l)" stroke-width="2.2"/>${line("M649 104V132M637 116H661", 2.4)}`)}
${robe(860, 308, 58, `${arm("M842 312C862 322 876 312 884 296L896 306C890 334 866 350 840 344Z")}<path d="M873 180H885V470H873Z" fill="var(--g)" stroke="var(--l)" stroke-width="1.8"/><path d="M879 122C896 146 891 172 879 174C867 172 862 146 879 122Z" fill="#fff3cf" stroke="var(--l)" stroke-width="1.4"/>`, false, false)}
${line("M-1400 520H2600", 3)}</svg>`;
}

/** The chalice, with rays. */
export function chalice(label: string) {
	const rays = Array.from({ length: 41 }, (_, i) => {
		const a = Math.PI + (Math.PI * i) / 40, R = i % 2 ? 760 : 600;
		return `M${r(600 + 178 * Math.cos(a))} ${r(330 + 178 * Math.sin(a))}L${r(600 + R * Math.cos(a))} ${r(330 + R * Math.sin(a))}`;
	}).join("");
	return `<svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${label}">
${line(rays, 2.2)}<path d="M438 330A162 162 0 0 1 762 330" fill="var(--g)" stroke="var(--l)" stroke-width="3"/>
<path d="M486 222H714C722 318 692 390 622 402L616 448C640 452 640 474 616 478L624 520C672 528 706 546 712 572H488C494 546 528 528 576 520L584 478C560 474 560 452 584 448L578 402C508 390 478 318 486 222Z" fill="var(--f)" stroke="var(--l)" stroke-width="4"/>
<ellipse cx="600" cy="222" rx="114" ry="17" fill="var(--altar,#a3322b)" stroke="var(--l)" stroke-width="4"/>
${line("M487 262H713M494 352C560 372 640 372 706 352M600 280V336M578 300H622M584 448H616M584 478H616M508 556H692", 2.6)}
<path d="M664 214L782 92L790 100L676 222Z" fill="var(--f)" stroke="var(--l)" stroke-width="2.6"/>${line("M774 84L798 108M786 84L794 92", 2.6)}
${line("M-1400 572H2600", 3)}</svg>`;
}

/** Church doors open on a Finnish morning: lake, islands, birches. */
export function morning(label: string) {
	const birch = (x: number, w: number, lean: number) => {
		const marks = Array.from({ length: 11 }, (_, i) => `M${r(x + lean * (1 - i / 11) + (i % 2 ? w * 0.35 : 0))} ${60 + i * 46}h${r(w * 0.6)}`).join("");
		return `<path d="M${x} 580L${x + lean} -10H${x + lean + w * 0.6}L${x + w} 580Z" fill="#fff" stroke="var(--l)" stroke-width="2.2"/><path d="${marks}" stroke="var(--l)" stroke-width="4"/>`;
	};
	const leaves = (cx: number, cy: number, n: number, sx: number, sy: number) => Array.from({ length: n }, (_, i) => {
		const a = i * 2.4, q = Math.sqrt(i / n);
		return `<ellipse cx="${r(cx + Math.cos(a) * q * sx)}" cy="${r(cy + Math.sin(a) * q * sy)}" rx="9" ry="5.5" transform="rotate(${r((i * 47) % 180)} ${r(cx + Math.cos(a) * q * sx)} ${r(cy + Math.sin(a) * q * sy)})" fill="${i % 3 ? "#7f9f4c" : "#b7c56a"}"/>`;
	}).join("");
	return `<svg viewBox="0 -40 1200 640" role="img" aria-label="${label}">
<defs><clipPath id="dr"><path d="M330 600V270A270 270 0 0 1 870 270V600Z"/></clipPath><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcdcec"/><stop offset="1" stop-color="#fdf3cf"/></linearGradient></defs>
<g clip-path="url(#dr)"><path d="M300 0H900V420H300Z" fill="url(#sk)"/><circle cx="640" cy="262" r="42" fill="#fff6d0"/>
<path d="M300 352C380 330 430 346 490 340C560 330 600 352 660 346C740 336 820 326 900 348V380H300Z" fill="#6d93a3"/><path d="M300 368C360 352 440 372 520 366L540 380H300ZM900 362C840 350 770 366 716 380H900Z" fill="#3e6675"/>
<path d="M300 380H900V500H300Z" fill="#a9ced9"/><path d="M590 392H690M570 408H704M606 424H676M560 442H716M618 460H664" stroke="#fff6d0" stroke-width="4" stroke-linecap="round"/>
<path d="M300 486C420 462 520 498 620 486C720 474 800 470 900 494V600H300Z" fill="#8dab55"/><path d="M572 600C590 560 640 530 628 488L642 487C664 530 690 560 700 600Z" fill="#f0e2b6"/>
${leaves(420, 110, 90, 130, 130)}${birch(384, 24, 16)}${birch(452, 17, -10)}${leaves(410, 60, 40, 110, 80)}${birch(770, 22, -14)}${leaves(790, 90, 90, 110, 140)}</g>
<path d="M330 600V270A270 270 0 0 1 870 270V600M306 600V270A294 294 0 0 1 894 270V600" fill="none" stroke="var(--l)" stroke-width="4"/>
<path d="M306 600V262C270 238 232 222 196 214V600ZM894 600V262C930 238 968 222 1004 214V600Z" fill="var(--f)" stroke="var(--l)" stroke-width="3"/>
${line("M290 584V286L214 254V584ZM214 420L290 428M910 584V286L986 254V584ZM986 420L910 428M252 300V390M230 336L274 342M948 300V390M926 342L970 336", 2)}</svg>`;
}
