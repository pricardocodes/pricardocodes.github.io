/*
  PRIWORLD CONTENT
  ================
  This is the only file you need to edit to update the site.
  See README.md ("Updating content") for the full guide.

  Quick rules:
  - Text goes between quotes '...' or backticks `...` (use backticks for long text).
  - Every item in a list ends with a comma.
  - The site shows everything in lower case by itself, except project and book names.
  - Pictures go in the assets/images/ folder, then you point to them like 'assets/images/my-photo.jpg'.

  Writing the body of a piece (the text that opens in the pop-up):
    Leave an empty line between paragraphs.
    ## A heading
    > A big pull quote
    ![A caption for the picture](assets/images/my-photo.jpg)
    **bold**, *italic*, [a link](https://example.com)
*/

window.PRIWORLD = {

  // ─── RIGHT NOW ─────────────────────────────────────────────
  now: [
    { label: 'reading', title: 'Ficciones', detail: '— Jorge Luis Borges' },
    { label: 'building', title: 'the next version of this place', detail: '— less portfolio, more observatory' },
    { label: 'thinking about', title: 'how to make room for chance', detail: '— without calling it a strategy' },
    { label: 'listening to', title: 'NITROUS', detail: '— Don Toliver' },
  ],

  // ─── THE SHELF (readings) ─────────────────────────────────
  // One line per book, in the order you read them. Fields:
  //   title, author, year     required
  //   finished                optional, e.g. 'march 2026'
  //   rating                  optional, 1 to 5
  //   short                   optional, the author's name as printed on the spine
  //                           (otherwise the last word of the author's name)
  //   review                  optional; write it like a piece's body (see the top of this file)
  //
  // To add a review, give the book a review field, like this:
  //   { title: 'O processo', author: 'Franz Kafka', year: 2026, rating: 4, review: `
  //   First paragraph.
  //
  //   Second paragraph.
  //   ` },
  shelf: [
    { title: 'O processo', author: 'Franz Kafka', year: 2026, review: `
this one i got as a bday gift from a close friend. not gonna lie i took forever to finish this one since i had a shit job that was consuming me and i was not particularly interested in reading at that period (1st quarter 2026). however, once i decided to lock in and actually finish it cause it was shameful how long i was taking for such a short book, i  was once again pleasantly surprised by the kafkaesque, the peculiar way this man writes his situations.

the trial is about a man who is accused of something, he doesnt know what, we dont know what. the book is about his pursuit of legal defense in a system so bureaucratic and away from humane that seems impossible to navigate. its so uncomfortable to see Josef K. try so desperately to escape this situation, shielding his public persona from the process, while yielding absolutely no results.

the ending is yet again another punch in the stomach delivered by mister franz kafka, similar feeling i got at the ending of the metamorphosis.
` },
    { title: 'A hora da estrela', author: 'Clarice Lispector', year: 2026, review: `
my first lispector, i actually read this book in a single sitting. the narrator (in hindsight, cause i hadnt read it then) reminds me of notes from underground by dostoyevsky because he is insufferable, less but still insufferable. the only thing you can feel for macabea is pity really. how naive she is, how her background caused her to be like this, how people can be as rude as they want to her and she wont even notice.

theres also this underlying critique of socioeconomical disparity between regions since macabea is a migrant from nordeste who barely makes a living in rio.

there is absolutely nothing special about macabea and this is the point, to put someone absolutely normal in the center of the story, narrated by an, once again, insufferableeeee narrator who is constantly interrupting to give his opinion on the story he is writing. i say he is insufferable but its actually quite funny when youre reading how bad he is. also, he is at a privileged position so theres also this tension on if he is able or allowed to write a character with a different reality from the one he lives.

overall, its a very layered book, very fun experience and i actually think the best way to read it is read it whole in a single session. the ending is one of those that make you stare at a wall for half an hour just picturing what you just read, makes me sad even remembering it.
` },
    { title: 'Cem anos de solidão', author: 'Gabriel García Márquez', short: 'García Márquez', year: 2026, review: `
this one i actually wanted to read for a while before, but it was at a time where reading wasnt a habit for me. one day i figured i can just start and i took on this challenge. its a middleweight book since it is about 600 pages, so from the beginning it was challenging. little did i know, this would become, to this day, my favorite book, period. i read it in the course of a week and there were reading sessions of 4 hours that i could not bring myself to drop this book to do anything else.

it is not by chance that cien anos de soledad is highly regarded as the magnum opus of latin american literature. the world building mr. Gabriel García Marquez conducts here is unreal. the book follows the story of the Buendías, the founding family of the village of Macondo in colonial Colombia from their departure of their native village, through the creation, expansion and destruction of Macondo. as the name says, the book's events range for about 100 years, following about 4 or 5 generations of José Arcadios, Amarantas, Aurelianos and Úrsula, who lives comically long.

Notice how i said the names in plural, names get repeated across generations and so does the same behaviours, the same loneliness each character possesses in its own distinct way and that marquez goes weaving across the book. i dont know if its the writing, the magical realism, the themes, the setting, a mix of all, but this book gripped me from beginning to end, i love this book wholehearted. you see characters be born, grow the same way you read macondo develop in real time.

apart from that, every character is also really captivating. i did identify myself with the aurelianos a lot, with how introspective they all are, is tied to the name. also, i saw a bit of my own background on this book, it reflected some things that happened in my life.

there is every kind of underlying critique in this book, household chores falling exclusively to women, embodied here by Úrsula Iguarán, who runs the house for 100 years, even when she gets blind by old age she still locates herself by the knowledge she has of the house. the way macondo transformed once an imperialist american banana company settles near, exploring workers and its economical power eventually translating in political power (as marx, the man himself, said). "Um dia destes - gritou - vou armar os meus rapazes para acabar com estes ianques de merda!" - Coronel Aureliano Buendía (p. 363).

I think i did not do a good job to express all the feelings I have for this book, but its really a spiritual experience that cant be entirely captured by words. This book was my call to try and not be so self centered, last phrase of this book feels like it was written for me as a warning "porque as estirpes condenadas a cem anos de solidão não tinham uma segunda oportunidade sobre a terra." (p. 593).

Overall, there is me before and after Cem Anos de Solidão. How sad must be to go through life without having visited Macondo. From the bottom of my heart I love this book
` },
    { title: 'Things Fall Apart', author: 'Chinua Achebe', year: 2026 },
    { title: 'A cabeça do santo', author: 'Socorro Acioli', year: 2026 },
    { title: 'Memórias póstumas de Brás Cubas', author: 'Machado de Assis', short: 'Machado', year: 2026 },
    { title: 'Blood Meridian', author: 'Cormac McCarthy', year: 2026 },
    { title: 'Véspera', author: 'Carla Madeira', year: 2026 },
    { title: 'A morte de Ivan Ilitch', author: 'Liev Tolstói', year: 2026 },
    { title: 'Memórias do subsolo', author: 'Fiódor Dostoiévski', year: 2026 },
    { title: 'Pedro Páramo', author: 'Juan Rulfo', year: 2026 },
  ],

  // ─── CHESS ─────────────────────────────────────────────────
  // Games shown in the chess section, one per line. To add one, open the game
  // on chess.com, choose Share → Embed, and copy the number from emboard?id=...
  //   id        required, the number from the embed code
  //   caption   optional, a line under the board
  chess: [
    { id: '16722942' },
    { id: '16723024' },
  ],

  // ─── PROJECTS ──────────────────────────────────────────────
  // Fields:
  //   id, name, status ('active' | 'paused' | 'shipped' | 'idea')
  //   description  shown in the list
  //   tags         list of small words
  //   image        optional picture shown on the right, e.g. 'assets/images/lineup.png'
  //   imageAlt     optional description of the picture
  //   button       text of the link that opens the pop-up
  //   label, deck, since, body  shown in the pop-up
  //   preview      advanced: the little HTML widget shown when there is no image
  projects: [
    {
  id: 'lineup',
  name: 'LINEUP',
  status: 'active',
  description: 'A social utility for finding and organizing pickup matches across sports in Brazil. Less “network”, more “text your friends and actually play”.',
  tags: ['app', 'react', 'branding', 'backend'],
  image: 'assets/images/lineup.jpeg',
  button: 'view case study',
  label: 'case study / project 01',
  deck: 'A social utility for finding and organizing pickup matches across sports in Brazil.',
  since: 'active / since may 2026',
  preview: `<div class="mini-ui lineup-ui"><span class="mini-ui-title">next match</span><strong>basquete / 19:30</strong><span>6 spots left <b>→</b></span></div>`,
  body: `
lineup was born at a moment where i had been recently laid off, had tons of time and wanted to start creating fun, creative side projects.
also, developing some tech skills along the way wouldn't hurt. lineup is a social app for pickup games where you create your match and share it with your friends.
you can create teams, tournaments, organize tactics or even maybe find games organized by other people if you, like myself, has few friends playing sports. i really loved the idea from the start.
this project got benched since rollout was a bit tricky for me to figure out, and i also moved interest into other stuff at the time (happens a lot). recently i dragged it out of the drawer and kept improving it.
im really satisfied with the way things look and work so far. of course there are still many improvements to be added and rough edges to polish, but overall i am really proud of what i was able to create and also really happy
to have developed this outlet to pour my creativity. this project has also made me confront my perfectionism (and this is an ongoing effort), because it is really hard for me to accept that it doesn't have to be perfect before sharing it
for testers (still hasn't happened). anyway, you can check out lineup at lineupsportsclub.com or download the app (soon !!).

![LINEUP website preview](assets/images/lineupweb.png)
`,
},
    {
      id: 'second-brain-cell',
      name: 'Coachess',
      status: 'active',
      description: 'A tiny AI chess coach that talks about the position like a patient friend, not a machine that wants to prove a point.',
      tags: ['LLM', 'chess', 'analytics'],
      image: 'assets/images/coachess.png',
      imageAlt: 'The AI Chess Coach overview: the current training mission and a rapid scoresheet',
      button: 'see the thinking',
      label: 'experiment / project 02',
      deck: 'A tiny AI chess coach that talks about the position like a patient friend.',
      since: 'active / since august 2026',
      preview: '<div class="mini-ui chess-ui"><span class="chess-piece">♞</span><span class="chess-copy">why this move?<br /><strong>let\'s look closer.</strong></span></div>',
      body: `
i play chess, more than that, i have this obsession with always getting better at it. in chess, the most valuable way to improve quickly is to review your own games and understand your mistakes so they dont happen again, also tactical puzzles but thats another conversation. thing is, i saw this avenue of growth that i was not fully exploring since chess.com is a capitalist monopoly on chess so you can only review your games if you pay, and even if it was free like lichess', it only returns evaluation of the move, not WHY was z better than x, why was my idea when playing x wrong, etc. i really felt that this was lacking and i figured hey, why not build it myself?

challenge was clear: retrieve the games i play via lichess/chess.com API, run a stockfish engine evaluation and on top of that add a conversational LLM that could provide me insight into the position. plus, since i have a BI background, have analytics to track my progress as player. For this project I used docker, claude for coding and the LLM used was deepseek via API.

one of the biggest challenges was making the coach actually understand what it was analysing without hallucinating chess knowledge. i didnt train a chess-specific model, nor did i need to. instead, the coach combines deepseek's existing general chess knowledge with stockfish and a set of chess rules and detectors written directly into the app. stockfish handles evaluations, best moves and variations, while custom code identifies tactical motifs, hanging pieces, game phases, opening theory, move classifications and recurring weaknesses. the LLM acts purely as the conversational layer: it receives structured, pre-computed chess facts and turns them into explanations, rather than evaluating positions or coming up with variations on its own. i also implemented strict prompting and automated verification to check move legality, tactical claims, material assessments and variations before an answer reaches me. essentially, i built an ecosystem around a general-purpose LLM that gives it reliable chess knowledge and keeps it accountable. making the coach smarter is less about training the model and more about improving the chess logic, detectors and lessons behind it.

![The coach's overview page: one mission at a time, built from your own games.](assets/images/coachess.png)
`,
    },
    {
      id: 'sugargp',
      name: 'SugarGP',
      status: 'paused',
      description: 'A first shot at game dev.',
      tags: ['3d', 'AI', 'GODOT', 'JS'],
      image: 'assets/images/SGPmenu.png',
      button: 'read the write-up',
      label: 'game / project 03',
      deck: 'An actual simcade set at a candy world.',
      since: 'paused / last touched oct 2026',
      preview: '<div class="mini-ui terminal-ui"><span>$ close --month=11</span><span class="terminal-green">&gt; 3 patterns found</span><span>&gt; one question remains_</span></div>',
      body: `
SugarGP is a very silly attempt at game dev. I played a lot of mario kart ds as a kid and i liked so much the design of every track, every kart. However, Id get by without the power ups and funky steering/drifting and track traps.
What I always wanted is a silly game with actual racing, where grip, ideal racing lines matter and car handling is satisfactory for players that value a little more realism (not so much). SugarGP is an attempt at that and I enjoyed very much world-building this project.
This project got benched for complications related to 3d assets, car handling, performance optimization and AI training. It was a lot of fun, though.

![Race start](assets/images/SGP.png)
`,
    },
    {
      id: 'next',
      name: '???',
      status: 'idea',
      description: "A blank slot for the next thing that won't leave me alone.",
    },
  ],
};
