import { Aloud, Lead, Ref, Secret, Sung, Together } from "../components";
import type { Part } from "../moment";

export const word: Part = {
	name: "The Liturgy of the Word",
	stage: 1,
	moments: [
		{
			id: "kingdom",
			name: "The beginning of the Liturgy",
			title: "Blessed is the Kingdom",
			body: (
				<>
					<Lead first="The">
						time is fulfilled, and the kingdom of God is at hand.”{" "}
						<Ref>Mark 1:15</Ref> Those are the first words Christ
						preaches in the Gospel of Mark. The first words of the
						Liturgy answer them.
					</Lead>
					<Aloud by="Priest">
						Blessed is the kingdom of the Father, and of the Son,
						and of the Holy Spirit, now, and ever, and unto ages of
						ages.
					</Aloud>
					<Sung>Amen.</Sung>
					<p>
						Nothing has been asked for yet. The Kingdom is named and
						blessed, and with one word the people consent to enter
						it.
					</p>
				</>
			),
			notes: {
				scripture: (
					<>
						The kingdom of God is the heart of Christ’s preaching,
						from its first sentence. <Ref>Mark 1:14–15</Ref> “Amen”
						is a Hebrew word that has never been translated. It
						means “truly”, or “so be it”.
					</>
				),
				history: (
					<>
						Until at least the eleventh century the bishop entered
						the church only later, at what is now the Little
						Entrance. That was once the beginning of the Liturgy,
						and everything before it was added in front.
					</>
				),
				practice: (
					<>
						The priest lifts the Gospel book and makes the sign of
						the cross with it over the altar as he sings the
						blessing.
					</>
				),
			},
		},
		{
			id: "litany",
			name: "The Great Litany",
			body: (
				<>
					<p>
						Saint Paul asked that “supplications, prayers,
						intercessions, and giving of thanks, be made for all
						men.” <Ref>1 Timothy 2:1</Ref> The deacon does exactly
						this: for peace, for the city, for good weather and
						harvests, for travellers, the sick and the captive.
					</p>
					<p>
						To each petition the people give the answer that blind
						Bartimaeus cried from the roadside, “have mercy on me.”{" "}
						<Ref>Mark 10:47</Ref>
					</p>
					<Sung>Lord, have mercy.</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						“Have mercy” runs through the Psalms.{" "}
						<Ref>Psalm 123:3</Ref> In the Gospels it is the cry of
						the blind, of a mother, and of ten lepers.{" "}
						<Ref>Mark 10:47</Ref> <Ref>Matthew 15:22</Ref>{" "}
						<Ref>Luke 17:13</Ref>
					</>
				),
				history: (
					<>
						Around the year 150 Justin Martyr wrote that Christians
						at the Eucharist prayed for themselves “and for all
						others in every place.” In the fourth century the
						pilgrim Egeria heard the people of Jerusalem answer the
						deacon with Kyrie eleison, “Lord, have mercy.” This
						litany did not always open the service: the people’s
						prayers once came after the readings.
					</>
				),
				practice: (
					<>
						The deacon sings each petition and the people answer. It
						is also called the Litany of Peace, because its first
						petitions ask for peace. It ends by remembering the
						Mother of God and all the saints, and by entrusting one
						another and our whole life to Christ.
					</>
				),
			},
		},
		{
			id: "antiphons",
			name: "The antiphons",
			body: (
				<>
					<p>
						The psalms are sung, and after them the Beatitudes.
						Their refrain is the prayer of the thief crucified
						beside Christ, who asked only to be remembered, and was
						promised paradise that same day.{" "}
						<Ref>Luke 23:42–43</Ref>
					</p>
					<Sung>
						In thy Kingdom remember us, O Lord, when thou comest
						into thy Kingdom.
					</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						The first two antiphons are commonly “Bless the Lord, O
						my soul” <Ref>Psalm 103</Ref> and “Praise the Lord, O my
						soul.” <Ref>Psalm 146</Ref> The third is the Beatitudes,
						from the Sermon on the Mount, <Ref>Matthew 5:3–12</Ref>{" "}
						with the thief’s prayer as its refrain.{" "}
						<Ref>Luke 23:42</Ref>
					</>
				),
				history: (
					<>
						The name comes from the old way of singing them: two
						choirs, each answering the other. In old Constantinople
						the Sunday service often began out of doors. People
						walked in procession from one church to another, singing
						psalms with refrains on the way, and the antiphons are
						what remains of those walks.
					</>
				),
				practice: (
					<>
						There are short litanies between the antiphons. Psalms
						and Beatitudes are the Slavic custom. Greek parishes
						usually sing brief refrains instead, and feasts have
						antiphons of their own.
					</>
				),
			},
		},
		{
			id: "only-begotten",
			name: "“Only-begotten Son”",
			body: (
				<>
					<p>
						“No man hath seen God at any time; the only begotten
						Son, which is in the bosom of the Father, he hath
						declared him.” <Ref>John 1:18</Ref> Between the psalms
						the choir sings the whole of that story in one long
						breath: from the Father’s side, to the Virgin, to the
						cross, and through death.
					</p>
					<Sung>
						O Only-begotten Son and Word of God! Thou who art
						immortal yet didst deign for our salvation to become
						incarnate of the Holy Birth-giver of God and ever-virgin
						Mary; and without change of essence wast made man; who
						also wast crucified for us, O Christ our God, trampling
						down Death by death; who art one of the Holy Trinity,
						and art glorified together with the Father and the Holy
						Spirit: Save us.
					</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						“Only-begotten” is the Gospel of John’s word for Christ.{" "}
						<Ref>John 1:14</Ref> <Ref>John 3:16</Ref> The hymn
						follows the same path as Saint Paul’s, from the form of
						God down to “the death of the cross.”{" "}
						<Ref>Philippians 2:6–8</Ref>
					</>
				),
				history: (
					<>
						It dates from the early sixth century, and is credited
						to the Emperor Justinian or to Severus of Antioch. The
						Church was then arguing over how to speak of Christ as
						both God and man. The hymn answers that the one who was
						crucified is “one of the Holy Trinity.”
					</>
				),
				practice: (
					<>
						It is sung after the second antiphon. Unlike the psalms
						around it, it stays the same from week to week.
					</>
				),
			},
		},
		{
			id: "little-entrance",
			name: "The Little Entrance",
			body: (
				<>
					<p>
						The Gospel book is carried out and in again through the
						holy doors. We have come, says the Letter to the
						Hebrews, “unto the city of the living God,” and “to an
						innumerable company of angels.” <Ref>Hebrews 12:22</Ref>{" "}
						The priest prays that they will come in with us.
					</p>
					<Secret>
						Cause that with our entrance may enter also the holy
						Angels with us serving thee, and with us glorifying thy
						goodness.
					</Secret>
					<Sung>
						O come, let us worship and fall down before Christ.
						Save, O Son of God, who didst rise again from the dead,
						us who sing unto thee: Alleluia.
					</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						The choir’s hymn begins with a psalm: “O come, let us
						worship and bow down.” <Ref>Psalm 95:6</Ref>
					</>
				),
				history: (
					<>
						This was once simply everyone walking in through the
						door, and the Gospel book being brought from the place
						where it was kept. As the clergy came to begin the
						service inside, the entrance became a procession out of
						the altar and back.
					</>
				),
				practice: (
					<>
						The deacon raises the Gospel book and calls out “Wisdom,
						O believers!”
					</>
				),
			},
		},
		{
			id: "troparia",
			name: "The hymns of the day",
			body: (
				<>
					<p>
						“O sing unto the Lord a new song.” <Ref>Psalm 96:1</Ref>{" "}
						Most of the Liturgy is the same every Sunday. Here the
						day itself is given a voice. The choir sings first of
						the resurrection, for every Sunday is the day of the
						empty tomb, and then of the saints whom the Church
						remembers today.
					</p>
				</>
			),
			notes: {
				scripture: (
					<>
						The Sunday hymns return to the women who came to the
						tomb “very early in the morning the first day of the
						week,” and found the stone rolled away.{" "}
						<Ref>Mark 16:2–4</Ref>
					</>
				),
				history: (
					<>
						The hymns are called troparia and kontakia. A troparion
						is a short hymn of one stanza. A kontakion was once a
						long sermon in song, and Saint Romanos the Melodist
						wrote the most famous of them in the sixth century.
						Today only the opening stanza is usually sung.
					</>
				),
				practice: (
					<>
						The resurrection hymn follows the tone of the week.
						There are eight tones, or families of melody, and they
						return in order through the year. The hymns of the
						parish’s own saint and the saint of the day are added to
						it.
					</>
				),
			},
		},
		{
			id: "trisagion",
			name: "The Trisagion, or Thrice-Holy Hymn",
			title: "Holy God, Holy Mighty",
			body: (
				<>
					<Lead first="They">
						“rest not day and night, saying, Holy, holy, holy, Lord
						God Almighty, which was, and is, and is to come.”{" "}
						<Ref>Revelation 4:8</Ref>
					</Lead>
					<p>
						So Saint John heard the living creatures singing around
						the throne. The Church takes up their threefold “holy”
						and adds the one thing that angels have no need to say:
						have mercy upon us.
					</p>
					<Together>
						<Sung>
							O Holy God, Holy Mighty, Holy Immortal One, have
							mercy upon us.
						</Sung>
						<Secret by="Priest, in secret, at the same time">
							O holy God, who restest in the Saints; who art
							hymned by the Seraphim with a thrice-holy cry, and
							glorified by the Cherubim, and adored by every
							heavenly Power.
						</Secret>
					</Together>
				</>
			),
			notes: {
				scripture: (
					<>
						The threefold “holy” is the song of the seraphim in
						Isaiah’s vision, <Ref>Isaiah 6:3</Ref> heard again in
						the Revelation of John. <Ref>Revelation 4:8</Ref>
					</>
				),
				history: (
					<>
						This is one of the oldest hymns in the service. The
						bishops at the Council of Chalcedon cried it out in 451.
						Tradition says that when an earthquake shook
						Constantinople, in the days of Patriarch Proclus
						(434–446), a child was lifted into the air and heard the
						angels singing these words. When the people sang them,
						the shaking stopped. Historians are cautious about the
						story, but not about the age of the hymn.
					</>
				),
				practice: (
					<>
						It is sung several times over, and many people cross
						themselves and bow each time. On the great baptismal
						feasts it gives way to “As many as have been baptized
						into Christ have put on Christ,” from Saint Paul.{" "}
						<Ref>Galatians 3:27</Ref> It is not the same as the
						“Holy, holy, holy” sung later, in the prayer over the
						gifts.
					</>
				),
			},
		},
		{
			id: "epistle",
			name: "The Epistle",
			body: (
				<>
					<p>
						“I charge you by the Lord,” wrote Saint Paul to the
						Thessalonians, “that this epistle be read unto all the
						holy brethren.” <Ref>1 Thessalonians 5:27</Ref> It still
						is. A verse from the Psalms is sung first, the
						prokeimenon, and then a reader stands among the people
						and reads from the letters of the apostles or from their
						Acts.
					</p>
					<Aloud by="Reader">
						The Lesson from the Epistle of the holy Apostle.
					</Aloud>
					<p>
						When the reading ends, the choir answers with a word
						from the songs of heaven, <Ref>Revelation 19:1</Ref> to
						greet the Gospel.
					</p>
					<Sung>Alleluia, alleluia, alleluia.</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						The apostles meant their letters to be read aloud in the
						assembly, and passed on to the next church.{" "}
						<Ref>Colossians 4:16</Ref> “Alleluia” is Hebrew for
						“praise the Lord”, and is another word that was never
						translated.
					</>
				),
				history: (
					<>
						The pattern of readings came from the synagogue. Around
						150 Justin Martyr describes the writings of the apostles
						or the prophets being read on Sunday “as long as time
						permits.” The Byzantine Liturgy once had an Old
						Testament reading too. It had disappeared by the eighth
						century, and the prokeimenon is what remains of the
						psalm that was sung beside it.
					</>
				),
				practice: (
					<>
						The calendar sets the reading, not the priest. On an
						ordinary Sunday the prokeimenon changes with the tone of
						the week. The deacon censes the church in preparation
						for the Gospel.
					</>
				),
			},
		},
		{
			id: "gospel",
			name: "The Gospel reading",
			title: "Let us listen to the Holy Gospel",
			body: (
				<>
					<Lead first="Ezra">
						“opened the book in the sight of all the people … and
						when he opened it, all the people stood up.”{" "}
						<Ref>Nehemiah 8:5</Ref>
					</Lead>
					<p>
						The people stand now as they stood then. A candle is
						carried before the book. While the Alleluia is sung, the
						priest has prayed for all who are about to hear it.
					</p>
					<Secret>
						Illumine our hearts, O God who lovest mankind, with the
						pure light of thy divine knowledge, and open the eyes of
						our understanding to the comprehension of the
						proclamation of thy Gospel.
					</Secret>
					<Aloud by="Priest">
						Wisdom, O believers! Let us listen to the Holy Gospel.
					</Aloud>
					<Sung>Glory to thee, O Lord; glory to thee.</Sung>
					<p>
						The choir does not speak <em>about</em> Christ here, but{" "}
						<em>to</em> him. In the reading of the Gospel he is
						present and teaching, as he was in the synagogue at
						Nazareth when he closed the book and said, “This day is
						this scripture fulfilled in your ears.”{" "}
						<Ref>Luke 4:21</Ref>
					</p>
				</>
			),
			notes: {
				scripture: (
					<>
						At Nazareth Jesus stood up to read from Isaiah, then sat
						down and explained it. <Ref>Luke 4:16–21</Ref> A reading
						followed by a sermon has been the shape of this part of
						the service ever since. The priest’s prayer asks for
						what the risen Christ gave his disciples: “Then opened
						he their understanding, that they might understand the
						scriptures.” <Ref>Luke 24:45</Ref>
					</>
				),
				history: (
					<>
						The year’s cycle of Gospel readings took shape in the
						early centuries. The book itself soon became an object
						of honour. It lies on the altar, as a sign that God is
						present there.
					</>
				),
				practice: (
					<>
						The deacon chants the Gospel, or the priest if there is
						no deacon. The same words, “Glory to thee, O Lord,” are
						sung before and after it.
					</>
				),
			},
		},
		{
			id: "homily",
			name: "The homily",
			body: (
				<>
					<p>
						When Ezra had read the Law to the people, the Levites
						“gave the sense, and caused them to understand the
						reading.” <Ref>Nehemiah 8:8</Ref> On the road to Emmaus
						the risen Christ did the same for two disciples who did
						not know him, and their hearts burned within them.{" "}
						<Ref>Luke 24:27, 32</Ref> The priest now opens the
						Gospel that has just been heard.
					</p>
				</>
			),
			notes: {
				scripture: (
					<>
						At Nazareth Jesus read from the prophet, sat down, and
						began to speak to the people. <Ref>Luke 4:20–21</Ref>{" "}
						The apostles preached in the same way in the synagogues,
						after the readings. <Ref>Acts 13:14–16</Ref>
					</>
				),
				history: (
					<>
						Around 150 Justin Martyr wrote that when the reader has
						finished, the president instructs the people and urges
						them to imitate what they have heard. Saint John
						Chrysostom preached so well that he was later named for
						it: Chrysostom means “golden-mouthed”.
					</>
				),
				practice: (
					<>
						The oldest place for the homily is here, straight after
						the Gospel. In some parishes it comes before communion
						or at the very end.
					</>
				),
			},
		},
		{
			id: "fervent",
			name: "The Litany of Fervent Supplication",
			body: (
				<>
					<p>
						“Have mercy upon me, O God, according to thy
						lovingkindness.” <Ref>Psalm 51:1</Ref> King David prayed
						this for himself alone. The Church prays it for
						everyone, and the answer that was sung once is now sung
						three times.
					</p>
					<Aloud by="Deacon">
						Have mercy upon us, O God, according to thy great mercy,
						we beseech thee: hearken, and have mercy.
					</Aloud>
					<Sung>
						Lord, have mercy. Lord, have mercy. Lord, have mercy.
					</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						The first petition is the opening of Psalm 51.{" "}
						<Ref>Psalm 51:1</Ref> When Peter lay in prison, “prayer
						was made without ceasing of the church unto God for
						him.” <Ref>Acts 12:5</Ref>
					</>
				),
				history: (
					<>
						The prayers of the people have followed the readings
						since the second century, when Justin Martyr described
						everyone standing up together to pray.
					</>
				),
				practice: (
					<>
						The Great Litany prays for the whole world. This one
						comes closer to home: the bishop and clergy, the people
						of the parish, the sick, those who have died, and those
						who serve and sing in this church. Names are often read
						aloud.
					</>
				),
			},
		},
		{
			id: "catechumens",
			name: "The Litany of the Catechumens",
			body: (
				<>
					<p>
						The next prayer is for people who stand at the door.
						“Except a man be born of water and of the Spirit,”
						Christ told Nicodemus, “he cannot enter into the kingdom
						of God.” <Ref>John 3:5</Ref> The catechumens are those
						who are preparing for baptism, and the faithful pray for
						them by asking that they may soon belong here.
					</p>
					<Aloud by="Deacon">
						Ye faithful, pray ye unto the Lord for the Catechumens;
						that the Lord will have mercy upon them.
					</Aloud>
					<Secret>
						Unite them unto thy Holy Catholic and Apostolic Church,
						and number them with thy chosen flock.
					</Secret>
					<Sung>Lord, have mercy.</Sung>
				</>
			),
			notes: {
				scripture: (
					<>
						In Acts the order is the same: people first receive the
						word, then they are baptized, and then they continue “in
						breaking of bread, and in prayers.”{" "}
						<Ref>Acts 2:41–42</Ref>
					</>
				),
				history: (
					<>
						In the early Church catechumens left at this point,
						because the common prayer of the baptized and the
						Eucharist were not yet theirs. The custom is from the
						third century at the latest. When most people came to be
						baptized as infants, the groups who left grew small, but
						the prayer remained.
					</>
				),
				practice: (
					<>
						The deacon’s call for the catechumens to depart ends the
						Liturgy of the Word. Today it is seldom carried out to
						the letter, and some parishes shorten or omit this
						litany.
					</>
				),
			},
		},
	],
};
