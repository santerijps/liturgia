import { crest, divider, frame, initial } from "./ornament";
const out = `${import.meta.dir}/../`; // run: bun docs/design/source/build.ts
const uri = (s: string) =>
	`url("data:image/svg+xml,${encodeURIComponent(s).replace(/'/g, "%27")}")`;
let stage = 0;
const v = (who: string, how: string, text: string) =>
	`<p class="v ${how}"><b>${who}</b> ${text}</p>`;
/** Opening paragraph with a drawn initial. The whole first word stays readable to screen readers. */
const open = (text: string) => {
	const [first, ...rest] = text.split(" ");
	const word = first.replace(/^“/, ""); // an initial takes the place of an opening quotation mark
	return `<p class="lead">${initial(word[0], stage)}<span aria-hidden="true">${word.slice(1)}</span><span class="vh">${first}</span> ${rest.join(" ")}</p>`;
};
const cite = (s: string) => `<cite>${s}</cite>`;
const more = (html: string, isOpen = false) =>
	`<details${isOpen ? " open" : ""}><summary>Read more</summary><div>${html}</div></details>`;
/** Every "Read more" has the same order: where the words come from, how they came into the service, what is done. */
interface Notes {
	scripture?: string;
	history?: string;
	practice?: string;
}
const notes = ({ scripture, history, practice }: Notes, isOpen = false) =>
	more(
		[
			["In Scripture", scripture],
			["Its history", history],
			["What happens", practice],
		]
			.filter(([, t]) => t)
			.map(([l, t]) => `<p><b>${l}</b> ${t}</p>`)
			.join(""),
		isOpen,
	);
const gate = (title: string, what: string) =>
	`<header class="gate"><h2>${title}</h2><p>${what}</p></header>`;
const quiet = (id: string, title: string, body: string) =>
	`${divider(stage)}<section id="${id}"><h3>${title}</h3>${body}</section>`;
const toc: [string, [string, string][]][] = [
	["Before the beginning", [["preparation", "The preparation of the gifts"]]],
	[
		"The Liturgy of the Word",
		[
			["kingdom", "Blessed is the Kingdom"],
			["litany", "The Great Litany"],
			["antiphons", "The antiphons"],
			["little-entrance", "The Little Entrance"],
			["trisagion", "The Trisagion"],
			["epistle", "The Epistle"],
			["gospel", "The Gospel"],
		],
	],
	[
		"The Liturgy of the Faithful",
		[
			["cherubic", "The Cherubic Hymn"],
			["great-entrance", "The Great Entrance"],
			["spirit", "The calling down of the Spirit"],
			["communion", "Communion"],
		],
	],
	["Out into the world", [["dismissal", "The dismissal"]]],
];
const part = (n: number, html: () => string) => {
	stage = n;
	return `<div class="part s${n}">${html()}</div>`;
};

const body = [
	part(
		0,
		() => `
<section id="preparation">${gate("The Lamb is prepared", "The preparation of the gifts")}
${open(`“He is brought as a lamb to the slaughter,” wrote Isaiah, “and as a sheep before her shearers is dumb, so he openeth not his mouth.” ${cite("Isaiah 53:7")}`)}
<p>Centuries later the prophet’s words are still being said, quietly, over a loaf of bread. Behind the icon screen the priest cuts a square from its centre. The Church calls that square the Lamb.</p>
<p>Around it he lays small pieces: for the Mother of God, for the saints, for the living and the departed, each by name. Before a word is sung, the whole Church is gathered on one plate.</p>
${v("Priest, in secret, as he cuts", "secret", "He was led as a sheep to the slaughter. And as a spotless lamb before his shearers is dumb, so opened he not his mouth.")}
${notes({
	scripture: `The priest’s words are Isaiah’s prophecy of the suffering servant. ${cite("Isaiah 53:7")} John the Baptist gave the prophecy its name when he saw Jesus: “Behold the Lamb of God, which taketh away the sin of the world.” ${cite("John 1:29")}`,
	history:
		"At first this was no more than a practical task. In early Constantinople people handed their bread and wine to the deacons as they arrived. The prayers and the order of the pieces grew up around it over the centuries.",
	practice:
		"This is the proskomedia, or offering. In the Slavic custom five loaves are used, recalling the five that fed the crowd in the wilderness. Wine and a little water are poured into the cup, and both paten and cup are veiled until the Great Entrance. The bread left over is blessed and shared after the service as antidoron.",
})}</section>`,
	),
	part(
		1,
		() => `
<section id="kingdom">${gate("Blessed is the Kingdom", "The beginning of the Liturgy")}
${open(`“The time is fulfilled, and the kingdom of God is at hand.” ${cite("Mark 1:15")} Those are the first words Christ preaches in the Gospel of Mark. The first words of the Liturgy answer them.`)}
${v("Priest", "aloud", "Blessed is the kingdom of the Father, and of the Son, and of the Holy Spirit, now, and ever, and unto ages of ages.")}
${v("Choir", "sung", "Amen.")}
<p>Nothing has been asked for yet. The Kingdom is named and blessed, and with one word the people consent to enter it.</p>
${notes({
	scripture: `The kingdom of God is the heart of Christ’s preaching, from its first sentence. ${cite("Mark 1:14–15")} “Amen” is a Hebrew word that has never been translated. It means “truly”, or “so be it”.`,
	history:
		"Until at least the eleventh century the bishop entered the church only later, at what is now the Little Entrance. That was once the beginning of the Liturgy, and everything before it was added in front.",
	practice:
		"The priest lifts the Gospel book and makes the sign of the cross with it over the altar as he sings the blessing.",
})}</section>
${quiet(
	"litany",
	"The Great Litany",
	`<p>Saint Paul asked that “supplications, prayers, intercessions, and giving of thanks, be made for all men.” ${cite("1 Timothy 2:1")} The deacon does exactly this: for peace, for the city, for good weather and harvests, for travellers, the sick and the captive.</p><p>To each petition the people give the answer that blind Bartimaeus cried from the roadside, “have mercy on me.” ${cite("Mark 10:47")}</p>${v("Choir", "sung", "Lord, have mercy.")}${notes(
		{
			scripture: `“Have mercy” runs through the Psalms. ${cite("Psalm 123:3")} In the Gospels it is the cry of the blind, of a mother, and of ten lepers. ${cite("Mark 10:47")} ${cite("Matthew 15:22")} ${cite("Luke 17:13")}`,
			history:
				"Around the year 150 Justin Martyr wrote that Christians at the Eucharist prayed for themselves “and for all others in every place.” In the fourth century the pilgrim Egeria heard the people of Jerusalem answer the deacon with Kyrie eleison, “Lord, have mercy.” This litany did not always open the service: the people’s prayers once came after the readings.",
			practice:
				"The deacon sings each petition and the people answer. It is also called the Litany of Peace, because its first petitions ask for peace. It ends by remembering the Mother of God and all the saints, and by entrusting one another and our whole life to Christ.",
		},
	)}`,
)}
${quiet(
	"antiphons",
	"The antiphons",
	`<p>The psalms are sung, and then the Beatitudes. Their refrain is the prayer of the thief crucified beside Christ, who asked only to be remembered, and was promised paradise that same day. ${cite("Luke 23:42–43")}</p>${v("Choir", "sung", "In thy Kingdom remember us, O Lord, when thou comest into thy Kingdom.")}${notes(
		{
			scripture: `The first two antiphons are commonly “Bless the Lord, O my soul” ${cite("Psalm 103")} and “Praise the Lord, O my soul.” ${cite("Psalm 146")} The third is the Beatitudes, from the Sermon on the Mount, ${cite("Matthew 5:3–12")} with the thief’s prayer as its refrain. ${cite("Luke 23:42")}`,
			history:
				"The name comes from the old way of singing them: two choirs, each answering the other. After the second antiphon comes the hymn “Only-begotten Son”, attributed to the Emperor Justinian in the sixth century. It confesses that the one who was crucified is “one of the Holy Trinity.”",
			practice:
				"There are short litanies between the antiphons. Psalms and Beatitudes are the Slavic custom. Greek parishes usually sing brief refrains instead, and feasts have antiphons of their own.",
		},
	)}`,
)}
${quiet(
	"little-entrance",
	"The Little Entrance",
	`<p>The Gospel book is carried out and in again through the holy doors. We have come, says the Letter to the Hebrews, “unto the city of the living God,” and “to an innumerable company of angels.” ${cite("Hebrews 12:22")} The priest prays that they will come in with us.</p>${v("Priest, in secret", "secret", "Cause that with our entrance may enter also the holy Angels with us serving thee, and with us glorifying thy goodness.")}${notes(
		{
			scripture: `The hymn that follows begins with a psalm: “O come, let us worship and bow down.” ${cite("Psalm 95:6")}`,
			history:
				"This was once simply everyone walking in through the door, and the Gospel book being brought from the place where it was kept. As the clergy came to begin the service inside, the entrance became a procession out of the altar and back.",
			practice:
				"The deacon raises the Gospel book and calls out “Wisdom, O believers!” Then come the troparia and kontakia, short hymns for the day, the feast and the saints.",
		},
	)}`,
)}
<section id="trisagion">${gate("Holy God, Holy Mighty", "The Trisagion, or Thrice-Holy Hymn")}
${open(`They “rest not day and night, saying, Holy, holy, holy, Lord God Almighty, which was, and is, and is to come.” ${cite("Revelation 4:8")}`)}
<p>So Saint John heard the living creatures singing around the throne. The Church takes up their threefold “holy” and adds the one thing that angels have no need to say: have mercy upon us.</p>
<div class="together">
<p class="v sung"><b>Choir</b> O Holy God, Holy Mighty, Holy Immortal One, have mercy upon us.</p>
<p class="v secret"><b>Priest, in secret, at the same time</b> O holy God, who restest in the Saints; who art hymned by the Seraphim with a thrice-holy cry, and glorified by the Cherubim, and adored by every heavenly Power.</p>
</div>
${notes({
	scripture: `The threefold “holy” is the song of the seraphim in Isaiah’s vision, ${cite("Isaiah 6:3")} heard again in the Revelation of John. ${cite("Revelation 4:8")}`,
	history:
		"This is one of the oldest hymns in the service. The bishops at the Council of Chalcedon cried it out in 451. Tradition says that when an earthquake shook Constantinople, in the days of Patriarch Proclus (434–446), a child was lifted into the air and heard the angels singing these words. When the people sang them, the shaking stopped. Historians are cautious about the story, but not about the age of the hymn.",
	practice: `It is sung several times over, and many people cross themselves and bow each time. On the great baptismal feasts it gives way to “As many as have been baptized into Christ have put on Christ,” from Saint Paul. ${cite("Galatians 3:27")} It is not the same as the “Holy, holy, holy” sung later, in the prayer over the gifts.`,
})}</section>
${quiet(
	"epistle",
	"The Epistle",
	`<p>“I charge you by the Lord,” wrote Saint Paul to the Thessalonians, “that this epistle be read unto all the holy brethren.” ${cite("1 Thessalonians 5:27")} It still is. A verse from the Psalms is sung first, the prokeimenon, and then a reader stands among the people and reads from the letters of the apostles or from their Acts.</p>${v("Reader", "aloud", "The Lesson from the Epistle of the holy Apostle.")}<p>When the reading ends, the choir answers with a word from the songs of heaven, ${cite("Revelation 19:1")} to greet the Gospel.</p>${v("Choir", "sung", "Alleluia, alleluia, alleluia.")}${notes(
		{
			scripture: `The apostles meant their letters to be read aloud in the assembly, and passed on to the next church. ${cite("Colossians 4:16")} “Alleluia” is Hebrew for “praise the Lord”, and is another word that was never translated.`,
			history:
				"The pattern of readings came from the synagogue. Around 150 Justin Martyr describes the writings of the apostles or the prophets being read on Sunday “as long as time permits.” The Byzantine Liturgy once had an Old Testament reading too. It had disappeared by the eighth century, and the prokeimenon is what remains of the psalm that was sung beside it.",
			practice:
				"The calendar sets the reading, not the priest. On an ordinary Sunday the prokeimenon changes with the tone of the week. The deacon censes the church in preparation for the Gospel.",
		},
	)}`,
)}
<section id="gospel">${gate("Let us listen to the Holy Gospel", "The Gospel reading")}
${open(`Ezra “opened the book in the sight of all the people … and when he opened it, all the people stood up.” ${cite("Nehemiah 8:5")}`)}
<p>The people stand now as they stood then. A candle is carried before the book. While the Alleluia is sung, the priest has prayed for all who are about to hear it.</p>
${v("Priest, in secret", "secret", "Illumine our hearts, O God who lovest mankind, with the pure light of thy divine knowledge, and open the eyes of our understanding to the comprehension of the proclamation of thy Gospel.")}
${v("Priest", "aloud", "Wisdom, O believers! Let us listen to the Holy Gospel.")}
${v("Choir", "sung", "Glory to thee, O Lord; glory to thee.")}
<p>The choir does not speak <em>about</em> Christ here, but <em>to</em> him. In the reading of the Gospel he is present and teaching, as he was in the synagogue at Nazareth when he closed the book and said, “This day is this scripture fulfilled in your ears.” ${cite("Luke 4:21")}</p>
${notes({
	scripture: `At Nazareth Jesus stood up to read from Isaiah, then sat down and explained it. ${cite("Luke 4:16–21")} A reading followed by a sermon has been the shape of this part of the service ever since. The priest’s prayer asks for what the risen Christ gave his disciples: “Then opened he their understanding, that they might understand the scriptures.” ${cite("Luke 24:45")}`,
	history:
		"The year’s cycle of Gospel readings took shape in the early centuries. The book itself soon became an object of honour. It lies on the altar, as a sign that God is present there.",
	practice:
		"The deacon chants the Gospel, or the priest if there is no deacon. The same words, “Glory to thee, O Lord,” are sung before and after it. The homily usually follows, and then litanies for the needs of the Church.",
})}</section>`,
	),
	part(
		2,
		() => `
<section id="cherubic">${gate("The song of the seraphim", "The Cherubic Hymn")}
${open(`Isaiah saw the Lord “sitting upon a throne, high and lifted up,” and the seraphim crying one to another, “Holy, holy, holy, is the Lord of hosts: the whole earth is full of his glory.” ${cite("Isaiah 6:1–3")}`)}
<p>What the prophet saw in a vision, we now enter in song. We take the place of the angels, and their hymn is given to us to sing. And as Isaiah answered, “Woe is me! for I am undone,” ${cite("Isaiah 6:5")} so the priest, at the same moment, confesses that no one is worthy to stand there.</p>
<div class="together">
<p class="v sung"><b>Choir</b> Let us, the Cherubim mystically representing,</p>
<p class="v secret"><b>Priest, in secret, at the same time</b> No one who is in bondage unto carnal desires and sensual pleasures is worthy to approach, or to come near, or to serve thee, O King of Glory.</p>
<p class="v sung"><b class="vh">Choir</b> and unto the <span class="nb">Life-giving</span> Trinity the <span class="nb">thrice-holy</span> chant intoning,</p>
<p class="v secret"><b class="vh">Priest, in secret</b> Look down upon me, a sinner, and thine unprofitable servant, and cleanse my soul and my heart from an evil conscience.</p>
<p class="v sung"><b class="vh">Choir</b> all cares terrestrial now lay aside.</p>
<p class="v secret"><b class="vh">Priest, in secret</b> For it is thou who offerest and art offered, who receivest and art thyself received, O Christ our God.</p>
</div>
<p>Saint John Chrysostom, whose name this Liturgy bears, asked what a person sees who stands here: “Can you then think that you are still among men, and standing upon the earth?” ${cite("On the Priesthood III.4")}</p>
${notes({
	scripture: `The hymn joins two visions of the throne of God: Isaiah’s seraphim, ${cite("Isaiah 6:1–3")} and the cherubim on whom the Psalms say that the Lord is enthroned. ${cite("Psalm 99:1")}`,
	history:
		"It was brought into the Liturgy under the Emperor Justin II, in 573–574, to be sung while the gifts were carried in. The emperor ordered it to be sung, but nobody knows who wrote it. It breaks off in the middle of its sentence for the Great Entrance, and is finished afterwards.",
	practice:
		"The hymn is sung slowly because it covers a good deal of work. While the choir sings, the priest says his prayer, the deacon censes, and both go to the side table where the prepared gifts are waiting.",
})}</section>
<section id="great-entrance"><p class="rubric">Here the hymn breaks off, in the middle of its sentence.</p>
${gate("The King of glory shall come in", "The Great Entrance")}
${open(`“Lift up your heads, O ye gates; and be ye lift up, ye everlasting doors; and the King of glory shall come in.” ${cite("Psalm 24:7")}`)}
<p>A candle comes through the north door, then the bread, then the cup. “Who is this King of glory?” the psalm asks. ${cite("Psalm 24:10")} He comes as he came into Jerusalem, on his way to be offered.</p>
${v("Priest", "aloud", "All you Orthodox Christians, may the Lord God remember in his kingdom always, now, and ever, and unto ages of ages.")}
<p>It is the thief’s prayer again, now said over everyone in the church.</p>
<p class="rubric">The gifts reach the altar, and the hymn is finished.</p>
${v("Choir", "sung", "That we may raise on high the King of all, like conqueror on shield and spears, by the Angelic Hosts invisibly up-borne.")}
${notes(
	{
		scripture: `The commemoration echoes the thief’s prayer, “Lord, remember me when thou comest into thy kingdom.” ${cite("Luke 23:42")} The hymn’s unseen escort recalls another psalm: “The chariots of God are twenty thousand, even thousands of angels.” ${cite("Psalm 68:17")} The Greek says that the King is escorted by spear-bearers, and that we <em>receive</em> him. The Slavonic says that we <em>raise</em> him up. The shield is the translator’s own picture, from the custom of lifting a new emperor on one.`,
		history:
			"Before the Cherubic Hymn was written, Psalm 24 itself was probably sung here. The procession began as an errand. In early Constantinople the deacons went out to a separate building for the bread and wine that people had brought, and carried them to the altar. The meaning grew with time: around the year 400 Theodore of Mopsuestia already saw Christ’s burial in it. The spoken commemorations were added in the Middle Ages.",
		practice:
			"The procession leaves by the north door of the icon screen, on the left as you face it, and enters again through the holy doors in the centre. The bread and wine have not yet been consecrated. They are honoured because they have been set apart for God.",
	},
	true,
)}</section>
<section id="spirit">${gate("Of thine own have we given thee", "The calling down of the Spirit")}
${open(`When David had gathered gold and silver for the temple he would never see, he prayed, “All things come of thee, and of thine own have we given thee.” ${cite("1 Chronicles 29:14")}`)}
<p>The priest makes the king’s prayer his own. The deacon crosses his arms and lifts up the bread and the cup.</p>
${v("Priest", "aloud", "Thine own, of thine own, we offer unto thee, in behalf of all, and for all.")}
<p>In the beginning “the Spirit of God moved upon the face of the waters.” ${cite("Genesis 1:2")} To Mary the angel said, “The Holy Ghost shall come upon thee.” ${cite("Luke 1:35")} Now the same Spirit is asked to come upon us, and upon bread and wine.</p>
<div class="together">
<p class="v sung"><b>Choir</b> We praise thee, we bless thee, we give thanks unto thee, O Lord,</p>
<p class="v secret"><b>Priest, in secret, at the same time</b> And we beseech and implore thee, and offer our supplications unto thee, that thou wilt send thy Holy Spirit upon us, and upon these Gifts here spread forth.</p>
<p class="v sung"><b class="vh">Choir</b> and we pray unto thee, O our God.</p>
</div>
${notes({
	scripture: `The words of offering are close to King David’s. ${cite("1 Chronicles 29:14")} They are spoken just after the priest has recalled the Last Supper, the cross, the tomb and the resurrection.`,
	history:
		"This prayer is the epiclesis, the calling down of the Holy Spirit. In the fourth century Cyril of Jerusalem already explained it to the newly baptized: after the hymn of the seraphim, God is asked “to send forth His Holy Spirit upon the gifts,” for whatever the Spirit touches “is surely sanctified and changed.”",
	practice:
		"The Church teaches that the bread and wine truly become the body and blood of Christ, but has never settled on a formula to explain how. In some parishes the prayer is now said aloud.",
})}</section>`,
	),
	part(
		3,
		() => `
<section id="communion">${gate("The coal from the altar", "Communion")}
${open(`Then one of the seraphim flew to Isaiah, “having a live coal in his hand, which he had taken with the tongs from off the altar.” He laid it on the prophet’s mouth, and said, “Lo, this hath touched thy lips; and thine iniquity is taken away.” ${cite("Isaiah 6:6–7")}`)}
<p>Within the altar the clergy receive first, and the seraph’s own words are said over them. The vision that opened with the Cherubic Hymn is completed here.</p>
${v("Within the altar", "secret", "Lo, this hath touched thy lips, and shall take away thine iniquities, and shall purge away thy sins.")}
<p>Then the holy doors are opened, and the cup is brought out to the people.</p>
${v("Deacon", "aloud", "In the fear of God and with faith draw near.")}
<p>They come one by one, their arms crossed on their breasts, and each is called by name. “Fear not,” God says through Isaiah, “I have called thee by thy name; thou art mine.” ${cite("Isaiah 43:1")}</p>
${v("Choir", "sung", "Receive ye the Body of Christ; taste ye of the Fountain of Life.")}
${notes({
	scripture: `“O taste and see that the Lord is good” ${cite("Psalm 34:8")} was sung at communion in fourth-century Jerusalem. The choir’s “taste ye of the Fountain of Life” echoes it.`,
	history:
		"Cyril of Jerusalem describes people coming forward to that psalm, and receiving the bread in their hands. The spoon is first mentioned in 861, and lets the body and blood be given together.",
	practice:
		"Communion is given from a single cup, bread and wine together. It is received by Orthodox Christians who have prepared for it. Visitors are welcome to stay, watch and pray.",
})}</section>
<section id="dismissal">${gate("Depart in peace", "The dismissal")}
${open(`“Lord, now lettest thou thy servant depart in peace, according to thy word: for mine eyes have seen thy salvation.” ${cite("Luke 2:29–30")}`)}
<p>Old Simeon said this with the child in his arms. We have received the same Lord, and we are sent out with the same peace.</p>
${v("Priest", "aloud", "Let us depart in peace.")}
${v("Choir", "sung", "In the Name of the Lord.")}
${notes({
	scripture: `At Emmaus two disciples knew the risen Christ “in breaking of bread,” ${cite("Luke 24:35")} and at once got up and went back to tell the others. The dismissal sends us out in the same way.`,
	history:
		"The prayer that follows is said by the priest among the people. It is already found in the oldest surviving Byzantine service book, the Barberini manuscript.",
	practice:
		"After the final blessing the people come forward to kiss the cross and receive blessed bread. This bread is not communion.",
})}</section>`,
	),
].join("\n");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>The Divine Liturgy</title>
<meta name="claude:search" content="Design for a long scrolling page that walks through the Orthodox Divine Liturgy of St. John Chrysostom, moment by moment. Set like an illuminated service book, with Scripture, hymns in the main column, secret prayers in the margin, and ornament that gains colour and gold.">
<meta name="description" content="A walk through the Divine Liturgy of St. John Chrysostom, moment by moment: what is sung, what is prayed in secret, and the Scripture behind it.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,600;1,400&display=swap">
<style>
:root {
	color-scheme: light;
	--vellum: #fbf6ea; --ink: #2a1d15; --ink-soft: #5d4a3c; --red: #a4261c; --rule: #dccbb0;
	--space-1: .25rem; --space-2: .5rem; --space-3: .75rem; --space-4: 1rem; --space-5: 1.5rem; --space-6: 2rem; --space-7: 3rem; --space-8: 4rem;
	--font: "EB Garamond", Garamond, "Palatino Linotype", Palatino, serif;
	--text-small: 1.0625rem; --text-body: clamp(1.25rem, 1.18rem + .3vw, 1.4375rem);
	--text-sung: clamp(1.75rem, 1.45rem + 1.4vw, 2.5rem);
	--text-title: clamp(2rem, 1.5rem + 2.2vw, 3.25rem);
	--main: 37rem; --margin: 17rem; --between: 3.5rem;
	--band: clamp(1.75rem, 1.2rem + 2.4vw, 3.25rem);
}
* { box-sizing: border-box; min-width: 0; }
html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--vellum); color: var(--ink); font: 400 var(--text-body)/1.55 var(--font); font-variant-numeric: oldstyle-nums; overflow-x: clip; }
.leaf { width: min(100% - 2.5rem, var(--main)); margin-inline: auto; }
h1, h2, h3, p { margin: 0; }
h1, h2, h3 { font-weight: 400; line-height: 1.08; text-wrap: balance; }
p { text-wrap: pretty; hanging-punctuation: first; }
:focus-visible { outline: 2px solid var(--red); outline-offset: 4px; }
.vh { position: absolute; clip-path: inset(50%); width: 1px; height: 1px; overflow: hidden; white-space: nowrap; }
.nb { white-space: nowrap; }
a { color: inherit; }

/* Opening leaf */
.opening { min-height: 100svh; display: grid; align-content: center; justify-items: center; padding: var(--space-6) 0 6rem; }
.crest { display: block; width: clamp(8rem, 24vw, 12rem); margin-bottom: -1px; }
.title { width: 100%; border: var(--band) solid; border-image: ${uri(frame(3))} 64 round; padding: clamp(2rem, 6vw, 4rem) var(--space-4); text-align: center; }
h1 { font-size: clamp(2.75rem, 1.4rem + 6vw, 5.25rem); line-height: 1; color: var(--red); }
.title p { margin-top: var(--space-4); }
.opening > p { margin-top: var(--space-7); text-align: center; max-width: 27em; }

/* How to read the page */
.key { padding-bottom: var(--space-8); }

section { padding-top: var(--space-8); }
section > * + *, .key > * + * { margin-top: var(--space-5); }
.gate { border: var(--band) solid; border-bottom: 0; padding: var(--space-6) var(--space-4) var(--space-5); text-align: center; margin-bottom: var(--space-7); }
.gate h2 { font-size: var(--text-title); }
.gate p { color: var(--red); font-size: var(--text-small); margin-top: var(--space-3); }
${[0, 1, 2, 3].map((n) => `.s${n} .gate { border-image: ${uri(frame(n))} 64 round; }`).join("\n")}
h3 { font-size: clamp(1.625rem, 1.4rem + 1vw, 2.125rem); color: var(--red); }
.divider { display: block; width: 15rem; max-width: 70%; margin: var(--space-8) auto 0; }
.divider + section { padding-top: var(--space-6); }
section > h3 { text-align: center; }

.lead::after { content: ""; display: block; clear: both; }
.initial { float: left; width: 4.65em; margin: .22em .55em .1em 0; font-family: var(--font); overflow: visible; }
cite { font-style: normal; font-size: var(--text-small); color: var(--ink-soft); white-space: nowrap; }

/* Voices. Red says who; size and slant say how. */
.v b { display: block; font: 400 var(--text-small)/1.4 var(--font); color: var(--red); margin-bottom: var(--space-1); }
.sung { font-size: var(--text-sung); line-height: 1.22; text-wrap: balance; }
.aloud { font-size: calc(var(--text-body) * 1.12); line-height: 1.45; }
.secret { font-style: italic; font-size: 1.1875rem; line-height: 1.45; color: var(--ink-soft); padding-left: var(--space-5); margin-left: var(--space-6); border-left: 1px solid var(--red); }
.secret b { font-style: normal; }
.rubric { color: var(--red); text-align: center; font-size: var(--text-small); }
.together > * + * { margin-top: var(--space-5); }

summary { display: inline-flex; align-items: center; min-height: 2.75rem; cursor: pointer; color: var(--red); font-size: var(--text-small); text-decoration: underline; text-underline-offset: .25em; text-decoration-thickness: 1px; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary:hover { text-decoration-thickness: 2px; }
details > div { padding: var(--space-2) 0 0 var(--space-5); border-left: 1px solid var(--rule); font-size: 1.1875rem; line-height: 1.5; }
details p b { display: block; font-weight: 400; font-size: var(--text-small); color: var(--red); }
details p + p { margin-top: var(--space-3); }

.end { padding: var(--space-8) 0 8rem; font-size: var(--text-small); color: var(--ink-soft); }
.end .divider { margin: 0 auto var(--space-6); }
.end p + p { margin-top: var(--space-3); }

/* Where you are */
.bar { position: fixed; z-index: 2; inset: auto 0 0; display: flex; justify-content: center; align-items: center; gap: var(--space-4); padding: 0 var(--space-5); background: var(--vellum); border-top: 1px solid var(--rule); font-size: var(--text-small); line-height: 1.3; }
.bar span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
button { min-height: 2.75rem; padding: 0 var(--space-2); font: inherit; font-size: var(--text-small); color: var(--red); background: none; border: 0; cursor: pointer; text-decoration: underline; text-underline-offset: .25em; text-decoration-thickness: 1px; }
button:hover { text-decoration-thickness: 2px; }
#contents { color: var(--ink); background: var(--vellum); border: 1px solid var(--ink); outline: 1px solid var(--red); outline-offset: -6px; padding: var(--space-6); margin: auto; width: min(32rem, calc(100% - 2rem)); max-height: 84vh; overflow: auto; }
#contents::backdrop { background: rgb(42 29 21 / .45); }
#contents header { display: flex; justify-content: space-between; align-items: center; }
#contents h2 { font-size: 1.75rem; }
#contents h3 { font-size: var(--text-small); margin-top: var(--space-4); }
#contents ul { list-style: none; margin: 0; padding: 0; }
#contents a { display: flex; align-items: center; justify-content: space-between; min-height: 2.5rem; line-height: 1.2; text-decoration: none; }
#contents a:hover { text-decoration: underline; text-underline-offset: .25em; }
#contents a[aria-current]::after { content: "You are here"; color: var(--red); font-size: var(--text-small); }

/* Room for a margin: secret prayers move into it, beside what is sung. */
@media (min-width: 48rem) {
	:root { --margin: 13rem; --between: 2rem; }
	main { width: min(100% - 4rem, calc(var(--main) + var(--between) + var(--margin))); margin-inline: auto; }
	.leaf { width: auto; margin-right: calc(var(--margin) + var(--between)); }
	.opening { margin-right: 0; }
	.secret { float: right; clear: right; width: var(--margin); margin: 0 calc(-1 * (var(--margin) + var(--between))) var(--space-5) 0; padding: 0; border: 0; font-size: 1.125rem; }
	section > .v.secret { margin-top: 0; }
	section > .v.secret + * { margin-top: var(--space-5); }
	.together { display: grid; grid-template-columns: minmax(0, 1fr) var(--margin); column-gap: var(--between); margin-right: calc(-1 * (var(--margin) + var(--between))); align-items: start; }
	.together > * { margin: 0 0 var(--space-5) !important; }
	.together .sung { grid-column: 1; }
	.together .secret { grid-column: 2; float: none; width: auto; }
	.together .sung:last-child { grid-column: 1; }
}
@media (min-width: 66rem) { :root { --margin: 17rem; --between: 3.5rem; } .secret { font-size: 1.1875rem; } }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
</style>
</head>
<body>
<main>
<div class="opening leaf" id="top">
	${crest(3)}
	<div class="title"><h1>The Divine Liturgy</h1><p>of Saint John Chrysostom</p></div>
	<p>“I was glad when they said unto me, Let us go into the house of the Lord.” ${cite("Psalm 122:1")}</p>
</div>
<div class="key leaf">
	<p>This is the Liturgy as a parish in Finland might serve it on an ordinary Sunday. It is set out like an old service book, so that you can see who is praying, and how.</p>
	${v("Red tells you who", "aloud", "Words like these are said or chanted aloud.")}
	${v("Priest, in secret", "secret", "Words in the margin are prayed quietly at the altar, often while the choir is singing.")}
	${v("Choir", "sung", "Large words are sung.")}
</div>
${body.replaceAll('class="part ', 'class="leaf part ')}
<footer class="end leaf">${((stage = 3), divider(3))}
	<p>Quotations from the Liturgy are from Isabel Hapgood’s <cite style="font-style:italic;white-space:normal">Service Book of the Holy Orthodox-Catholic Apostolic Church</cite>, 1906. Scripture is from the King James Version. Facts draw on <a href="https://orthodoxwiki.org/Divine_Liturgy">OrthodoxWiki</a> and <a href="https://orthodoxfieldguide.com/">A Field Guide to the Orthodox Church</a>, and the Church Fathers and Catholic Encyclopedia on <a href="https://www.newadvent.org/">New Advent</a>.</p>
	<p>Customs differ from parish to parish. If yours does it another way, trust your parish.</p>
</footer>
</main>
<nav class="bar" aria-label="Place in the service"><span id="here">The Divine Liturgy</span><button type="button" popovertarget="contents">Contents</button></nav>
<div id="contents" popover role="dialog" aria-labelledby="ct"><header><h2 id="ct">Contents</h2><button type="button" popovertarget="contents" popovertargetaction="hide">Close</button></header>
${toc.map(([t, l]) => `<h3>${t}</h3><ul>${l.map(([i, n]) => `<li><a href="#${i}">${n}</a></li>`).join("")}</ul>`).join("")}</div>
<script>
{
	const stops = [...document.querySelectorAll("#contents a")].map((a) => ({ a, el: document.querySelector(a.hash) }));
	const here = document.querySelector("#here");
	let queued = false;
	const update = () => {
		queued = false;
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
await Bun.write(`${out}liturgy.html`, html);
await Bun.write(
	`${out}favicon.svg`,
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#fbf6ea"/><path d="M16 4V28M9 12H23M12 8H20M12 23L20 19" stroke="#a4261c" stroke-width="2.6" fill="none"/></svg>\n`,
);
