// Single source of truth for the games in the hub. Used by the pages (TypeScript) and by
// tools/gen-pages.mjs (Node) to generate /play/<id>/ pages, the sitemap and OG images.
const ORIGIN = 'https://krish2248.github.io';

export const games = [
  {
    id: 'connect4',
    progressId: 'connect4',
    name: 'Connect 4',
    tagline: 'Four bots up to a perfect solver, a daily puzzle and online play.',
    genre: 'Strategy',
    url: `${ORIGIN}/connect4-online/`,
    repo: 'krish2248/connect4-online',
    daily: { label: 'Daily puzzle', hash: '#/daily' },
    accent: '#ffcc33',
    preview: 'connect4',
    description: 'Play Connect 4 in your browser against four bots — the strongest plays perfectly — solve the daily puzzle, review your games with a solver, or play a friend online.',
    article: `
<h2>How to play</h2>
<p>Two players drop discs into a 7-column, 6-row grid. Discs fall to the lowest free cell. The first to line up four — across, down or diagonally — wins. If the grid fills up, it's a draw.</p>
<h2>Strategy: what the solver knows</h2>
<p>Connect 4 is a <b>solved game</b>: James D. Allen and Victor Allis showed independently in 1988 that the first player wins with perfect play — but only by starting in the <b>centre column</b>. Starting in either column next to the centre leads to a draw; starting in any of the other four columns loses against perfect defence. The Grandmaster bot in this game searches to the end, so it never misses a win.</p>
<ul>
<li><b>Own the centre.</b> The centre column takes part in more possible lines of four than any other, which is why opening there is strongest.</li>
<li><b>Threats beat material.</b> A "threat" is an empty cell that would complete your four. You win by creating two threats at once, or one your opponent can never block.</li>
<li><b>Odd and even rows.</b> Counting rows from the bottom, the first player usually wants threats on odd rows (1, 3, 5) and the second player on even rows. Near the end of a game, players are forced to fill columns in turn — this "zugzwang" decides who must play under the other's threat.</li>
<li><b>Don't play under a threat.</b> If your opponent has a threat in row 4 of a column, playing into row 3 of that column hands them the win.</li>
</ul>
<p>Stuck? After a game, open the review: the solver marks each of your moves as best, good, a mistake or a blunder.</p>`,
  },
  {
    id: 'ultimate-tic-tac-toe',
    progressId: 'tic-tac-toe',
    name: 'Ultimate Tic-Tac-Toe',
    tagline: 'Nine boards in one. The move you play decides where your opponent must go.',
    genre: 'Strategy',
    url: `${ORIGIN}/Tic-Tac-Toe/`,
    repo: 'krish2248/Tic-Tac-Toe',
    daily: { label: 'Daily puzzle', hash: '#/u/daily' },
    accent: '#ff5d8f',
    preview: 'ttt',
    description: 'Ultimate Tic-Tac-Toe and classic Tic-Tac-Toe against a Monte Carlo tree search bot, with a daily puzzle and online play with a friend.',
    article: `
<h2>Rules of Ultimate Tic-Tac-Toe</h2>
<p>The board is a 3×3 grid of small tic-tac-toe boards. Win three small boards in a row to win the game.</p>
<ol>
<li>The cell you play in a small board <b>sends</b> your opponent to the matching small board. Play the top-right cell of any board, and your opponent must play in the top-right board.</li>
<li>If you are sent to a board that is already won or full, you may play <b>anywhere</b>.</li>
<li>A small board is won with three in a row, exactly like normal tic-tac-toe. A full small board with no winner counts for nobody.</li>
</ol>
<h2>Strategy</h2>
<ul>
<li><b>Every move is two moves.</b> Before you take a cell, look at the board it sends your opponent to. A great cell that sends them to a board where they can win is a bad move.</li>
<li><b>Avoid giving a free move.</b> Sending your opponent to a finished board lets them play anywhere — usually the strongest thing you can give away.</li>
<li><b>The centre board matters most</b>, like the centre cell in normal tic-tac-toe: it is part of four winning lines.</li>
<li><b>Sacrifice small boards.</b> Losing one small board to steer your opponent somewhere useless is often worth it.</li>
</ul>
<p>The bot uses Monte Carlo tree search: it plays thousands of quick random games from each candidate move and picks the move that wins most often. The higher levels simply think for longer.</p>`,
  },
  {
    id: 'rpsls',
    progressId: 'rpsls',
    name: 'Rock Paper Scissors Lizard Spock',
    tagline: 'A bot that learns your patterns — and a meter that shows how random you really are.',
    genre: 'Mind game',
    url: `${ORIGIN}/Rock-Paper-Scissors-Lizard-Spock/`,
    repo: 'krish2248/Rock-Paper-Scissors-Lizard-Spock',
    accent: '#4cc9f0',
    preview: 'rpsls',
    description: 'Rock Paper Scissors Lizard Spock against a pattern-learning bot that tells you how predictable you are, or play a friend online.',
    article: `
<h2>Rules</h2>
<p>Each throw beats two others and loses to two: scissors cut paper, paper covers rock, rock crushes lizard, lizard poisons Spock, Spock smashes scissors, scissors decapitate lizard, lizard eats paper, paper disproves Spock, Spock vaporises rock, and rock crushes scissors.</p>
<h2>Why you can't beat a random player — and why you aren't one</h2>
<p>Against a perfectly random opponent every strategy wins exactly 40 % of rounds, loses 40 % and draws 20 %. But people are bad at being random: we avoid repeating ourselves, we switch after losing, and we fall into short cycles.</p>
<p>The bot watches for exactly these habits. Several small predictors guess your next throw — from your last throws, from what you do after a win or a loss, and from repeated sequences — and the bot trusts whichever has been right most often lately. A little randomness keeps it from being exploited back.</p>
<p>The randomness meter uses a chi-square test on how often you pick each throw. Want to beat the bot? Stop trying to be clever: the only unbeatable strategy is to be truly random.</p>`,
  },
  {
    id: 'dice',
    progressId: 'dice',
    name: 'Dice Roller',
    tagline: '3D physics dice, any notation, and fair odds you can check.',
    genre: 'Tabletop tool',
    url: `${ORIGIN}/Dice/`,
    repo: 'krish2248/Dice',
    daily: { label: 'Daily odds', hash: '#daily' },
    accent: '#7bd389',
    preview: 'dice',
    description: 'Roll 3D physics dice — d4, d6, d8, d10, d12, d20, d100 — with full dice notation like 4d6 drop lowest, exact probability charts and a fairness test.',
    article: `
<h2>Dice notation</h2>
<p><code>2d6</code> means two six-sided dice added together. <code>d20+5</code> adds 5 to one twenty-sided die. <code>4d6dl1</code> rolls four six-sided dice and drops the lowest — the classic way to roll ability scores in tabletop role-playing games. <code>2d20kh1</code> keeps the highest of two (advantage).</p>
<h2>Are the dice fair?</h2>
<p>Each result is drawn with your browser's cryptographic random number generator, with rejection sampling so every face has exactly the same chance. The 3D physics only animates the throw: the dice are then turned so the face that lands up is the face that was drawn. The statistics panel runs a chi-square test on your own rolls so you can check fairness yourself.</p>
<h2>Useful odds</h2>
<ul>
<li>2d6: 7 is the most likely total (6 in 36, about 16.7 %); 2 and 12 are the least likely (1 in 36 each).</li>
<li>4d6 drop lowest: the average is about 12.24, compared with 10.5 for 3d6.</li>
<li>d20 with advantage (roll twice, keep the higher) averages about 13.8 instead of 10.5.</li>
</ul>`,
  },
  {
    id: 'text-adventure',
    progressId: 'text-adventure',
    name: 'Choicebound',
    tagline: 'Interactive fiction: seven original stories, dozens of endings, every choice remembered.',
    genre: 'Story',
    url: `${ORIGIN}/Text-Adventure-Game/`,
    repo: 'krish2248/Text-Adventure-Game',
    isNew: true,
    accent: '#c08bff',
    preview: 'story',
    description: 'Choose-your-path interactive fiction in your browser: seven original stories with many endings, a map of the paths you have taken, and saves.',
    article: `
<h2>How it works</h2>
<p>Each story is told a few paragraphs at a time. At each turn you choose what to do; the story remembers what you chose, what you found and who trusts you, and later scenes change because of it. Most stories have between six and eleven endings — some easy to reach, some hidden behind a run of careful choices.</p>
<h2>Tips</h2>
<ul>
<li><b>Talk to everyone.</b> Conversations unlock information and change how characters treat you later.</li>
<li><b>Choices add up.</b> A single choice rarely decides an ending; patterns of choices do.</li>
<li><b>Use the path map.</b> After an ending, the map shows which branches you have explored and which are still dark.</li>
<li>Your place is saved automatically. Close the tab and use <i>Continue</i> to pick up where you left off.</li>
</ul>`,
  },
  {
    id: '2048',
    progressId: '2048',
    name: '2048 Dark',
    tagline: 'Slide, merge, reach 2048 — with a timer and a dark theme.',
    genre: 'Puzzle',
    url: `${ORIGIN}/2048-Dark/`,
    repo: 'krish2248/2048-Dark',
    accent: '#f4a261',
    preview: '2048',
    description: 'The sliding-tile number puzzle with a dark theme, a timer and saved progress. Merge tiles to reach 2048.',
    article: `
<h2>How to play</h2>
<p>Swipe or use the arrow keys to slide every tile on the 4×4 board. Two tiles with the same number merge into one with their sum. After each move a new 2 (or sometimes a 4) appears. Reach a 2048 tile to win; the game ends when no move is possible.</p>
<h2>Strategy</h2>
<ul>
<li><b>Pick a corner and keep your biggest tile there.</b> Most strong players use a bottom corner and almost never press "up".</li>
<li><b>Keep a row in order.</b> Line up tiles from big to small along the edge (for example 512, 256, 128, 64) so merges chain into the corner.</li>
<li><b>Don't chase merges in the middle.</b> A merge that pulls your big tile out of its corner usually costs more than it gains.</li>
<li><b>Look at where the new tile can appear.</b> Prefer moves that leave empty cells away from your ordered row.</li>
</ul>`,
  },
];

export const stories = ['ashgrove', 'black-ledger', 'ember-crown', 'long-way-out', 'meridian', 'tasting-room', 'last-ferry'];
export const storyNames = {
  ashgrove: 'The House on Ashgrove Lane',
  'black-ledger': 'Black Ledger',
  'ember-crown': 'The Ember Crown',
  'long-way-out': 'The Long Way Out',
  meridian: 'Meridian',
  'tasting-room': 'The Tasting Room',
  'last-ferry': 'The Last Ferry',
};
export const SITE = `${ORIGIN}/arcade/`;
