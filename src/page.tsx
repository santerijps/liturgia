import { communion } from "./content/communion";
import { faithful } from "./content/faithful";
import { preparation } from "./content/preparation";
import { word } from "./content/word";
import { Aloud, ReadMore, Secret, StageContext, Sung } from "./components";
import type { Moment, Part, Stage } from "./moment";
import { Crest, Divider, GoldLeaf } from "./ornament";

export const parts: Part[] = [preparation, word, faithful, communion];

interface MomentProps {
	moment: Moment;
	stage: Stage;
}

function MomentSection({ moment, stage }: MomentProps) {
	const { id, name, title, before, body, notes } = moment;
	return (
		<section id={id} class={title ? undefined : "quiet"}>
			{before && <p class="rubric">{before}</p>}
			{title ? (
				<header class="gate">
					<h2>{title}</h2>
					<p>{name}</p>
				</header>
			) : (
				<>
					<Divider stage={stage} />
					<h2>{name}</h2>
				</>
			)}
			{body}
			<ReadMore name={name} notes={notes} />
		</section>
	);
}

function Contents() {
	return (
		<div
			id="contents"
			popover="auto"
			role="dialog"
			aria-labelledby="contents-title"
		>
			<header>
				<h2 id="contents-title">Contents</h2>
				<button
					type="button"
					popovertarget="contents"
					popovertargetaction="hide"
				>
					Close
				</button>
			</header>
			{parts.map((part) => (
				<>
					<h3>{part.name}</h3>
					<ul>
						{part.moments.map(({ id, name }) => (
							<li>
								<a href={`#${id}`}>{name}</a>
							</li>
						))}
					</ul>
				</>
			))}
		</div>
	);
}

export function Page() {
	return (
		<>
			<GoldLeaf />
			<main>
				<header class="opening leaf">
					<Crest stage={3} />
					<div class="opening-title">
						<h1>The Divine Liturgy</h1>
						<p>of our Father among the Saints, John Chrysostom</p>
					</div>
					<p>
						This is the service of an Orthodox Sunday, told in
						order. Read slowly. At every step you can open “Read
						more” for its Scripture and its history.
					</p>
				</header>
				<div class="key leaf">
					<Aloud by="Red tells you who">
						Words like these are said or chanted aloud.
					</Aloud>
					<Secret>
						Words in small italics are prayed quietly at the altar,
						often while the choir is singing.
					</Secret>
					<Sung>Large words are sung.</Sung>
				</div>
				{parts.map(({ stage, moments }) => (
					<StageContext.Provider value={stage}>
						<div class={`leaf stage-${stage}`}>
							{moments.map((moment) => (
								<MomentSection moment={moment} stage={stage} />
							))}
						</div>
					</StageContext.Provider>
				))}
			</main>
			<footer class="leaf">
				<Divider stage={3} />
				<p>
					Quotations from the Liturgy are from Isabel Hapgood’s{" "}
					<cite>
						Service Book of the Holy Orthodox-Catholic Apostolic
						Church
					</cite>
					, 1906. Scripture is from the King James Version, and psalms
					are numbered as in that Bible. Facts draw on{" "}
					<a href="https://orthodoxwiki.org/Divine_Liturgy">
						OrthodoxWiki
					</a>{" "}
					and{" "}
					<a href="https://orthodoxfieldguide.com/">
						A Field Guide to the Orthodox Church
					</a>
					, and on the Church Fathers and Catholic Encyclopedia at{" "}
					<a href="https://www.newadvent.org/">New Advent</a>.
				</p>
				<p>
					Customs differ from parish to parish. If yours does it
					another way, trust your parish.
				</p>
			</footer>
			<nav class="place" aria-label="Place in the service">
				<span id="here">The Divine Liturgy</span>
				<button type="button" popovertarget="contents">
					Contents
				</button>
			</nav>
			<Contents />
		</>
	);
}
