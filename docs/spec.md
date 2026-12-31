# The Divine Liturgy: spec

Status: approved, built and online. All 29 moments are present. Next: review by a priest or cantor.

## Problem

People stand through the Liturgy without knowing what is being sung, whispered or carried past
them. Explanations exist, but they read like manuals.

**Success:** someone says, "I'll never hear the Cherubic Hymn the same way again."

## Users

Curious visitors and ordinary parishioners, reading at home before or after church, on a phone,
tablet or computer.

## v1 scope

- One long, public, searchable page in English.
- The Liturgy of St. John Chrysostom on an ordinary Sunday with a priest, deacon and choir, as
  served in the Orthodox Church of Finland.
- Every moment, in order. Each has a reverent passage rich in Scripture, a short quotation, who is acting, and
  whether it is aloud or in secret. Facts and history sit behind "Read more".
- Simultaneous moments are shown as simultaneous.
- The page looks like an old illuminated service book: vellum, red rubrics, headpieces, initials.
- The ornament is gilded as the service goes on: ink alone, then red, then blue and green, then
  gold at communion.
- Ornament only. No drawn figures and no icon photographs.
- A quiet marker of where you are, and a list of contents to jump from.

## Non-goals

Finnish, readings for each date, audio, accounts, a mode for following along in church,
analytics.

## Order

Moments in **bold** get the full artistic treatment.

1. Prologue: preparation of the gifts
2. Liturgy of the Word: **"Blessed is the Kingdom"**, Great Litany, antiphons, "Only-begotten
   Son", Little Entrance, troparia and kontakia, **Trisagion**, prokeimenon, Epistle, Alleluia,
   **Gospel**, homily, litanies
3. Liturgy of the Faithful: **Cherubic Hymn and Great Entrance**, litany, kiss of peace,
   **Creed**, **"Lift up your hearts"**, "Holy, holy, holy", **Words of Institution and the
   calling down of the Spirit**, "It is truly meet", **Our Father**, "Holy things for the holy",
   **Communion**, "We have seen the true light", **dismissal**, cross and blessed bread

## Text and sources

- Quotations: Isabel Hapgood, _Service Book of the Holy Orthodox-Catholic Apostolic
  (Greco-Russian) Church_, 1906, public domain. Quote briefly; keep its wording unchanged; everything else is modern English.
  Leave out the petitions for the Russian Emperor and Synod.
- Scripture: King James Version, checked word for word. The Fathers: public-domain translations
  (New Advent), quoted briefly.
- Every "Read more" on a prayer or hymn has the same notes: In Scripture, Its history, What happens.
  Check history against two sources where possible: OrthodoxWiki credits the Cherubic Hymn to
  Justinian, but its date (573–574) falls under Justin II.
- Facts: OrthodoxWiki and Orthodox Field Guide, reworded and credited.
- ortodoksi.net refuses automated requests, so it has not been consulted.

### To check with a priest or cantor

Hapgood describes Russian practice of 1906. No reliable source for current Finnish parish
practice was found, so confirm:

- which antiphons are sung on an ordinary Sunday
- which "secret" prayers are now read aloud, especially in the anaphora
- whether the Litany of the Catechumens is said, and where the homily is given
- whether the people sing the Creed and the Lord’s Prayer together
- when the holy doors and curtain are opened and closed
- what is said at the Great Entrance, and for whom
- all written passages and the choice of Scripture, for theology

## Key decisions

| Decision      | Choice                                   | Why                                               |
| ------------- | ---------------------------------------- | ------------------------------------------------- |
| Backend       | None                                     | Nothing is shared or stored                       |
| Rendering     | Preact, pre-rendered to one HTML file    | All text is in the HTML for search                |
| Client script | Very small: position marker and contents | "Read more" uses `<details>` and works without it |
| Stack         | Bun, TypeScript, Preact, plain CSS       | Confirmed                                         |
| Hosting       | GitHub Pages                             | Static                                            |
| Fonts         | Self-hosted EB Garamond                  | No requests to third parties                      |

## View: the Liturgy

- **Job:** The reader comes here to go through the Liturgy, moment by moment, and feel what is
  happening.
- **Primary action:** none; it is read by scrolling. "Contents" is the one persistent control.
- **States:** threshold (first screen), quiet moment, key moment, simultaneous moment, "Read
  more" open, contents open, end of page. There is no empty, loading or error state.

### How the voices are shown

- Red says who is acting. Large text is sung. Ordinary text is aloud. Small italics are in secret.
- Secret prayers stand in the margin, beside what is sung at the same time, like the notes in a
  manuscript. On a phone they are set in below the line they accompany.

### Writing voice

Reverent, and rich in Scripture. Open with the passage of Scripture behind the moment, then say
what is happening now. No jokes, everyday props or clever turns. Isaiah 6 links the Cherubic Hymn
to communion.

### Deviations from the design guide

The page is a work of art, not a tool, so it uses a larger type scale, centred headings within
ornament, and decoration. It keeps one light palette, because the page is a book.

## Milestones

1. ~~Cherubic Hymn and Great Entrance, finished.~~ Built.
2. ~~The whole order, with every moment present and readable.~~ Built.
3. ~~The other key moments given their full art and writing.~~ Built.
4. ~~Online~~ at https://santerijps.github.io/liturgia/. _Done when a few parishioners have read it and said whether it moved them._
5. Review by a priest or cantor.
