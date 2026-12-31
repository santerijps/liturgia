import { screen, cherub, procession, chalice, morning } from "./art";
const out = `${import.meta.dir}/../`; // run: bun docs/design/source/build.ts
const v = (who: string, how: string, text: string) => `<p class="v ${how}"><b>${who}</b> ${text}</p>`;
const more = (html: string, open = false) => `<details${open ? " open" : ""}><summary>Read more</summary><div>${html}</div></details>`;
const quiet = (id: string, title: string, poem: string, voices: string, m: string) =>
	`<section class="quiet" id="${id}"><h3>${title}</h3><div><p class="poem">${poem}</p>${voices}${more(m)}</div></section>`;
const toc: [string, [string, string][]][] = [
	["Before the beginning", [["preparation", "The preparation of the gifts"]]],
	["The Liturgy of the Word", [["kingdom", "Blessed is the Kingdom"], ["litany", "The Great Litany"], ["antiphons", "The antiphons"], ["little-entrance", "The Little Entrance"]]],
	["The Liturgy of the Faithful", [["cherubic", "The Cherubic Hymn"], ["great-entrance", "The Great Entrance"], ["spirit", "The calling down of the Spirit"], ["communion", "Communion"]]],
	["Out into the world", [["dismissal", "The dismissal"]]],
];
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>The Divine Liturgy</title>
<meta name="claude:search" content="Design for a long scrolling page that walks through the Orthodox Divine Liturgy of St. John Chrysostom, moment by moment. Poetic passages, short quotations for choir, priest and deacon, and drawings of a church that grows from dark to gold to daylight.">
<meta name="description" content="A walk through the Divine Liturgy of St. John Chrysostom, moment by moment: what is sung, what is whispered, and what it means.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alegreya+Sans:wght@400;700&family=Alegreya:ital,wght@0,400;0,600;1,400&family=Forum&display=swap">
<style>
:root {
	--space-1: .25rem; --space-2: .5rem; --space-3: .75rem; --space-4: 1rem; --space-5: 1.5rem; --space-6: 2rem; --space-7: 3rem; --space-8: 4rem;
	--gap: clamp(5rem, 12vw, 9rem);
	--gutter: clamp(1.25rem, 6vw, 5rem);
	--font-display: Forum, "Palatino Linotype", Palatino, serif;
	--font-body: Alegreya, "Palatino Linotype", Palatino, serif;
	--font-label: "Alegreya Sans", "Gill Sans", system-ui, sans-serif;
	--text-small: 1rem; --text-body: 1.1875rem;
	--text-poem: clamp(1.3125rem, 1.1rem + .9vw, 1.625rem);
	--text-sung: clamp(1.625rem, 1.2rem + 1.8vw, 2.5rem);
	--text-heading: clamp(1.75rem, 1.4rem + 1.4vw, 2.375rem);
	--text-title: clamp(2.5rem, 1.6rem + 4.2vw, 5rem);
	color-scheme: dark;
}
/* One ground per part of the service. --ink text, --soft secret and secondary text. */
.night { --bg: #1b1118; --ink: #f3e6d6; --soft: #c0a9a4; --l: #b98f62; --f: #35202a; --d: #150c12; --g: #f0b45c; --r: #7a2f2c; --b: #2f4257; --k: #c98f5e; --h: #1c0f12; --w: #22151e; }
.ember { --bg: #45131a; --ink: #fbe9da; --soft: #e0b3a6; --l: #e0a868; --f: #6a2024; --d: #2e0b11; --g: #ffc766; --r: #8c2c27; --b: #2f4a63; --k: #d29a69; --h: #22090c; --w: #541920; }
.lapis { --bg: #143456; --ink: #f1f1e6; --soft: #b4c9dc; --l: #ecc98a; --f: #2b5a86; --d: #0d2440; --g: #f6cd78; --r: #8a3530; --b: #2b5a86; --k: #dba878; --h: #0d2440; --w: #1b4068; }
.cinnabar { --bg: #8f2a1d; --ink: #fff2e2; --soft: #fbd3bd; --l: #ffd58c; --f: #b2402b; --d: #6b1a12; --g: #ffd36e; --r: #7a2018; --b: #2b4e6e; --k: #e0ab7a; --h: #4a120c; --w: #9b3222; }
.gold { --bg: #edbf55; --ink: #33150c; --soft: #5e2f14; --l: #6b2413; --f: #f8dc92; --d: #c78a2a; --g: #fff3c4; --r: #b23a28; --b: #2f6184; --k: #e9b887; --h: #4a1a10; --w: #f2cb6c; color-scheme: light; }
.day { --bg: #fdfdfa; --ink: #14304d; --soft: #44617c; --l: #1d4467; --f: #dbe9f0; --d: #a9ced9; --g: #fff6d0; --r: #b23a28; --b: #2f6184; --k: #e9b887; --h: #14304d; --w: #fdfdfa; color-scheme: light; }

* { box-sizing: border-box; min-width: 0; }
html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
body { margin: 0; background: #1b1118; font: 400 var(--text-body)/1.6 var(--font-body); overflow-x: clip; }
.part { background: var(--bg); color: var(--ink); }
.turn { height: clamp(10rem, 38vh, 24rem); }
svg { display: block; width: 100%; overflow: visible; }
.church { overflow-x: clip; }
.church svg { width: max(100%, 40rem); margin-left: calc((100% - max(100%, 40rem)) / 2); }
.nb { white-space: nowrap; }
h1, h2, h3 { font-family: var(--font-display); font-weight: 400; line-height: 1.08; margin: 0; text-wrap: balance; }
h2 { font-size: var(--text-title); }
h3 { font-size: var(--text-heading); }
p { margin: 0; }
a { color: inherit; }
:focus-visible { outline: 3px solid currentColor; outline-offset: 4px; border-radius: 2px; }

.wrap { max-width: 68rem; margin-inline: auto; padding-inline: var(--gutter); }
.moment { padding-block: var(--gap); }
.moment > .wrap > * + * { margin-top: var(--space-7); }
.poem { font-size: var(--text-poem); line-height: 1.5; max-width: 34em; text-wrap: pretty; }
.poem + .poem { margin-top: var(--space-5); }

/* Threshold */
.threshold { display: grid; min-height: 100svh; grid-template-rows: auto 1fr; }
.threshold header { padding: clamp(2.5rem, 7vh, 5rem) var(--gutter) var(--space-6); max-width: 78rem; width: 100%; margin-inline: auto; }
h1 { font-size: clamp(3.25rem, 1.5rem + 8.4vw, 8rem); line-height: .95; }
.threshold header p { margin-top: var(--space-4); max-width: 30em; }
.threshold .church { display: grid; align-items: end; }
.threshold .church { --cw: max(100%, 40rem, 95svh); }
.threshold svg { width: var(--cw); margin-left: calc((100% - var(--cw)) / 2); max-height: 60rem; }

/* Voices */
.v { padding-left: var(--space-5); border-left: 2px solid var(--l); }
.v + .v, .poem + .v, .v + .poem { margin-top: var(--space-5); }
.v b { display: block; font: 400 var(--text-small)/1.4 var(--font-label); color: var(--soft); margin-bottom: var(--space-1); }
.sung { font-family: var(--font-display); font-size: var(--text-sung); line-height: 1.22; text-wrap: balance; }
.aloud { font-size: var(--text-poem); line-height: 1.45; max-width: 34em; }
.secret { font-style: italic; color: var(--soft); border-left-style: dotted; border-left-width: 3px; margin-left: clamp(1.5rem, 8vw, 6rem); max-width: 32em; }
.key { display: grid; gap: var(--space-5); }
.key .v { margin-top: 0; }

/* Two things at once */
.together { position: relative; }
.together .v { margin-block: 0 var(--space-6); }
.break { padding-left: var(--space-5); color: var(--soft); font-family: var(--font-label); font-size: var(--text-small); }

/* Quiet moments */
.quiet { max-width: 68rem; margin-inline: auto; padding: var(--space-7) var(--gutter); }
.quiet h3 { margin-bottom: var(--space-4); }
.quiet .sung { font-size: var(--text-heading); }

details { max-width: 40em; margin-top: var(--space-5); }
summary { display: inline-flex; align-items: center; gap: var(--space-2); min-height: 2.75rem; cursor: pointer; font: 400 var(--text-small)/1.4 var(--font-label); text-decoration: underline; text-underline-offset: .3em; text-decoration-thickness: 1px; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary::before { content: "+"; font-size: 1.25em; width: .7em; text-decoration: none; }
details[open] summary::before { content: "\\2212"; }
summary:hover { text-decoration-thickness: 2px; }
details > div { padding-top: var(--space-2); }
details p + p { margin-top: var(--space-4); }

.picture svg { height: clamp(20rem, 48vw, 36rem); }
@media (min-width: 48rem) { .picture svg { height: auto; max-height: 46rem; } }
.cherub svg { width: min(100%, 46rem); margin-inline: auto; }

.end { padding-block: var(--space-7) 8rem; font-size: var(--text-small); }
.end p { max-width: 44em; }
.end p + p { margin-top: var(--space-3); }

/* Where you are */
.bar { position: fixed; z-index: 2; inset: auto 0 0; margin: 0 auto var(--space-4); width: fit-content; max-width: calc(100% - 2rem); display: flex; align-items: center; background: #1b1118; color: #f3e6d6; border: 1px solid #8d6f55; border-radius: 1.5rem; font: 400 var(--text-small)/1.3 var(--font-label); }
.bar span { padding-left: var(--space-5); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.bar button { flex: none; min-height: 2.75rem; padding: 0 var(--space-5); font: inherit; font-weight: 700; color: inherit; background: none; border: 0; border-radius: 1.5rem; cursor: pointer; }
.bar button:hover { text-decoration: underline; text-underline-offset: .3em; }
#contents { border: 0; padding: var(--space-6); margin: auto; width: min(34rem, calc(100% - 2rem)); max-height: 82vh; overflow: auto; background: #f3e6d6; color: #2a1720; border-radius: .5rem; font-family: var(--font-label); }
#contents::backdrop { background: rgb(15 8 12 / .7); }
#contents header { display: flex; justify-content: space-between; align-items: center; }
#contents h2 { font-size: var(--text-heading); }
#contents h3 { font: 400 var(--text-small)/1.4 var(--font-label); color: #6d4a4a; margin-top: var(--space-5); }
#contents ul { list-style: none; margin: 0; padding: 0; }
#contents a { display: flex; align-items: center; min-height: 2.75rem; font: 400 1.25rem/1.2 var(--font-display); text-decoration: none; }
#contents a:hover { text-decoration: underline; text-underline-offset: .25em; }
#contents a[aria-current] { color: #a3261b; }
#contents a[aria-current]::after { content: "You are here"; margin-left: auto; font: 400 var(--text-small)/1 var(--font-label); }
#contents button { min-height: 2.75rem; padding: 0 var(--space-3); font: 700 var(--text-small)/1 var(--font-label); background: none; border: 0; color: inherit; cursor: pointer; }

/* A candle that burns down as you read */
.candle { display: none; }

@media (min-width: 48rem) {
	.quiet { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: var(--space-7); }
	.quiet h3 { margin: 0; }
	.together { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); column-gap: var(--space-7); grid-auto-rows: minmax(4.5rem, auto); }
	.together::before, .together::after { content: ""; grid-row: 1 / -1; }
	.together .v { border: 0; margin: 0; padding-block: var(--space-4) var(--space-5); position: relative; }
	.together .sung { grid-column: 1; }
	.together .secret { grid-column: 2; }
	.thread { position: absolute; top: 0; bottom: 0; left: 0; border-left: 2px solid var(--l); }
	.thread.two { left: calc((100% - var(--space-7)) * 1.15 / 2.15 + var(--space-7)); border-left: 3px dotted var(--soft); top: 3rem; }
	.together::before, .together::after { display: none; }
}
@media (min-width: 72rem) {
	.candle { display: block; position: fixed; z-index: 1; right: 1.75rem; bottom: 1.5rem; width: 12px; height: calc(4rem + (100vh - 11rem) * (1 - var(--p, 0))); background: #e9cd92; border: 1.5px solid #5e2f14; border-radius: 3px 3px 0 0; pointer-events: none; }
	.candle::before { content: ""; position: absolute; left: 50%; bottom: calc(100% + 5px); width: 14px; height: 24px; translate: -50% 0; background: #fff0bd; border: 1.5px solid #c26a1c; border-radius: 50% 50% 50% 50% / 68% 68% 32% 32%; }
	.candle::after { content: ""; position: absolute; left: 50%; bottom: 100%; width: 2px; height: 10px; translate: -50% 0; background: #33150c; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
</style>
</head>
<body>
<main>
<div class="part night">
	<div class="threshold" id="top">
		<header><h1>The Divine Liturgy</h1>
		<p class="poem">The church is dark, and someone has already lit a lamp. Come in. Nobody expects you to know what happens next.</p></header>
		<div class="church">${screen(false, 1, "A dark church. One lamp burns before the closed doors of the icon screen.")}</div>
	</div>
	<section class="moment"><div class="wrap">
		<p class="poem">This is the Liturgy of St. John Chrysostom, as a parish in Finland might serve it on an ordinary Sunday. Several voices will speak, sometimes at once. This is how to tell them apart.</p>
		<div class="key">${v("Choir", "sung", "Large words are sung.")}${v("Priest or deacon, aloud", "aloud", "Upright words are spoken or chanted for everyone to hear.")}${v("Priest, in secret", "secret", "Slanted words are prayed quietly at the altar, while something else is happening.")}</div>
	</div></section>
	<section class="moment" id="preparation"><div class="wrap">
		<h2>Before anyone sings, there is bread</h2>
		<p class="poem">Behind the closed doors a priest bends over a small loaf. He cuts a square from its heart and calls it the Lamb. Around it he lays crumbs: one for the Mother of God, some for the saints, and one for every name he has been asked to carry.</p>
		<p class="poem">You may still be looking for a place to stand. Your name may already be on the plate.</p>
		${more("<p>This is the proskomedia, or preparation. The priest takes portions from five loaves, recalling the five loaves that fed the crowd in the wilderness. The bread left over is blessed and shared after the service as antidoron.</p><p>Wine and a little water are poured into the cup, and both are covered with veils until the Great Entrance.</p>")}
	</div></section>
</div>
<div class="turn" style="background:linear-gradient(in oklab,#1b1118,#45131a)"></div>
<div class="part ember">
	<section class="moment" id="kingdom"><div class="wrap">
		<h2>It begins at the end</h2>
		<p class="poem">The first words ask for nothing. They announce a destination, as a conductor might before the train has moved. We are going to the Kingdom. By saying so, we are already on the way.</p>
		${v("Priest, aloud", "aloud", "Blessed is the kingdom of the Father, and of the Son, and of the Holy Spirit, now, and ever, and unto ages of ages.")}${v("Choir", "sung", "Amen.")}
	</div></section>
	${quiet("litany", "The Great Litany", "The deacon names the world, piece by piece: peace, the city, the weather, the harvest, travellers, the sick, prisoners. After each one the choir lays the same three words, like a hand on a shoulder.", v("Choir", "sung", "Lord, have mercy."), "<p>A litany is a chain of short petitions, each answered by the people. This one is called Great because it is the longest and widest. It ends by remembering the Mother of God and all the saints, and by entrusting “ourselves, and each other, and all our life” to Christ.</p>")}
	${quiet("antiphons", "The antiphons", "Psalms, sung back and forth like people calling across a valley. Then the Beatitudes, where the poor, the grieving and the hungry are told that they are the lucky ones.", v("Choir", "sung", "In thy Kingdom remember us, O Lord, when thou comest into thy Kingdom."), "<p>There are three antiphons, with short litanies between them. Which texts are sung varies by day and by local custom.</p>")}
	${quiet("little-entrance", "The Little Entrance", "The Gospel book is carried out among the people and back in again. The priest quietly asks for company.", v("Priest, in secret", "secret", "Cause that with our entrance may enter also the holy Angels with us serving thee."), "<p>The entrance happens as the third antiphon ends. The deacon raises the Gospel book and calls out “Wisdom, O believers!”</p>")}
</div>
<div class="turn" style="background:linear-gradient(in oklab,#45131a,#1b1524,#143456)"></div>
<div class="part lapis">
	<section class="moment" id="cherubic">
		<div class="cherub">${cherub("A cherub: one still face at the centre of six great wings.")}</div>
		<div class="wrap">
			<h2>We stand in for the angels</h2>
			<div><p class="poem">Now the singing slows until it hardly moves. Until this hymn ends, you are not the audience. You have been given a part.</p>
			<p class="poem">You are the cherubim, who stand around the throne and have never once stopped singing. You have no wings. You have a coat, and a phone, and Monday. Put them down. Someone is about to be carried past you, and you will want your hands empty.</p></div>
			<div class="together"><i class="thread"></i><i class="thread two"></i>
				<p class="v sung" style="grid-row:1/span 2"><b>Choir</b> Let us, the Cherubim mystically representing,</p>
				<p class="v secret" style="grid-row:2/span 2"><b>Priest, in secret, at the same time</b> No one who is in bondage unto carnal desires and sensual pleasures is worthy to approach, or to come near, or to serve thee, O King of Glory.</p>
				<p class="v sung" style="grid-row:3/span 2"><b>Choir</b> and unto the <span class="nb">Life-giving</span> Trinity the <span class="nb">thrice-holy</span> chant intoning,</p>
				<p class="v secret" style="grid-row:4/span 2"><b>Priest, in secret</b> Look down upon me, a sinner, and cleanse my soul and my heart from an evil conscience.</p>
				<p class="v sung" style="grid-row:5/span 2"><b>Choir</b> all cares terrestrial now lay aside.</p>
				<p class="v secret" style="grid-row:6/span 2"><b>Priest, in secret</b> For it is thou who offerest and art offered, who receivest and art thyself received.</p>
			</div>
			<p class="poem">Out here we sing that we are angels. In there he whispers that he is not worthy. Both are true, and they are being said in the same breath.</p>
			${more("<p>The hymn is sung slowly because it covers a good deal of work. While the choir sings, the priest says this prayer, the deacon censes the altar and the church, and both go to the side table where the prepared gifts are waiting.</p><p>It was added to the Liturgy under the Emperor Justinian, in 573 or 574. It breaks off in the middle of its sentence for the Great Entrance, and is finished afterwards.</p><p>The words come from Isabel Hapgood’s translation of 1906.</p>")}
		</div>
	</section>
	<section id="great-entrance" class="moment" style="padding-top:0">
		<div class="wrap"><p class="break">The hymn stops in the middle of its sentence.</p></div>
		<div class="picture" style="margin-top:var(--space-7)">${procession("The Great Entrance. A candle comes first, then the deacon holding the covered bread above his head, then the priest with the veiled cup.")}</div>
		<div class="wrap">
			<h2 style="margin-top:var(--space-7)">The side door opens</h2>
			<p class="poem">A candle comes first. Then the bread, held high. Then the cup. They cross the church slowly, close enough to touch, and people bow as they would for a king who has not yet been crowned.</p>
			${v("Priest, aloud", "aloud", "All you Orthodox Christians, may the Lord God remember in his kingdom always, now, and ever, and unto ages of ages.")}
			<p class="poem">To be remembered by God is to be alive. It is all that is asked for you, and it is everything.</p>
			<p class="break">The gifts reach the altar. The hymn picks up where it left off.</p>
			${v("Choir", "sung", "That we may raise on high the King of all, like conqueror on shield and spears, by the Angelic Hosts invisibly up-borne.")}
			${more("<p>The procession leaves by the north door of the icon screen, on the left as you face it, and enters again through the holy doors in the centre. Without a deacon, the priest carries both paten and cup.</p><p>The bread and wine have not yet been consecrated. They are honoured as gifts on their way to being given.</p><p>The shield in the hymn is a Roman soldier’s. Troops raised a new emperor on a shield so that everyone could see him. Here the army is made of angels, and nobody can see it at all.</p>", true)}
		</div>
	</section>
</div>
<div class="turn" style="background:linear-gradient(in oklab,#143456,#3b1a30,#8f2a1d)"></div>
<div class="part cinnabar">
	<section class="moment" id="spirit"><div class="wrap">
		<h2>Everything is given back</h2>
		<p class="poem">Wheat, water, grapes, work, a Sunday morning. None of it was ours to begin with. The deacon crosses his arms and lifts the bread and the cup, and the whole world is handed back to the one who made it.</p>
		${v("Priest, aloud", "aloud", "Thine own, of thine own, we offer unto thee, in behalf of all, and for all.")}
		<div class="together"><i class="thread"></i><i class="thread two"></i>
			<p class="v sung" style="grid-row:1/span 2"><b>Choir</b> We praise thee, we bless thee, we give thanks unto thee, O Lord,</p>
			<p class="v secret" style="grid-row:2/span 2"><b>Priest, in secret, at the same time</b> And we beseech and implore thee, that thou wilt send thy Holy Spirit upon us, and upon these Gifts here spread forth.</p>
			<p class="v sung" style="grid-row:3/span 2"><b>Choir</b> and we pray unto thee, O our God.</p>
		</div>
		<p class="poem">Upon us first. Then upon the gifts.</p>
		${more("<p>This prayer is the epiclesis, the calling down of the Holy Spirit. The Church teaches that the bread and wine truly become the body and blood of Christ, but has never settled on a formula to explain how.</p><p>In some parishes the prayer is now said aloud.</p>")}
	</div></section>
</div>
<div class="turn" style="background:linear-gradient(in oklab,#8f2a1d,#d9772f,#edbf55)"></div>
<div class="part gold">
	<section class="moment" id="communion">
		<div class="picture">${chalice("The cup and the spoon, with light pouring from them.")}</div>
		<div class="wrap">
			<h2 style="margin-top:var(--space-7)">Then it says your name</h2>
			${v("Deacon, aloud", "aloud", "In the fear of God and with faith draw near.")}
			<p class="poem">The doors are open. All morning the prayers have been for everyone. Now people cross their arms over their chests and come up one at a time, and each is called by name.</p>
			${v("Choir", "sung", "Receive ye the Body of Christ; taste ye of the Fountain of Life.")}
			${more("<p>Communion is given from a single cup, bread and wine together, on a spoon. It is received by Orthodox Christians who have prepared for it. Visitors are welcome to stay, watch and pray.</p>")}
		</div>
	</section>
	<div class="church">${screen(true, 6, "The same church. All the lamps burn, the holy doors stand open, and light fills the altar.")}</div>
</div>
<div class="turn" style="background:linear-gradient(in oklab,#c78a2a,#f6dfa0,#fdfdfa)"></div>
<div class="part day">
	<section class="moment" id="dismissal"><div class="wrap">
		<h2>The last instruction is to leave</h2>
		${v("Priest, aloud", "aloud", "Let us depart in peace.")}
		<p class="poem">You were asked at the door to put everything down. It is all still there: the coat, the phone, Monday. Pick it up. It may weigh something different now.</p>
	</div></section>
	${morning("The church doors stand open on a bright morning, with birches and a lake.")}
	<footer class="end"><div class="wrap">
		<p>Quotations are from Isabel Hapgood’s <cite>Service Book of the Holy Orthodox-Catholic Apostolic Church</cite>, 1906. Facts draw on <a href="https://orthodoxwiki.org/Divine_Liturgy">OrthodoxWiki</a> and <a href="https://orthodoxfieldguide.com/">A Field Guide to the Orthodox Church</a>.</p>
		<p>Customs differ from parish to parish. If yours does it another way, trust your parish.</p>
	</div></footer>
</div>
</main>
<i class="candle" aria-hidden="true"></i>
<nav class="bar" aria-label="Place in the service"><span id="here">The Divine Liturgy</span><button type="button" popovertarget="contents">Contents</button></nav>
<div id="contents" popover role="dialog" aria-labelledby="ct"><header><h2 id="ct">Contents</h2><button type="button" popovertarget="contents" popovertargetaction="hide">Close</button></header>
${toc.map(([t, l]) => `<h3>${t}</h3><ul>${l.map(([i, n]) => `<li><a href="#${i}">${n}</a></li>`).join("")}</ul>`).join("")}</div>
<script>
{
	const links = [...document.querySelectorAll("#contents a")];
	const stops = links.map((a) => ({ a, el: document.querySelector(a.hash) }));
	const here = document.querySelector("#here");
	let queued = false;
	const update = () => {
		queued = false;
		const root = document.documentElement;
		root.style.setProperty("--p", Math.min(1, scrollY / (root.scrollHeight - innerHeight)));
		const now = stops.filter((s) => s.el.getBoundingClientRect().top < innerHeight / 2).pop();
		here.textContent = now ? now.a.textContent : "The Divine Liturgy";
		for (const s of stops) s === now ? s.a.setAttribute("aria-current", "true") : s.a.removeAttribute("aria-current");
	};
	addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
	addEventListener("resize", update);
	document.querySelector("#contents").addEventListener("click", (e) => { if (e.target.closest("a")) e.currentTarget.hidePopover(); });
	update();
}
</script>
</body>
</html>
`;
await Bun.write(out + "liturgy.html", html);
await Bun.write(out + "favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#143456"/><path d="M16 4C21 10 22 14 20 17C19 19 17.500 20 16 20C14.500 20 13 19 12 17C10 14 11 10 16 4Z" fill="#f6cd78"/><path d="M13 21H19V30H13Z" fill="#f1f1e6"/></svg>\n`);
