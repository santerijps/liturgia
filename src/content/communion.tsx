import { Aloud, Lead, Ref, Secret, Sung, Together } from "../components";
import type { Part } from "../moment";

export const communion: Part = {
	name: "Communion, and the way out",
	stage: 3,
	moments: [
		{
			id: "holy-things",
			name: "The Lamb is broken",
			title: "Holy things unto the Holy",
			body: (
				<>
					<Lead first="Ye">
						shall be holy; for I am holy.”{" "}
						<Ref>Leviticus 11:44</Ref>
					</Lead>
					<p>
						The priest lifts up the Lamb and says to whom it
						belongs. It is an invitation that no one could accept,
						if it were not for the answer.
					</p>
					<Aloud by="Priest">Holy things unto the Holy.</Aloud>
					<Sung>
						One only is holy, one only is the Lord, Jesus Christ, in
						the glory of God the Father. Amen.
					</Sung>
					<p>
						Then the bread is broken into four. “We being many are
						one bread, and one body,” Saint Paul wrote, “for we are
						all partakers of that one bread.”{" "}
						<Ref>1 Corinthians 10:17</Ref>
					</p>
					<Together>
						<Sung>
							Praise ye the Lord from heaven: praise him in the
							height. Alleluia.
						</Sung>
						<Secret by="Priest, in secret, as he breaks it">
							Broken and divided is the Lamb of God, which is
							broken, yet not disunited; which is ever eaten, yet
							never consumed, but sanctifieth those who partake
							thereof.
						</Secret>
					</Together>
				</>
			),
			notes: {
				scripture: (
					<>
						The choir answers in the words of Saint Paul: every
						tongue shall confess “that Jesus Christ is Lord, to the
						glory of God the Father.” <Ref>Philippians 2:11</Ref>{" "}
						The hymn that follows is the communion verse, on Sundays
						from Psalm 148. <Ref>Psalm 148:1</Ref> The first
						Christians were known for “breaking of bread.”{" "}
						<Ref>Acts 2:42</Ref>
					</>
				),
				history: (
					<>
						Cyril of Jerusalem explained the call and its answer in
						the fourth century: Christ “is truly holy, by nature
						holy; we too are holy, but not by nature, only by
						participation.”
					</>
				),
				practice: (
					<>
						The doors and the curtain are commonly closed while the
						clergy receive communion. One piece of the bread is
						placed in the cup. Then a little hot water is poured in,
						with the words “The warmth of faith, full of the Holy
						Spirit.” That custom belongs to the Byzantine Church,
						and reached the service books around the twelfth
						century.
					</>
				),
			},
		},
		{
			id: "communion",
			name: "Communion",
			title: "The coal from the altar",
			body: (
				<>
					<Lead first="Then">
						one of the seraphim flew to Isaiah, “having a live coal
						in his hand, which he had taken with the tongs from off
						the altar.” He laid it on the prophet’s mouth, and said,
						“Lo, this hath touched thy lips; and thine iniquity is
						taken away.” <Ref>Isaiah 6:6–7</Ref>
					</Lead>
					<p>
						Within the altar the clergy receive first, and the
						seraph’s own words are said over them. The vision that
						opened with the Cherubic Hymn is completed here.
					</p>
					<Secret by="Within the altar">
						Lo, this hath touched thy lips, and shall take away
						thine iniquities, and shall purge away thy sins.
					</Secret>
					<p>
						Then the holy doors are opened, and the cup is brought
						out to the people.
					</p>
					<Aloud by="Deacon">
						In the fear of God and with faith draw near.
					</Aloud>
					<p>
						They come one by one, their arms crossed on their
						breasts, and each is called by name. “Fear not,” God
						says through Isaiah, “I have called thee by thy name;
						thou art mine.” <Ref>Isaiah 43:1</Ref>
					</p>
					<Sung>
						Receive ye the Body of Christ; taste ye of the Fountain
						of Life.
					</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						“O taste and see that the Lord is good”{" "}
						<Ref>Psalm 34:8</Ref> was sung at communion in
						fourth-century Jerusalem. The choir’s “taste ye of the
						Fountain of Life” echoes it.
					</>
				),
				history: (
					<>
						Cyril of Jerusalem describes people coming forward to
						that psalm, and receiving the bread in their hands. The
						spoon is first mentioned in 861, and lets the body and
						blood be given together.
					</>
				),
				practice: (
					<>
						Communion is given from a single cup, bread and wine
						together. It is received by Orthodox Christians who have
						prepared for it. Visitors are welcome to stay, watch and
						pray.
					</>
				),
			},
		},
		{
			id: "true-light",
			name: "“We have beheld the true Light”",
			body: (
				<>
					<p>
						“The people that walked in darkness have seen a great
						light.” <Ref>Isaiah 9:2</Ref> What the prophet promised,
						the people now say of themselves. Everything they were
						sent to look for has been found.
					</p>
					<Aloud by="Priest">
						O God, save thy people, and bless thine inheritance.
					</Aloud>
					<Sung>
						We have beheld the true Light; we have received the
						heavenly Spirit; we have found the true faith. Let us
						bow down in worship to the Trinity Undivided, for it
						hath saved us.
					</Sung>
					<p>
						The cup is shown to the people for the last time, and
						carried away from their sight.
					</p>
					<Aloud by="Priest">
						Always, now, and ever, and unto ages of ages.
					</Aloud>
					<Sung>
						Let our mouths be filled with thy praise, O Lord, that
						we may extol thy glory, for that thou hast deigned to
						make us partakers of thy holy, divine, immortal and
						life-giving Mysteries. Establish us in thy
						Sanctification, that all the day long we may meditate
						upon thy righteousness. Alleluia, alleluia, alleluia.
					</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						Saint John calls Christ “the true Light, which lighteth
						every man.” <Ref>John 1:9</Ref> The priest’s blessing is
						a verse of a psalm, <Ref>Psalm 28:9</Ref> and so is the
						beginning of the second hymn: “Let my mouth be filled
						with thy praise.” <Ref>Psalm 71:8</Ref>
					</>
				),
				history: (
					<>
						“We have beheld the true Light” comes from the evening
						service of Pentecost, the feast of the Holy Spirit. “Let
						our mouths be filled” was added at Constantinople in
						624, under Patriarch Sergius.
					</>
				),
				practice: (
					<>
						In the Easter season “Christ is risen” is sung in place
						of the first hymn. While the second is sung, the cup is
						taken back to the side table where the service began. A
						short litany of thanksgiving follows.
					</>
				),
			},
		},
		{
			id: "dismissal",
			name: "The dismissal",
			title: "Depart in peace",
			body: (
				<>
					<Lead first="Lord,">
						now lettest thou thy servant depart in peace, according
						to thy word: for mine eyes have seen thy salvation.”{" "}
						<Ref>Luke 2:29–30</Ref>
					</Lead>
					<p>
						Old Simeon said this with the child in his arms. We have
						received the same Lord, and we are sent out with the
						same peace.
					</p>
					<Aloud by="Priest">Let us depart in peace.</Aloud>
					<Sung>In the Name of the Lord.</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						At Emmaus two disciples knew the risen Christ “in
						breaking of bread,” <Ref>Luke 24:35</Ref> and at once
						got up and went back to tell the others. The dismissal
						sends us out in the same way.
					</>
				),
				history: (
					<>
						The prayer that follows is said by the priest among the
						people. It is already found in the oldest surviving
						Byzantine service book, the Barberini manuscript.
					</>
				),
				practice: (
					<>
						After the final blessing the people come forward to kiss
						the cross and receive blessed bread. This bread is not
						communion.
					</>
				),
			},
		},
		{
			id: "cross",
			name: "The cross and the blessed bread",
			body: (
				<>
					<p>
						When the crowd in the wilderness had eaten, Jesus said
						to his disciples, “Gather up the fragments that remain,
						that nothing be lost.” <Ref>John 6:12</Ref> The loaf
						from which the Lamb was cut has been waiting since
						before the first word of the service. It is now given
						away.
					</p>
					<p>
						The people come forward, kiss the cross, and take a
						piece of the bread. Some carry a piece home to someone
						who could not come. So the Liturgy ends as it began,
						with bread, and with someone being remembered.
					</p>
				</>
			),
			notes: {
				scripture: (
					<>
						“God forbid that I should glory, save in the cross of
						our Lord Jesus Christ.” <Ref>Galatians 6:14</Ref> After
						the feeding of the crowd, twelve baskets of bread were
						left over. <Ref>Matthew 14:20</Ref>
					</>
				),
				history: (
					<>
						The bread is called antidoron, “instead of the gift”,
						because it was given to those who had not received
						communion. This custom joined the service around the
						eleventh century. It is also a memory of the meals that
						the first Christians shared after the Eucharist.
					</>
				),
				practice: (
					<>
						Antidoron is blessed, but it is not communion. In many
						parishes visitors are welcome to take some. It is eaten
						with care, so that no crumbs are lost.
					</>
				),
			},
		},
	],
};
