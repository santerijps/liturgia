import type { ComponentChildren } from "preact";

/** How much colour the ornament has: ink, red, blue and green, gold. */
export type Stage = 0 | 1 | 2 | 3;

/** The three notes behind "Read more". */
export interface Notes {
	scripture: ComponentChildren;
	history: ComponentChildren;
	practice: ComponentChildren;
}

export interface Moment {
	id: string;
	/** What the moment is called, in the contents and under an ornamented title. */
	name: string;
	/** Set only for key moments, which get an ornamented title. */
	title?: string;
	/** A red line before the title. */
	before?: string;
	body: ComponentChildren;
	notes: Notes;
}

export interface Part {
	name: string;
	stage: Stage;
	moments: Moment[];
}
