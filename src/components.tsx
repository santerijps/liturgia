import { createContext } from "preact";
import type { ComponentChildren } from "preact";
import { useContext } from "preact/hooks";
import type { Notes, Stage } from "./moment";
import { Initial } from "./ornament";

export const StageContext = createContext<Stage>(0);

interface TextProps {
	children: ComponentChildren;
}

interface VoiceProps extends TextProps {
	by: string;
	/** The speaker is the same as in the line before, so the name is only for screen readers. */
	again?: boolean;
}

function Speaker({ by, again }: Pick<VoiceProps, "by" | "again">) {
	return <b class={again ? "hidden" : undefined}>{by} </b>;
}

export function Sung({ by = "Choir", again, children }: Partial<VoiceProps>) {
	return (
		<p class="voice sung">
			<Speaker by={by} again={again} />
			{children}
		</p>
	);
}

export function Aloud({ by, again, children }: VoiceProps) {
	return (
		<p class="voice aloud">
			<Speaker by={by} again={again} />
			{children}
		</p>
	);
}

export function Secret({
	by = "Priest, in secret",
	again,
	children,
}: Partial<VoiceProps>) {
	return (
		<p class="voice secret">
			<Speaker by={by} again={again} />
			{children}
		</p>
	);
}

/** Sung and secret lines that happen at the same time. */
export function Together({ children }: TextProps) {
	return <div class="together">{children}</div>;
}

export function Rubric({ children }: TextProps) {
	return <p class="rubric">{children}</p>;
}

/** A Bible or book reference. */
export function Ref({ children }: TextProps) {
	return <cite>{children}</cite>;
}

interface LeadProps extends TextProps {
	/** The first word, whose first letter becomes the initial. */
	first: string;
}

/** Opening paragraph with a drawn initial. Screen readers get the whole first word. */
export function Lead({ first, children }: LeadProps) {
	return (
		<p class="lead">
			<Initial
				letter={first.charAt(0)}
				stage={useContext(StageContext)}
			/>
			<span aria-hidden="true">{first.slice(1)}</span>
			<span class="hidden">{first}</span> {children}
		</p>
	);
}

interface ReadMoreProps {
	name: string;
	notes: Notes;
}

export function ReadMore({ name, notes }: ReadMoreProps) {
	return (
		<details>
			<summary>
				Read more<span class="hidden"> about {name}</span>
			</summary>
			<div>
				<h3>In Scripture</h3>
				<p>{notes.scripture}</p>
				<h3>Its history</h3>
				<p>{notes.history}</p>
				<h3>What happens</h3>
				<p>{notes.practice}</p>
			</div>
		</details>
	);
}
