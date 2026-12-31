import { Aloud, Lead, Ref, Secret, Sung, Together } from "../components";
import type { Part } from "../moment";

export const faithful: Part = {
	name: "The Liturgy of the Faithful",
	stage: 2,
	moments: [
		{
			id: "cherubic",
			name: "The Cherubic Hymn",
			title: "The song of the seraphim",
			body: (
				<>
					<Lead first="Isaiah">
						saw the Lord “sitting upon a throne, high and lifted
						up,” and the seraphim crying one to another, “Holy,
						holy, holy, is the Lord of hosts: the whole earth is
						full of his glory.” <Ref>Isaiah 6:1–3</Ref>
					</Lead>
					<p>
						What the prophet saw in a vision, we now enter in song.
						We take the place of the angels, and their hymn is given
						to us to sing. And as Isaiah answered, “Woe is me! for I
						am undone,” <Ref>Isaiah 6:5</Ref> so the priest, at the
						same moment, confesses that no one is worthy to stand
						there.
					</p>
					<Together>
						<Sung>
							Let us, the Cherubim mystically representing,
						</Sung>
						<Secret by="Priest, in secret, at the same time">
							No one who is in bondage unto carnal desires and
							sensual pleasures is worthy to approach, or to come
							near, or to serve thee, O King of Glory.
						</Secret>
						<Sung again>
							and unto the{" "}
							<span class="unbroken">Life-giving</span> Trinity
							the <span class="unbroken">thrice-holy</span> chant
							intoning,
						</Sung>
						<Secret again>
							Look down upon me, a sinner, and thine unprofitable
							servant, and cleanse my soul and my heart from an
							evil conscience.
						</Secret>
						<Sung again>all cares terrestrial now lay aside.</Sung>
						<Secret again>
							For it is thou who offerest and art offered, who
							receivest and art thyself received, O Christ our
							God.
						</Secret>
					</Together>
					<p>
						Saint John Chrysostom, whose name this Liturgy bears,
						asked what a person sees who stands here: “Can you then
						think that you are still among men, and standing upon
						the earth?” <Ref>On the Priesthood III.4</Ref>
					</p>
				</>
			),
			notes: {
				scripture: (
					<>
						The hymn joins two visions of the throne of God:
						Isaiah’s seraphim, <Ref>Isaiah 6:1–3</Ref> and the
						cherubim on whom the Psalms say that the Lord is
						enthroned. <Ref>Psalm 99:1</Ref>
					</>
				),
				history: (
					<>
						It was brought into the Liturgy under the Emperor Justin
						II, in 573–574, to be sung while the gifts were carried
						in. The emperor ordered it to be sung, but nobody knows
						who wrote it. It breaks off in the middle of its
						sentence for the Great Entrance, and is finished
						afterwards.
					</>
				),
				practice: (
					<>
						The hymn is sung slowly because it covers a good deal of
						work. While the choir sings, the priest says his prayer,
						the deacon censes, and both go to the side table where
						the prepared gifts are waiting.
					</>
				),
			},
		},
		{
			id: "great-entrance",
			name: "The Great Entrance",
			title: "The King of glory shall come in",
			before: "Here the hymn breaks off, in the middle of its sentence.",
			body: (
				<>
					<Lead first="Lift">
						up your heads, O ye gates; and be ye lift up, ye
						everlasting doors; and the King of glory shall come in.”{" "}
						<Ref>Psalm 24:7</Ref>
					</Lead>
					<p>
						A candle comes through the north door, then the bread,
						then the cup. “Who is this King of glory?” the psalm
						asks. <Ref>Psalm 24:10</Ref> He comes as he came into
						Jerusalem, on his way to be offered.
					</p>
					<Aloud by="Priest">
						All you Orthodox Christians, may the Lord God remember
						in his kingdom always, now, and ever, and unto ages of
						ages.
					</Aloud>
					<p>
						It is the thief’s prayer again, now said over everyone
						in the church.
					</p>
					<p class="rubric">
						The gifts reach the altar, and the hymn is finished.
					</p>
					<Sung>
						That we may raise on high the King of all, like
						conqueror on shield and spears, by the Angelic Hosts
						invisibly up-borne.
					</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						The commemoration echoes the thief’s prayer, “Lord,
						remember me when thou comest into thy kingdom.”{" "}
						<Ref>Luke 23:42</Ref> The hymn’s unseen escort recalls
						another psalm: “The chariots of God are twenty thousand,
						even thousands of angels.” <Ref>Psalm 68:17</Ref> The
						Greek says that the King is escorted by spear-bearers,
						and that we <em>receive</em> him. The Slavonic says that
						we <em>raise</em> him up. The shield is the translator’s
						own picture, from the custom of lifting a new emperor on
						one.
					</>
				),
				history: (
					<>
						Before the Cherubic Hymn was written, Psalm 24 itself
						was probably sung here. The procession began as an
						errand. In early Constantinople the deacons went out to
						a separate building for the bread and wine that people
						had brought, and carried them to the altar. The meaning
						grew with time: around the year 400 Theodore of
						Mopsuestia already saw Christ’s burial in it. The spoken
						commemorations were added in the Middle Ages.
					</>
				),
				practice: (
					<>
						The procession leaves by the north door of the icon
						screen, on the left as you face it, and enters again
						through the holy doors in the centre. The bread and wine
						have not yet been consecrated. They are honoured because
						they have been set apart for God.
					</>
				),
			},
		},
		{
			id: "supplication",
			name: "The Litany of Supplication",
			body: (
				<>
					<p>
						“He shall give his angels charge over thee, to keep thee
						in all thy ways.” <Ref>Psalm 91:11</Ref> The gifts are
						on the altar. The deacon goes back to his place among
						the people, and asks for what a human life needs:
						forgiveness, peace, an angel for the road, and a good
						end.
					</p>
					<Aloud by="Deacon">
						An Angel of Peace, the faithful guide and guardian both
						of our souls and bodies, let us beseech of the Lord.
					</Aloud>
					<Sung>Grant it, O Lord.</Sung>
					<Aloud by="Deacon">
						A Christian ending to our life, painless, blameless,
						peaceful; and a good defence before the dread Judgment
						Seat of Christ, let us beseech of the Lord.
					</Aloud>
					<Sung>Grant it, O Lord.</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						The angel is the guardian whom the psalm promises.{" "}
						<Ref>Psalm 91:11</Ref> The “good defence” looks to the
						judgment seat of Christ, before which, Saint Paul says,
						we must all appear. <Ref>2 Corinthians 5:10</Ref>
					</>
				),
				history: (
					<>
						The prayer for an angel of peace is already mentioned in
						the sermons of Saint John Chrysostom, at the end of the
						fourth century.
					</>
				),
				practice: (
					<>
						Notice that the answer changes. After the first
						petitions the choir no longer sings “Lord, have mercy”,
						but “Grant it, O Lord.” Meanwhile the priest prays in
						secret that the offering may be accepted. The same
						petitions return before the Lord’s Prayer.
					</>
				),
			},
		},
		{
			id: "peace",
			name: "The kiss of peace",
			body: (
				<>
					<p>
						“If thou bring thy gift to the altar, and there
						rememberest that thy brother hath ought against thee,”
						Christ said, “first be reconciled to thy brother, and
						then come and offer thy gift.”{" "}
						<Ref>Matthew 5:23–24</Ref> The gifts have been brought.
						Before they are offered, there must be peace.
					</p>
					<Aloud by="Deacon">
						Let us love one another, that with one accord we may
						confess:
					</Aloud>
					<Sung>
						Father, Son, and Holy Spirit, the Trinity, one in
						Essence and undivided.
					</Sung>
					<p>
						At the altar the clergy greet one another with a kiss.
					</p>
					<Secret by="Priest, at the altar">
						Christ is in the midst of us.
					</Secret>
					<Secret by="The answer">He is and shall be.</Secret>
				</>
			),
			notes: {
				scripture: (
					<>
						“Salute one another with an holy kiss,” Saint Paul
						writes at the end of his letters.{" "}
						<Ref>Romans 16:16</Ref> Before the greeting the priest
						says a verse of a psalm three times: “I will love thee,
						O Lord, my strength.” <Ref>Psalm 18:1</Ref>
					</>
				),
				history: (
					<>
						Justin Martyr describes this kiss in the same place
						around the year 150. For centuries the whole
						congregation exchanged it. Cyril of Jerusalem told the
						newly baptized that it “blends souls one with another,
						and courts entire forgiveness for them.”
					</>
				),
				practice: (
					<>
						Today the greeting is usually exchanged among the
						clergy. In some parishes the people also turn and greet
						those beside them.
					</>
				),
			},
		},
		{
			id: "creed",
			name: "The Creed",
			title: "I believe",
			body: (
				<>
					<Lead first="With">
						the heart man believeth unto righteousness; and with the
						mouth confession is made unto salvation.”{" "}
						<Ref>Romans 10:10</Ref>
					</Lead>
					<Aloud by="Deacon">
						The Doors! The Doors! Wisdom! Let us attend.
					</Aloud>
					<p>
						The doors were once closed here against the world
						outside. Within them, the people say aloud what they
						were given at baptism. The service speaks of “us” almost
						everywhere. Here each person says “I”.
					</p>
					<Sung by="Everyone">
						I believe in one God the Father Almighty, Maker of
						heaven and earth, And of all things visible and
						invisible:
					</Sung>
					<Sung by="Everyone" again>
						And in one Lord Jesus Christ, the only-begotten Son of
						God, Begotten of his Father before all worlds; Light of
						Light, Very God of very God, Begotten, not made; Being
						of one Essence with the Father; By whom all things were
						made;
					</Sung>
					<Sung by="Everyone" again>
						Who, for us men, and for our salvation, came down from
						heaven, And was incarnate by the Holy Ghost of the
						Virgin Mary, And was made man. And was crucified also
						for us under Pontius Pilate, and suffered and was
						buried. And the third day he rose again, according to
						the Scriptures. And ascended into heaven, And sitteth on
						the right hand of the Father. And he shall come again
						with glory to judge both the quick and the dead; Whose
						kingdom shall have no end.
					</Sung>
					<Sung by="Everyone" again>
						And in the Holy Ghost, the Lord and Giver of Life, Who
						proceedeth from the Father, Who with the Father and the
						Son together is worshipped and glorified, Who spake by
						the Prophets. In one Holy Catholic and Apostolic Church.
						I acknowledge one Baptism for the remission of sins. I
						look for the Resurrection of the dead, And the Life of
						the world to come. Amen.
					</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						The shortest creed in the Gospels is Peter’s: “Thou art
						the Christ, the Son of the living God.”{" "}
						<Ref>Matthew 16:16</Ref> This one is ordered by the
						names given at baptism, “of the Father, and of the Son,
						and of the Holy Ghost.” <Ref>Matthew 28:19</Ref> Its
						words on the Spirit are Christ’s own.{" "}
						<Ref>John 15:26</Ref>
					</>
				),
				history: (
					<>
						The Council of Nicaea wrote the first version in 325,
						against the teaching that the Son was a creature. The
						Council of Constantinople expanded it in 381. It entered
						the Liturgy at Antioch in the late fifth century, and at
						Constantinople early in the sixth. Churches in the Latin
						West later added that the Spirit proceeds from the
						Father “and the Son”. The Orthodox Church has kept the
						original words.
					</>
				),
				practice: (
					<>
						In many parishes everyone sings or says the Creed
						together. While it is said, the priest gently waves the
						veil over the gifts. This is explained as the breath of
						the Spirit. It once had a plain use too, for a
						fourth-century church manual asks the deacons to keep
						flying insects away from the cup.
					</>
				),
			},
		},
		{
			id: "anaphora",
			name: "The beginning of the great prayer",
			title: "Lift up your hearts",
			body: (
				<>
					<Lead first="Let">
						us lift up our heart with our hands unto God in the
						heavens.” <Ref>Lamentations 3:41</Ref>
					</Lead>
					<p>
						Jeremiah’s people said this among the ruins of
						Jerusalem. The priest now says it to us, and the people
						answer him line by line. The Cherubic Hymn asked us to
						lay aside our cares. Now, with nothing left to carry, we
						look up.
					</p>
					<Aloud by="Deacon">
						Let us stand aright, let us stand with fear, that we may
						offer in peace the Holy Oblation.
					</Aloud>
					<Sung>A mercy of peace, a sacrifice of praise.</Sung>
					<Aloud by="Priest">Lift up your hearts.</Aloud>
					<Sung>We lift them up unto the Lord.</Sung>
					<Aloud by="Priest">Let us give thanks unto the Lord.</Aloud>
					<Together>
						<Sung>
							Meet and right is it that we should adore the
							Father, the Son, and the Holy Spirit, the Trinity,
							one in Essence and undivided.
						</Sung>
						<Secret by="Priest, in secret, at the same time">
							Thou from nothingness hast called us into being; and
							when we had fallen away from thee, thou didst raise
							us up again; and thou hast not ceased to do all
							things until thou hadst brought us back to heaven,
							and hadst endowed us with thy kingdom which is to
							come.
						</Secret>
					</Together>
				</>
			),
			notes: {
				scripture: (
					<>
						“Let us offer the sacrifice of praise to God
						continually, that is, the fruit of our lips.”{" "}
						<Ref>Hebrews 13:15</Ref> The priest’s first blessing is
						Saint Paul’s farewell to the Corinthians, almost word
						for word: “The grace of the Lord Jesus Christ, and the
						love of God, and the communion of the Holy Ghost, be
						with you all.” <Ref>2 Corinthians 13:14</Ref>
					</>
				),
				history: (
					<>
						This is the anaphora, the “lifting up”. In the fourth
						century Cyril of Jerusalem already explained these same
						words and answers. At that hour, he said, we should
						“have our heart on high with God, and not below,
						thinking of earth and earthly things.” The prayer comes
						from Antioch, where Saint John Chrysostom was a priest,
						and the Liturgy takes its name from it.
					</>
				),
				practice: (
					<>
						The whole prayer is addressed to the Father, and it
						gives thanks before it asks for anything. Much of it is
						traditionally said in secret, so the people hear only
						the priest’s raised voice at the end of each part. In
						some parishes it is read aloud.
					</>
				),
			},
		},
		{
			id: "sanctus",
			name: "“Holy, holy, holy”",
			body: (
				<>
					<p>
						The priest’s prayer has reached the throne of God, where
						thousands of angels stand. Daniel saw them: “ten
						thousand times ten thousand stood before him.”{" "}
						<Ref>Daniel 7:10</Ref> They have never stopped singing.
						For a moment we can sing with them.
					</p>
					<Aloud by="Priest">
						Singing the triumphant song, crying, calling aloud, and
						saying;
					</Aloud>
					<Sung>
						Holy, holy, holy, Lord of Sabaoth; heaven and earth are
						full of thy glory: Hosanna in the highest: Blessed is he
						that cometh in the Name of the Lord. Hosanna in the
						highest.
					</Sung>
					<p>
						The first half is the song that Isaiah heard in the
						temple. <Ref>Isaiah 6:3</Ref> The second is the cry of
						the crowd with palm branches as Christ rode into
						Jerusalem. <Ref>Matthew 21:9</Ref> Heaven and earth
						finish one another’s hymn.
					</p>
				</>
			),
			notes: {
				scripture: (
					<>
						“Blessed be he that cometh in the name of the Lord” was
						a psalm before it was the cry of the crowd.{" "}
						<Ref>Psalm 118:26</Ref> “Sabaoth” is Hebrew for “hosts”,
						the armies of heaven. “Hosanna” means “save us, we
						pray”.
					</>
				),
				history: (
					<>
						Cyril of Jerusalem names this hymn in the fourth
						century. He says that we sing it so that we may share
						with the hosts of heaven in their hymn of praise.
					</>
				),
				practice: (
					<>
						It is one sentence, begun by the priest and finished by
						the choir. Meanwhile the deacon lifts the star, a small
						folding frame, from over the bread. The cover above the
						gifts is now gone.
					</>
				),
			},
		},
		{
			id: "institution",
			name: "The words of Christ",
			title: "Take, eat",
			body: (
				<>
					<Lead first="As">
						they were eating, Jesus took bread, and blessed it, and
						brake it, and gave it to the disciples.”{" "}
						<Ref>Matthew 26:26</Ref>
					</Lead>
					<p>
						In the quiet the priest tells the Father what his Son
						did, “in the night in which he was given up,” or rather,
						the prayer says, the night in which “he did give himself
						for the life of the world.” Then he raises his voice,
						and the words are Christ’s.
					</p>
					<Aloud by="Priest">
						Take, eat, this is my Body which is broken for you, for
						the remission of sins.
					</Aloud>
					<Sung>Amen.</Sung>
					<Aloud by="Priest">
						Drink ye all of this: for this is my Blood of the New
						Testament, which is shed for you, and for many, for the
						remission of sins.
					</Aloud>
					<Sung>Amen.</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						The Last Supper is told by three of the evangelists,{" "}
						<Ref>Matthew 26:26–28</Ref> <Ref>Mark 14:22–24</Ref>{" "}
						<Ref>Luke 22:19–20</Ref> and by Saint Paul, whose letter
						is probably the oldest written account of it.{" "}
						<Ref>1 Corinthians 11:23–26</Ref> The prayer joins their
						words together.
					</>
				),
				history: (
					<>
						Paul already calls these words something that he had
						received and handed on. Around 150 Justin Martyr repeats
						them when he explains the Eucharist to the emperor.
					</>
				),
				practice: (
					<>
						The deacon points to the bread, and then to the cup. In
						the Orthodox understanding this is not a separate moment
						of consecration. The words belong to one long prayer,
						which now goes on to ask for the Holy Spirit.
					</>
				),
			},
		},
		{
			id: "spirit",
			name: "The calling down of the Spirit",
			title: "Of thine own have we given thee",
			body: (
				<>
					<Lead first="When">
						David had gathered gold and silver for the temple he
						would never see, he prayed, “All things come of thee,
						and of thine own have we given thee.”{" "}
						<Ref>1 Chronicles 29:14</Ref>
					</Lead>
					<p>
						The priest makes the king’s prayer his own. The deacon
						crosses his arms and lifts up the bread and the cup.
					</p>
					<Aloud by="Priest">
						Thine own, of thine own, we offer unto thee, in behalf
						of all, and for all.
					</Aloud>
					<p>
						In the beginning “the Spirit of God moved upon the face
						of the waters.” <Ref>Genesis 1:2</Ref> To Mary the angel
						said, “The Holy Ghost shall come upon thee.”{" "}
						<Ref>Luke 1:35</Ref> Now the same Spirit is asked to
						come upon us, and upon bread and wine.
					</p>
					<Together>
						<Sung>
							We praise thee, we bless thee, we give thanks unto
							thee, O Lord,
						</Sung>
						<Secret by="Priest, in secret, at the same time">
							And we beseech and implore thee, and offer our
							supplications unto thee, that thou wilt send thy
							Holy Spirit upon us, and upon these Gifts here
							spread forth.
						</Secret>
						<Sung again>and we pray unto thee, O our God.</Sung>
					</Together>
				</>
			),
			notes: {
				scripture: (
					<>
						The words of offering are close to King David’s.{" "}
						<Ref>1 Chronicles 29:14</Ref> They are spoken just after
						the priest has recalled the Last Supper, the cross, the
						tomb and the resurrection.
					</>
				),
				history: (
					<>
						This prayer is the epiclesis, the calling down of the
						Holy Spirit. In the fourth century Cyril of Jerusalem
						already explained it to the newly baptized: after the
						hymn of the seraphim, God is asked “to send forth His
						Holy Spirit upon the gifts,” for whatever the Spirit
						touches “is surely sanctified and changed.”
					</>
				),
				practice: (
					<>
						The Church teaches that the bread and wine truly become
						the body and blood of Christ, but has never settled on a
						formula to explain how. In some parishes the prayer is
						now said aloud.
					</>
				),
			},
		},
		{
			id: "truly-meet",
			name: "“Meet is it, in truth”",
			body: (
				<>
					<p>
						“From henceforth all generations shall call me blessed,”
						Mary sang when she was carrying her child.{" "}
						<Ref>Luke 1:48</Ref> The gifts have been consecrated,
						and the priest remembers all for whom they were offered.
						He names her first, and the choir keeps her prophecy.
					</p>
					<Aloud by="Priest">
						Especially our most holy, all-undefiled, most blessed
						and glorious Lady, the Birth-giver of God and
						ever-virgin Mary:
					</Aloud>
					<Together>
						<Sung>
							Meet is it, in truth, to bless thee, the Birth-giver
							of God, ever-blessed, and all-undefiled, and the
							Mother of our God. More honourable than the
							Cherubim, and beyond compare more glorious than the
							Seraphim, thou who without defilement barest God the
							Word, true Birth-giver of God, we magnify thee.
						</Sung>
						<Secret by="Priest, in secret, at the same time">
							And call to remembrance all those who have fallen
							asleep in the hope of Resurrection unto life
							eternal.
						</Secret>
					</Together>
					<p>
						A little while ago we stood in the place of the
						cherubim. Now we greet one who is higher than they are,
						and she is one of us.
					</p>
				</>
			),
			notes: {
				scripture: (
					<>
						The angel called Mary highly favoured,{" "}
						<Ref>Luke 1:28</Ref> and Elisabeth called out to her
						“with a loud voice.” <Ref>Luke 1:42</Ref>
					</>
				),
				history: (
					<>
						The second half, from “More honourable than the
						Cherubim”, is the older. Saint Cosmas of Maiuma wrote it
						in the eighth century. On Mount Athos the first half is
						said to have been taught to a monk by an angel in the
						tenth century. The title “Birth-giver of God”,
						Theotokos, was upheld by the Council of Ephesus in 431.
					</>
				),
				practice: (
					<>
						While the choir sings, the priest prays for the
						departed, and then for the bishop, the clergy and the
						living. On great feasts another hymn may take this
						place.
					</>
				),
			},
		},
		{
			id: "our-father",
			name: "The Lord’s Prayer",
			title: "Our Father",
			body: (
				<>
					<Lead first="Ye">
						have received the Spirit of adoption, whereby we cry,
						Abba, Father.” <Ref>Romans 8:15</Ref>
					</Lead>
					<p>
						The prayer is so familiar that it is easy to forget how
						much it dares. The priest does not take it for granted.
						First he asks that we may be bold enough to say it.
					</p>
					<Aloud by="Priest">
						And vouchsafe, O Lord, that boldly and without
						condemnation we may call upon thee, God the heavenly
						Father, and say:
					</Aloud>
					<Sung by="Everyone">
						Our Father, who art in heaven, Hallowed be thy Name. Thy
						kingdom come. Thy will be done on earth, As it is in
						heaven. Give us this day our daily bread. And forgive us
						our trespasses, As we forgive those who trespass against
						us. And lead us not into temptation; But deliver us from
						the Evil One:
					</Sung>
					<Aloud by="Priest">
						For thine is the kingdom, and the power, and the glory,
						of the Father, and of the Son, and of the Holy Spirit,
						now, and ever, and unto ages of ages.
					</Aloud>
					<Sung>Amen.</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						Christ gave this prayer in the Sermon on the Mount,{" "}
						<Ref>Matthew 6:9–13</Ref> and again when a disciple
						asked him, “Lord, teach us to pray.”{" "}
						<Ref>Luke 11:1</Ref> Said just before communion, the
						words about daily bread also call to mind the “living
						bread which came down from heaven.” <Ref>John 6:51</Ref>
					</>
				),
				history: (
					<>
						Cyril of Jerusalem is the first writer to place it here,
						before communion, in the fourth century. In his day it
						was kept from those preparing for baptism. They first
						prayed it in the Liturgy as newly baptized Christians.
					</>
				),
				practice: (
					<>
						Everyone sings or says it together. The priest alone
						adds the final words of praise. Then all bow their
						heads, and he prays for travellers and for the sick.
					</>
				),
			},
		},
	],
};
