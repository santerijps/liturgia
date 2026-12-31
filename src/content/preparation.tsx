import { Lead, Ref, Secret } from "../components";
import type { Part } from "../moment";

export const preparation: Part = {
	name: "Before the beginning",
	stage: 0,
	moments: [
		{
			id: "preparation",
			name: "The preparation of the gifts",
			title: "The Lamb is prepared",
			body: (
				<>
					<Lead first="He">
						is brought as a lamb to the slaughter,” wrote Isaiah,
						“and as a sheep before her shearers is dumb, so he
						openeth not his mouth.” <Ref>Isaiah 53:7</Ref>
					</Lead>
					<p>
						Centuries later the prophet’s words are still being
						said, quietly, over a loaf of bread. Behind the icon
						screen the priest cuts a square from its centre. The
						Church calls that square the Lamb.
					</p>
					<p>
						Around it he lays small pieces: for the Mother of God,
						for the saints, for the living and the departed, each by
						name. Before a word is sung, the whole Church is
						gathered on one plate.
					</p>
					<Secret by="Priest, in secret, as he cuts">
						He was led as a sheep to the slaughter. And as a
						spotless lamb before his shearers is dumb, so opened he
						not his mouth.
					</Secret>
				</>
			),
			notes: {
				scripture: (
					<>
						The priest’s words are Isaiah’s prophecy of the
						suffering servant. <Ref>Isaiah 53:7</Ref> John the
						Baptist gave the prophecy its name when he saw Jesus:
						“Behold the Lamb of God, which taketh away the sin of
						the world.” <Ref>John 1:29</Ref>
					</>
				),
				history: (
					<>
						At first this was no more than a practical task. In
						early Constantinople people handed their bread and wine
						to the deacons as they arrived. The prayers and the
						order of the pieces grew up around it over the
						centuries.
					</>
				),
				practice: (
					<>
						This is the proskomedia, or offering. In the Slavic
						custom five loaves are used, recalling the five that fed
						the crowd in the wilderness. Wine and a little water are
						poured into the cup, and both paten and cup are veiled
						until the Great Entrance. The bread left over is blessed
						and shared after the service as antidoron.
					</>
				),
			},
		},
	],
};
