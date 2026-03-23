// gaffer.js — The Gaffer character, tip cards, learning system & FUT pack opening
// For ages 8-14. Short, punchy, coaching language throughout.

'use strict';

// ══════════════════════════════════════════════════════════════
//  THE GAFFER — character definition
// ══════════════════════════════════════════════════════════════

var GAFFER = {
  name: 'The Gaffer',
  // CSS-rendered character — glowing brain in a manager's coat
  render: function(size) {
    size = size || 'md';
    var sz = size === 'lg' ? '4rem' : size === 'sm' ? '1.8rem' : '2.8rem';
    return '<div style="display:inline-flex;flex-direction:column;align-items:center;gap:.15rem;">' +
      '<div style="font-size:' + sz + ';filter:drop-shadow(0 0 12px #b8ff57);line-height:1;animation:gafferBob 2.5s ease-in-out infinite;">🧠</div>' +
      '<div style="font-size:' + (size==='lg'?'1.4rem':size==='sm'?'.65rem':'.9rem') + ';filter:drop-shadow(0 0 6px #5edfff);">👔</div>' +
    '</div>';
  },
  // Reaction phrases for correct answers
  correct: [
    "Get in! 🎉", "Brilliant! ⚽", "That's the one!", "Top answer, lad!",
    "Exactly right!", "Sharp as a tack!", "You're learning fast!",
    "The gaffer's proud! 🏆", "Textbook stuff!", "Right on the money!"
  ],
  // Reaction phrases for wrong answers  
  wrong: [
    "Nearly! Keep going 💪", "Good try — here's the answer:", "Don't worry, this is how you learn!",
    "Close one! Remember this:", "Everyone gets this wrong at first!", "The pros had to learn this too:"
  ],
  // Encouragement mid-quiz
  encourage: [
    "You're on fire! Keep it up! 🔥", "The gaffer believes in you! 💪",
    "Half way — you've got this!", "Looking sharp! 👀",
    "This is how legends are made!", "Stay focused — you're doing great!"
  ],
};

// ══════════════════════════════════════════════════════════════
//  TIP CARDS — 3 per chapter, per level
//  Written for 8-14 year olds — short, punchy, real examples
// ══════════════════════════════════════════════════════════════

var CHAPTER_TIPS = {

  // ── FUNDAMENTALS ─────────────────────────────────────────

  f1: [ // Ball Control
    { icon:'⚽', title:'Your First Touch Is Everything', body:'Every pro gets the ball under control BEFORE they think about what to do next. A good first touch gives you time. A bad one loses it.', example:'Watch how Messi never panics — his first touch always goes exactly where he wants it.' },
    { icon:'🦵', title:'Use the Inside of Your Foot', body:'The flat part on the inside of your foot is your best friend for control. It\'s the biggest surface you\'ve got — like a shelf for the ball to land on.', example:'Try it now: place the ball and stop it with your instep. See how much more control you have than using your toe?' },
    { icon:'🧠', title:'Be Ready Before It Arrives', body:'Great players are already in the right body shape BEFORE the ball reaches them. They\'ve looked around, picked their spot, and they\'re ready.', example:'The Gaffer says: scan the pitch before every touch — know where you\'re going before the ball arrives!' },
  ],

  f2: [ // Passing
    { icon:'🎯', title:'Pass to Where They\'re GOING, Not Where They Are', body:'Don\'t pass the ball to where your teammate is standing — pass it to where they\'re running to! Think ahead of the ball.', example:'If your mate is sprinting right, play the ball into the space in front of them.' },
    { icon:'🔒', title:'Lock Your Ankle!', body:'When you pass, lock your ankle solid and use the inside of your foot. A floppy ankle = wobbly pass. A locked ankle = laser pass.', example:'Think of your foot like a cricket bat — flat, firm, and pointing at your target.' },
    { icon:'👀', title:'Look Up Before You Pass', body:'The best passers scan the pitch BEFORE they receive the ball. By the time it arrives, they already know exactly where it\'s going.', example:'Kevin De Bruyne averages 3 looks up per touch. That\'s why his passing is so deadly!' },
  ],

  f3: [ // Dribbling
    { icon:'💨', title:'Keep the Ball Close', body:'When dribbling, keep the ball about one stride ahead. Too far = defender nicks it. Too close = you slow down. One stride = perfect.', example:'Imagine the ball is on a short lead — like walking a dog. Not too tight, not too far.' },
    { icon:'🎭', title:'Fake to Go One Way, Go the Other', body:'The best dribbling trick is the body feint. Drop your shoulder one way, go the other. The defender follows your body, not the ball.', example:'Ronaldo\'s step-over works because defenders watch his feet. Drop your shoulder instead — it\'s harder to read!' },
    { icon:'⚡', title:'Change of Pace = Change of Game', body:'Dribbling slowly then SUDDENLY accelerating is more effective than running fast the whole time. The defender times your pace — surprise them!', example:'Slow... slow... slow... BURST! That gap is yours.' },
  ],

  f4: [ // Shooting
    { icon:'💥', title:'Strike Through the Middle of the Ball', body:'To hit a clean, powerful shot — make contact with the laces through the middle of the ball. Hit below the middle = balloon over the bar!', example:'Imagine the ball has a bullseye in the centre. That\'s where your laces need to land.' },
    { icon:'🎯', title:'Aim for the Corners', body:'Goalkeepers are trained to dive to the middle first. Aim for the corners — bottom corners are hardest to reach and lowest, which keeps it on target.', example:'Pros say: "Place, don\'t blast." A corner at 70% power beats a blasted shot down the middle every time.' },
    { icon:'🧘', title:'Stay Calm in Front of Goal', body:'Most missed chances happen because players rush. Take one breath, pick your spot, and trust your technique. The goal isn\'t going anywhere.', example:'The Gaffer says: slow your brain down when you\'re 1v1. One extra second = one better decision.' },
  ],

  f5: [ // Defending
    { icon:'🛡️', title:'Stay on Your Feet!', body:'New defenders dive in and get beaten. Good defenders stay on their feet, stay patient, and wait for the right moment to tackle.', example:'If you go to ground, you\'re out of the game. Stay standing and the attacker still has to beat you.' },
    { icon:'👀', title:'Watch the Ball, Not the Player\'s Feet', body:'Attackers use tricks to confuse you — step-overs, feints, body swerves. But the ball can\'t lie. Keep your eyes on the ball.', example:'Feet do tricks. The ball tells the truth. Watch the ball!' },
    { icon:'📐', title:'Get Goal Side', body:'Always position yourself between the attacker and your own goal. This is called "goal side" and it means even if they get past you, they still have to beat you to the ball.', example:'Imagine a line between the attacker and your goalkeeper. You want to be ON that line, not beside it.' },
  ],

  f6: [ // Heading
    { icon:'🏹', title:'Attack the Ball — Don\'t Let It Hit You', body:'Good headers move toward the ball. Bad ones wait for it. If you attack the ball, you control where it goes. If you wait, it controls you.', example:'Keep your eyes open right until contact — sounds scary but it\'s what gives you accuracy!' },
    { icon:'💪', title:'Use Your Forehead, Not the Top of Your Head', body:'The flat part of your forehead (just above your eyes) is the strongest and most accurate surface for heading. The top of your head has no control.', example:'Tilt your chin slightly down and push through the ball with your forehead. That\'s where the power comes from.' },
    { icon:'⏰', title:'Time Your Jump Early', body:'Jump too late and you\'re heading from a standstill. Jump early, reach the peak of your jump when the ball arrives — that\'s where you get real power.', example:'Watch how defenders start their jump run-up — they build momentum so they\'re still rising when they head.' },
  ],

  f7: [ // Crossing
    { icon:'🌐', title:'Hit the Far Post Area', body:'When crossing, aim for the back post. Defenders run to the near post instinctively. Your teammates arriving at the back post have more time.', example:'The Gaffer rule: "Near post to confuse, far post to score." Far post crosses = most goals from open play.' },
    { icon:'👀', title:'Look Up Before You Cross', body:'Before crossing, take one look to see where your teammates are. A cross to no-one wastes possession. A cross to a runner = chance.', example:'Great wingers like Trent Alexander-Arnold count the runs before they deliver. One second of vision = one goal.' },
    { icon:'🔄', title:'Whip It or Drive It?', body:'Two types of cross: WHIP (swerving into the box, hard to catch) and DRIVE (flat and fast). Whip when you have time. Drive when you need to beat a defender.', example:'Use the outside of your foot to whip. Use your laces to drive. Both need a locked ankle!' },
  ],

  f8: [ // Body Shape
    { icon:'🧘', title:'Open Your Body Up', body:'When receiving, try to be "half turned" — your body angled so you can see both where the ball is coming from AND where you want to go next.', example:'Imagine you\'re a lighthouse — rotating to see everything. Never face one direction when you can see two!' },
    { icon:'👣', title:'Set Your Feet Early', body:'Before the ball arrives, get your feet in the right position. Players who are still shuffling their feet when the ball arrives waste a whole second.', example:'Pros set their feet 0.5 seconds before the ball arrives. That\'s why they always look so relaxed on the ball.' },
    { icon:'🔍', title:'Scan Before Every Touch', body:'The best players look around every 2-3 seconds. They build a mental picture of where everyone is before the ball reaches them.', example:'Virgil van Dijk scans up to 45 times per game! That\'s why he always makes the right decision under pressure.' },
  ],

  f9: [ // Weak Foot
    { icon:'🦶', title:'Your Weak Foot Is Just Untrained', body:'Nobody is born with a weak foot — it\'s just the foot you\'ve practised less. Pros spend hours on their weaker foot until it becomes natural.', example:'Ronaldo used to stay after training every day just to work on his left foot. It became deadly.' },
    { icon:'🔁', title:'Start Simple — Just Pass', body:'Don\'t try skills with your weak foot first. Start by just passing with it. 50 passes a day = big improvement in a month.', example:'Put two cones 5 metres apart and just pass against a wall with your weak foot. Simple. Effective. Game-changing.' },
    { icon:'💪', title:'Use It In Games — Even If It\'s Scary', body:'The only way to improve your weak foot in games is to actually use it in games. It might go wrong at first. That\'s fine. Keep using it.', example:'Set yourself a challenge: one weak foot touch per game. Then two. Build it up gradually.' },
  ],

  f10: [ // Speed & Agility
    { icon:'💨', title:'First Step Is the Most Important', body:'In football, speed isn\'t about top speed — it\'s about your FIRST step. The player who reacts quickest and moves first wins the race.', example:'Work on your starting position: weight slightly forward, knees bent, ready to explode in any direction.' },
    { icon:'🔄', title:'Agility Beats Pure Speed', body:'You can\'t run in a straight line in football for long. Agility — changing direction quickly — is more valuable than raw pace.', example:'Set up 5 cones in a zig-zag. Sprint through them. This trains your brain AND your legs to change direction fast.' },
    { icon:'🧠', title:'Anticipation Makes You Faster', body:'The fastest players aren\'t always the quickest runners — they\'re the ones who read the game and move BEFORE the ball. Mental speed > physical speed.', example:'Watch where the ball is going before it gets there. Move early. You\'ll always seem one step ahead.' },
  ],

  f11: [ // Shielding
    { icon:'🛡️', title:'Your Body Is a Wall', body:'When shielding the ball, put your whole body between the defender and the ball. Use your arms for balance (not to push!) and keep the ball on your far foot.', example:'Imagine you\'re a door and the ball is behind you. Keep the door closed between the ball and the defender.' },
    { icon:'⚖️', title:'Stay Low and Balanced', body:'Low centre of gravity = harder to knock over. Bend your knees, spread your weight evenly, and lean into the defender slightly.', example:'A defender can\'t push you off the ball if you\'re lower than them. Think: sumo stance, not standing tall.' },
    { icon:'🔗', title:'Hold Up Play Creates Goals', body:'When a striker holds the ball up, it gives teammates time to run forward. One player holding = five players moving. That creates goals.', example:'Harry Kane is the best in the world at this. He holds, others run, he plays the killer pass. Goal!' },
  ],

  f12: [ // Throw-ins & Restarts
    { icon:'🔄', title:'Throw-Ins Are Opportunities', body:'Most teams waste throw-ins by just throwing it to the nearest player. Smart teams use them to advance play — move forward whenever you can!', example:'A throw-in near the opponent\'s box is almost as good as a corner. Use it properly!' },
    { icon:'📏', title:'Both Feet on the Ground', body:'When taking a throw-in, BOTH feet must stay on the ground and on or behind the touchline. Lift either foot and it\'s a foul throw — possession lost.', example:'Stand slightly behind the line with feet shoulder-width apart. Balanced stance = legal throw every time.' },
    { icon:'⚡', title:'Quick Restarts Catch Teams Off Guard', body:'Taking a quick throw-in before the defending team organises can create a massive advantage. Don\'t wait — go quick!', example:'Liverpool under Klopp were famous for quick throw-ins. They scored loads of goals from restarts.' },
  ],

  // ── TACTICS ──────────────────────────────────────────────

  t1: [ // Formations
    { icon:'📐', title:'What Is a Formation?', body:'A formation is how your team is organised on the pitch — how many defenders, midfielders and attackers you have. The most common is 4-3-3 (four defenders, three midfielders, three forwards).', example:'4-3-3: Goalkeeper → 4 defenders → 3 midfielders → 3 forwards. That\'s how most Premier League teams line up!' },
    { icon:'🔄', title:'Formations Change During a Game', body:'Teams don\'t stay in one shape all match. When you have the ball, you might push forward to a 3-2-5. When you don\'t, you might drop to a 4-5-1.', example:'Man City look like a 4-3-3 on paper but often play a 3-2-5 when they\'re in possession. The numbers change!' },
    { icon:'⚖️', title:'No Formation Is Perfect', body:'Every formation has strengths and weaknesses. A 4-4-2 gives you two strikers but leaves midfield thin. A 5-3-2 is solid but has less width. Good managers pick the right one for each game.', example:'The Gaffer says: formations are a starting point, not a rule. The best teams adapt based on what the other team does.' },
  ],

  t2: [ // Pressing
    { icon:'⚡', title:'What Is Pressing?', body:'Pressing means running toward the player with the ball as soon as your team loses it. The idea is to win it back fast before the opposition can organise.', example:'Liverpool under Klopp are the best pressers in the world. They win the ball back in 5 seconds or less — then attack!' },
    { icon:'🤝', title:'Pressing Only Works as a Team', body:'One player pressing alone does nothing — the ball just gets passed around them. The WHOLE team has to press at the same time, cutting off all passing options.', example:'It\'s like a trap. One person doesn\'t set a trap — everyone does it together at exactly the right moment.' },
    { icon:'🎯', title:'Press Triggers Tell Everyone When to Go', body:'A "press trigger" is a signal that tells the whole team to press at the same time. It could be a back pass, a bad touch, or the goalkeeper receiving the ball.', example:'When you see the goalkeeper get the ball, that\'s the press trigger! Everyone sprints toward the ball together — GO!' },
  ],

  t3: [ // Set Pieces
    { icon:'🎯', title:'Set Pieces Score A LOT of Goals', body:'Around 30% of all professional football goals come from set pieces — corners, free kicks, throw-ins. That\'s nearly 1 in 3! Practising them is one of the smartest things a team can do.', example:'In the 2018 World Cup, over 40% of goals came from set pieces. Teams that practise them win more games.' },
    { icon:'🏃', title:'Runs Make Corners Dangerous', body:'At a corner, it\'s not just the delivery that matters — it\'s the runs. Near post runs to flick on, back post runs to finish, and dummy runs to confuse defenders all work together.', example:'Someone runs to the near post as a decoy. Someone else sneaks to the back post. That\'s the one who scores!' },
    { icon:'🧱', title:'Defending Set Pieces', body:'When defending corners and free kicks, every defender has a job — marking a player or covering a zone. If everyone does their job, the set piece gets cleared. If one person doesn\'t, it\'s a goal.', example:'The Gaffer says: one person not paying attention at a corner can cost the whole team. It only takes one mistake.' },
  ],

  // ── POSITION SPECIFIC ─────────────────────────────────────

  s1: [ // Striker movement
    { icon:'⚡', title:'Movement Creates Space', body:'As a striker, your most important skill isn\'t shooting — it\'s movement. Running to drag defenders away creates space for your teammates AND for yourself.', example:'Make a run toward the defender, then suddenly go the other way. That defender is now in the wrong place — SPRINT!' },
    { icon:'⏰', title:'Time Your Run to Stay Onside', body:'Running too early = offside. Running too late = ball is gone. You need to time your run to start JUST as the passer plays it — that\'s when the offside is measured.', example:'Watch the passer\'s body, not the ball. The moment their weight shifts to kick — that\'s when you go!' },
    { icon:'🎯', title:'Near Post, Far Post, Penalty Spot', body:'In the box, always have a target. Near post (to get in first), far post (if it\'s crossed), or penalty spot (for rebounds). Know where you\'re going before the ball arrives.', example:'Strikers who score most aren\'t lucky — they\'re always in the right place because they know where to stand.' },
  ],

  s2: [ // Striker hold-up
    { icon:'💪', title:'Hold-Up Play Is a Superpower', body:'When the ball is played to a striker and they hold it up, it buys time for 5 other players to run forward. One hold-up touch = loads of attacking options.', example:'Harry Kane doesn\'t just score goals — he holds the ball up so well that England can build attacks through him.' },
    { icon:'🛡️', title:'Shield With Your Whole Body', body:'Use your back and arms (legally!) to create a barrier between the defender and the ball. Keep the ball on your far foot — the one furthest from the defender.', example:'Imagine your body is a wall. The ball is on the other side of the wall from the defender. They can\'t reach it!' },
    { icon:'🔗', title:'Know When to Hold and When to Release', body:'Hold the ball when you\'re isolated and teammates are still running. Release it the moment a better option appears — don\'t hold for too long or you\'ll get dispossessed.', example:'The Gaffer says: look over your shoulder every second. The moment you spot a runner, release it first time.' },
  ],

  s3: [ // Striker pressing
    { icon:'🦊', title:'Strikers Are the First Line of Defence', body:'When your team loses the ball, the striker is the first player to press. Your job is to cut off the goalkeeper\'s options and force the defenders into mistakes.', example:'Press the centre-back with the ball, but angle your run to cut off the pass to the goalkeeper. Force them sideways!' },
    { icon:'🎭', title:'Fake a Press to Trigger a Pass', body:'Sometimes running toward a player without pressing hard makes them panic and play a rushed pass — that\'s even better than winning the ball yourself!', example:'Jog toward them looking aggressive. They panic. They play a rushed ball. Your midfielder intercepts. Job done.' },
    { icon:'💡', title:'Press Triggers Start With You', body:'As the striker, YOU decide when the team presses. Your run toward the ball tells everyone else to press at the same time. It\'s your responsibility.', example:'The Gaffer says: when you sprint to press, your whole team follows. If you jog, they jog. Be the spark!' },
  ],

  m1: [ // Midfielder vision
    { icon:'👁️', title:'Scan Every 2-3 Seconds', body:'The best midfielders look around every 2-3 seconds BEFORE receiving the ball. By the time it arrives, they already know their next pass.', example:'Kevin De Bruyne was studied by scientists — he takes 3 looks up per touch! That\'s why he always makes the right decision.' },
    { icon:'🔺', title:'Always Create a Triangle', body:'In the middle of the pitch, always have at least 2 passing options. Create triangles — one either side, one behind. Three options = impossible to press.', example:'Think of it like a triangle: you\'re at the top, two teammates at the bottom corners. The ball can always escape the press.' },
    { icon:'🕐', title:'Slow Down to Speed Up', body:'The best midfielders slow the game down when the team has the ball — then suddenly speed it up when the right moment comes. This controls the whole game.', example:'Hold the ball for 2 seconds. The defender steps toward you. BOOM — play it forward into the space they just left.' },
  ],

  mi2: [ // Midfielder defensive
    { icon:'🛡️', title:'Midfielders Defend Too', body:'Midfielders aren\'t just attackers — they\'re the first line of defence. When the team loses the ball, midfielders need to win it back fast before the attack develops.', example:'N\'Golo Kanté was so good at this he seemed to be in two places at once. He won more balls than anyone.' },
    { icon:'📐', title:'Hold Your Position', body:'In defence, don\'t chase the ball — hold your shape. Stay in your zone and let the ball come to you. Chasing creates gaps that attackers exploit.', example:'Imagine your zone is a patch of grass you\'re responsible for. Guard it. Don\'t leave it to chase the ball.' },
    { icon:'🗣️', title:'Talk to Your Teammates', body:'Midfielders can see the whole pitch. Use that! Tell your teammates where the danger is, who\'s free, and when to press. Communication wins games.', example:'The Gaffer says: the best midfielder on the pitch talks the most. Your voice is as important as your feet.' },
  ],

  mi3: [ // Midfielder attacking runs
    { icon:'🚀', title:'Late Runs Into the Box', body:'When a midfielder makes a late run into the penalty area — arriving just as the cross comes in — defenders don\'t know whether to follow them or hold their position. It causes chaos.', example:'Frank Lampard scored 177 Premier League goals as a midfielder — almost all from late runs into the box!' },
    { icon:'🎭', title:'Dummy Run to Create Space', body:'Sometimes running into an area creates space somewhere else — for another player. A "dummy run" pulls a defender away and lets your teammate into the gap.', example:'Run toward the post, pull the defender with you. Your striker ghosts into the space you just created. That\'s teamwork!' },
    { icon:'⏰', title:'Time Your Run to Stay Onside', body:'Midfielders making attacking runs need to watch the last defender. If you go too early, you\'re offside. Go when the pass is played — not before.', example:'Watch the player on the ball. The moment their arm draws back to pass — that\'s when you go! Not before, not after.' },
  ],

  d1: [ // Defender reading
    { icon:'🔮', title:'Think Two Passes Ahead', body:'The best defenders don\'t react — they predict. Watch where the ball is going BEFORE it gets there, and move to cut off the danger before it arrives.', example:'The ball is at right back. It\'s going to come inside to the midfielder. MOVE NOW to cover that pass — before it\'s played!' },
    { icon:'🗣️', title:'Organise Your Team', body:'The centre-back is like the manager on the pitch. You can see the whole game from back there — tell your teammates where to stand, who to mark, when to push up.', example:'If a midfielder isn\'t tracking a runner, YOU tell them. One shout can prevent a goal. Don\'t be silent!' },
    { icon:'⏳', title:'Patience — Wait for the Right Moment', body:'Defenders who dive in get beaten. Wait for the attacker to take a heavy touch, or get too close to you. That\'s your moment to tackle — not before.', example:'The Gaffer says: a tackle you win easily is better than a tackle that looks amazing but gets you beaten.' },
  ],

  d2: [ // Centre-back leadership
    { icon:'📢', title:'Talk Constantly', body:'The best centre-backs never stop talking. They organise the whole team — calling offside, shouting for the ball, directing teammates into positions.', example:'John Terry was one of the greatest captains ever — not because of his skill but because his teammates always knew exactly what to do.' },
    { icon:'👑', title:'Lead by Example', body:'When your team is 1-0 down, the centre-back\'s body language changes everything. Head up, chest out, loud voice — it gives confidence to everyone around you.', example:'Virgil van Dijk transformed Liverpool just by being calm. His calmness spread to the whole back line.' },
    { icon:'🎯', title:'Win Your Aerial Duels', body:'Centre-backs win or lose games in the air. Get in front of attackers for corners, time your jump early, and attack the ball — don\'t wait for it.', example:'Dominate your box from corners and free kicks. If you win the air, you win the game.' },
  ],

  g1: [ // Goalkeeper
    { icon:'🧤', title:'Goalkeepers Are Coaches on the Pitch', body:'The goalkeeper can see the ENTIRE game in front of them. That means you need to talk — constantly. Organise your defenders, shout warnings, be the team\'s eyes.', example:'A good keeper prevents goals before the shot even happens — by organising the defence so attackers can\'t get a shot off!' },
    { icon:'🦁', title:'Claim Your Box!', body:'Anything in your penalty area is YOURS. Don\'t hesitate on crosses — claim the ball with authority. One "KEEPER\'S!" shout and go get it. Hesitation causes chaos.', example:'If you hesitate, your defender hesitates. Then neither of you goes. Then it\'s a goal. CLAIM IT!' },
    { icon:'📐', title:'Angle = Everything', body:'Good goalkeeping is about cutting down angles. Come off your line slightly to make the goal look smaller to the attacker. A goalkeeper on the line = easy finish.', example:'Imagine shining a torch from the goal — the further you come out, the smaller the beam the attacker has to aim at.' },
  ],

  gk2_dist: [ // Goalkeeper distribution
    { icon:'🦵', title:'Distribution Starts Attacks', body:'When a goalkeeper distributes quickly and accurately, it can put 5 defenders out of the game in one moment. Distribution is the beginning of the attack.', example:'Manuel Neuer changed goalkeeping forever — his distribution from the back created so many goals for Bayern Munich.' },
    { icon:'🎯', title:'Short or Long — Pick the Right One', body:'Short pass to defenders = safe but slow. Long kick to strikers = risky but fast. Read the game: if there\'s pressure, go short. If there\'s space behind, go long!', example:'If your striker is making a run in behind and the defender is flat-footed — launch it. But if the press is on, go short.' },
    { icon:'🤲', title:'Roll or Throw to Build Play', body:'Rolling the ball out to a full-back or throwing to a midfielder keeps possession and starts attacks from a better position than kicking it long.', example:'Liverpool\'s Alisson almost never just kicks it long unless necessary. He builds from the back to keep possession.' },
  ],

  gk3_box: [ // Goalkeeper commanding box
    { icon:'✋', title:'Make Yourself Big', body:'When an attacker is through on goal, come out and spread yourself to make the goal look as small as possible. Arms wide, body low — fill the target.', example:'Don\'t just stand there — spread your body across the angle! The attacker has to beat a human wall, not a small goal.' },
    { icon:'⏰', title:'Timing Your Claim', body:'When to stay on your line and when to come for crosses is the hardest decision in goalkeeping. Come for anything you can reach without a defender getting there first.', example:'If you can get both hands on it — GO. If you\'re not sure you can reach it — STAY. Never half-commit.' },
    { icon:'🗣️', title:'Constant Communication', body:'Before every corner, set piece and cross, tell your defenders what you want. "HOLD!" means stay. "OUT!" means push up. They need your instruction.', example:'Your voice is your superpower. Use it before the ball is in the air — not after it\'s a goal.' },
  ],

  gk4_1v1: [ // Goalkeeper 1v1
    { icon:'😤', title:'Stay Big and Stay Brave', body:'In a 1v1, stay on your feet as long as possible. The attacker wants you to dive — don\'t give them what they want. Make them make the decision.', example:'If you dive too early, you leave a gap. Stay standing, spread wide, and make them shoot into you.' },
    { icon:'📐', title:'Narrow the Angle Fast', body:'Sprint off your line quickly to narrow the angle — the closer you get to the attacker (while staying on your feet), the smaller the goal looks to them.', example:'From 12 yards, the attacker sees a huge goal. From 6 yards, they see a giant goalkeeper. Close them down FAST.' },
    { icon:'🧠', title:'Read the Attacker\'s Body', body:'Watch their standing foot and their body angle — these tell you where the shot is going BEFORE they strike it. React to their body, not the ball.', example:'The standing foot points where the shot goes 70% of the time. Read it early and you\'ll save shots others can\'t reach.' },
  ],

  // ── RULES ────────────────────────────────────────────────

  r1: [ // Laws
    { icon:'📋', title:'17 Laws of Football', body:'Football is governed by 17 Laws set by FIFA. They cover everything from the size of the ball and pitch to how goals are scored and what\'s a foul.', example:'Every professional match in every country in the world is played by the same 17 Laws. That\'s what makes football truly global!' },
    { icon:'⚽', title:'A Goal Is Only a Goal If...', body:'The whole ball must cross the whole goal line, between the posts and under the bar, without being scored by hand (unless it\'s the goalkeeper).', example:'If ANY part of the ball is still on the line — it\'s NOT a goal! The whole ball must cross the whole line.' },
    { icon:'⏱️', title:'The Referee Is Always Right', body:'Even if the referee makes a mistake, their decision stands in the moment (VAR can overturn some decisions now). Arguing with the referee can get you a yellow card!', example:'The Gaffer says: channel your frustration into your next run or tackle. Arguing never helped anyone score a goal!' },
  ],

  r2: [ // Referee signals
    { icon:'🟨', title:'Yellow = Warning, Red = Off', body:'A yellow card is a formal warning. Two yellows in one game = automatic red card and you\'re sent off. A straight red card means you leave immediately and miss the next game.', example:'Always know how many yellows you have. If you\'ve got one, be extra careful — a second means you\'re off and let your team down!' },
    { icon:'🚩', title:'The Offside Flag', body:'The assistant referee raises their flag when a player is in an offside position AND is involved in play. You can be in an offside position without being offside — you have to touch or interfere with the ball.', example:'Being level with the last defender = ONSIDE. Even a nose ahead can be offside. The moment the ball is played is what counts.' },
    { icon:'✋', title:'Free Kick or Penalty?', body:'If a foul happens inside the penalty area, it\'s a penalty kick. Outside the area — it\'s a free kick. The position of the FOUL matters, not where the ball is.', example:'A defender trips you just outside the box — free kick. If they trip you just inside the box — PENALTY! Location is everything.' },
  ],

  r3: [ // Offside in depth
    { icon:'🚩', title:'The Offside Rule in Simple Terms', body:'You\'re offside if: 1) you\'re in the opponent\'s half, 2) you\'re closer to their goal than both the ball AND the second-to-last defender, AND 3) the ball is played to you.', example:'If there are 2 opponents (including the keeper) between you and the goal when the ball is played — you\'re ONSIDE. Simple!' },
    { icon:'⏰', title:'The Moment the Ball Is Played = Everything', body:'Offside is judged at the EXACT moment the ball is kicked, not when you receive it. If you\'re onside when it\'s kicked but offside when you receive it — you\'re onside!', example:'This is why strikers time their runs so carefully — they need to be behind the last defender at the exact moment of the pass.' },
    { icon:'🤔', title:'You Can\'t Be Offside From...', body:'You CAN\'T be offside from a goal kick, corner kick, or throw-in. These are restarts, and the offside rule doesn\'t apply. It only applies from open play passes.', example:'A corner comes over, you\'re behind the defender — doesn\'t matter! From corners you can stand wherever you like.' },
  ],

  r4: [ // Fouls and cards
    { icon:'🟨', title:'What Is a Foul?', body:'A foul is any unfair challenge that the referee judges as careless, reckless, or using excessive force. Tripping, pushing, holding, handball — all fouls if done unfairly.', example:'Accidental handball (the ball hits your arm before you can move it) is NOT a foul. Deliberate handball — foul.' },
    { icon:'🔴', title:'When Do You Get a Straight Red?', body:'Three situations give you a straight red card: serious foul play (dangerous tackle), violent conduct (punching/kicking), or denying an obvious goalscoring opportunity (last man foul on a breakaway).', example:'Deliberately tripping someone through on goal when you\'re the last defender = red card + penalty. Don\'t do it!' },
    { icon:'⚖️', title:'The Advantage Rule', body:'Referees can wave play on and shout "ADVANTAGE!" when you\'ve been fouled but your team is in a better position by playing on. The foul still happened but play continues.', example:'You get fouled but the ball falls to your striker in on goal — the referee waves play on. Score first, complain after!' },
  ],

  // ── MENTAL GAME ──────────────────────────────────────────

  mg1: [ // Confidence
    { icon:'💪', title:'Confidence Is a Skill', body:'Confidence isn\'t something you\'re born with — it\'s built through practice, preparation, and remembering your successes. You can train yourself to be more confident.', example:'Before a game, think of 3 things you did well in training. That\'s what you\'re capable of. Bring THAT player to the game.' },
    { icon:'🔄', title:'Mistakes Are Part of Learning', body:'Every professional makes mistakes every single game. The difference is how quickly they forget it and get back to playing. Holding onto mistakes makes you make more.', example:'The best response to a mistake: take a breath, reset, focus on the next action. The mistake is gone. What\'s next?' },
    { icon:'🧠', title:'Self-Talk Makes a Difference', body:'What you say to yourself in your head affects how you play. "I\'m rubbish" = rubbish performance. "I\'ve got this" = better performance. Your brain believes what you tell it.', example:'The Gaffer says: talk to yourself like you\'d talk to your best mate after a mistake. Encourage yourself. It works!' },
  ],

  mg2: [ // Pressure
    { icon:'🎯', title:'Pressure Is a Privilege', body:'Only good players feel pressure — because only good players are asked to do important things. Bad players don\'t take penalties or free kicks. YOU do. That\'s because people trust you.', example:'"Pressure is a privilege" — Billie Jean King. Elite athletes reframe pressure as excitement instead of fear. Same feeling, different label.' },
    { icon:'🫁', title:'Breathe to Reset', body:'When the pressure feels overwhelming, take one slow, deep breath. It activates your calm system, slows your heart rate, and clears your mind. It takes 2 seconds and it works.', example:'Trent Alexander-Arnold takes a breath before every free kick. Watch him next time — breathe in, step up, delivery.' },
    { icon:'🎭', title:'Focus on the Process, Not the Result', body:'In big moments, don\'t think "I need to score" — think "hit the corner." Don\'t think "we need to win" — think "play my position." Focusing on actions, not outcomes, takes the pressure away.', example:'The Gaffer says: control what you can control. Your run. Your position. Your first touch. The result takes care of itself.' },
  ],

  mg3: [ // Focus
    { icon:'🧘', title:'Pre-Match Routine = Pre-Match Focus', body:'Elite players have routines before games — same warm-up, same music, same process. This signals to the brain: "game time." Routine creates focus automatically.', example:'Ronaldo does the same exact warm-up before every game. It\'s not superstition — it\'s psychology. His brain knows it\'s time to perform.' },
    { icon:'👁️', title:'Visualisation Actually Works', body:'Closing your eyes and imagining yourself playing well — making tackles, scoring goals, reading passes — actually activates the same brain pathways as doing it for real.', example:'Spend 2 minutes before sleep imagining your best performance. Your brain practices even when your body is resting.' },
    { icon:'⚡', title:'Find Your Trigger Word', body:'A single word or phrase you say to yourself at a key moment can reset your focus instantly. "Sharp." "Now." "Go." Pick one that works for you and use it every game.', example:'When you\'re distracted or nervous, say your word. Boom — focus returns. It sounds simple because it IS simple. Use it.' },
  ],

  // ── FITNESS ──────────────────────────────────────────────

  fit1: [ // Fitness
    { icon:'💪', title:'Football Fitness Is Different', body:'Football players run 10-13km per game but almost never in a straight line. Your fitness needs to be explosive — short sprints, quick stops, fast changes of direction.', example:'Don\'t just jog for fitness. Do short sprint intervals: sprint 30m, rest 30 seconds, sprint again. That\'s football fitness.' },
    { icon:'⏱️', title:'You\'re Fitter Than You Think at the End', body:'Studies show players make their best decisions and quickest movements in the last 10 minutes of games — because they\'ve learned to manage their energy.', example:'Train hard so the last 20 minutes feel like the first 20. That\'s when goals get scored and games get won.' },
    { icon:'🌡️', title:'Warm Up Properly — Seriously', body:'A proper warm-up doesn\'t just prevent injuries — it makes you faster, sharper, and more coordinated. Cold muscles can\'t do what warm muscles can.', example:'Start with light jogging, then dynamic stretches (leg swings, hip circles), then sprint activations. 10 minutes changes everything.' },
  ],

  fit2: [ // Nutrition
    { icon:'🥗', title:'Food Is Fuel', body:'What you eat directly affects how you perform. Carbohydrates give you energy for sprinting. Protein rebuilds muscles after training. Hydration keeps your brain sharp.', example:'A footballer who doesn\'t eat properly is like a car running on empty. The engine\'s there — but it won\'t go.' },
    { icon:'💧', title:'Drink Water Before You\'re Thirsty', body:'By the time you feel thirsty, you\'re already dehydrated. Dehydration makes you 10% slower and affects decision-making. Drink regularly throughout the day.', example:'Aim for 2 litres of water per day normally, more on training and match days. Your brain is 75% water!' },
    { icon:'😴', title:'Sleep Is When You Get Better', body:'When you sleep, your muscles repair, your brain stores what you\'ve learned in training, and your body grows stronger. 8-9 hours of sleep = better footballer.', example:'The Gaffer says: the best training session happens when you\'re asleep. Get your 8 hours — that\'s when the work kicks in.' },
  ],

  // ── ANALYTICS ────────────────────────────────────────────

  an1: [ // Stats
    { icon:'📊', title:'Stats Tell a Story', body:'Football stats don\'t replace watching the game — they tell you things you can\'t see with your eyes alone. Like which striker is actually creating the most danger (not just scoring).', example:'Goals scored is the most obvious stat but often not the most useful. Expected Goals (xG) tells you who\'s taking the best chances.' },
    { icon:'🎯', title:'Expected Goals (xG) Explained', body:'xG measures the quality of a chance. A tap-in from 3 yards = xG of 0.9 (90% chance of scoring). A shot from 30 yards = xG of 0.03 (3% chance). It tells you if a team is getting good chances or lucky ones.', example:'A team scoring 3 goals from xG of 0.8 is overperforming. Expect their results to level out. Stats can predict future results!' },
    { icon:'🔍', title:'Passes Completed % Doesn\'t Tell You Much', body:'A team with 95% pass completion might just be playing safe short passes. A team with 75% might be attempting dangerous forward passes. Context matters with every stat.', example:'The Gaffer says: always ask WHY a stat is what it is. The number alone means nothing without the context behind it.' },
  ],

  an2: [ // Scouting
    { icon:'🔍', title:'What Do Scouts Look For?', body:'Scouts don\'t just watch if a player scores or assists — they watch how they move without the ball, their body shape when receiving, their decisions under pressure, and their work rate.', example:'A striker who makes brilliant runs but never gets the ball might still be scouted heavily. Their movement creates space for others.' },
    { icon:'📹', title:'Video Analysis Changes Everything', body:'Modern teams analyse hours of video of both their own players and opponents. They identify patterns — where teams press, where they\'re weak, which players drift left.', example:'Liverpool studied how opponents pressed them and specifically trained to beat that press. They watched video for hours to get better.' },
    { icon:'🧠', title:'The Best Thing to Develop Is Decision-Making', body:'Physical attributes can be trained. Decision-making — reading the game, choosing the right option under pressure — is what separates good players from great ones.', example:'Scouts love players who make the right decision under pressure. That\'s the hardest thing to coach and the rarest thing to find.' },
  ],

  // ── MANAGEMENT ───────────────────────────────────────────

  man1: [ // Managers
    { icon:'👔', title:'The Manager Sets the Identity', body:'A football manager\'s job isn\'t just picking the team. They set the style of play, the culture of the club, and the belief system that every player buys into.', example:'When Pep Guardiola arrived at Man City, he didn\'t just change tactics — he changed how every player thought about football. That took 2 years.' },
    { icon:'🗣️', title:'Man-Management Is as Important as Tactics', body:'The best managers are brilliant with people — knowing when to put an arm around a player and when to demand more. Getting the best out of humans is the hardest part.', example:'Sir Alex Ferguson kept 25 players happy — all thinking they could be in the starting XI. That\'s an extraordinary human skill.' },
    { icon:'🔄', title:'Managers Adapt or They Get Sacked', body:'The game evolves constantly. Managers who can\'t adapt — who play the same way regardless of the opposition — eventually get found out.', example:'Klopp adapted from heavy gegenpressing to a more patient build-up as his Liverpool squad aged. Adaptation = longevity.' },
  ],

  man2: [ // Tactical systems
    { icon:'⚙️', title:'Systems Are Tools, Not Rules', body:'A 4-3-3, 3-4-3, or 4-2-3-1 is just a starting framework. The best teams adapt their system based on the ball, the opponent, and the moment.', example:'Guardiola\'s City play a "4-3-3" that actually becomes a 3-2-5 in possession and a 4-4-2 out of it. It\'s one system doing three jobs.' },
    { icon:'🔀', title:'Total Football Changed Everything', body:'In the 1970s, the Dutch national team invented "Total Football" — every player could play every position, rotating fluidly. It was revolutionary and it still influences modern football.', example:'Ajax 1970-73 and the Netherlands 1974 World Cup — watch them if you can. You\'ll see modern football being invented.' },
    { icon:'🧠', title:'The Half-Space Is the Most Dangerous Zone', body:'The "half-space" — between the wide area and central area on each side — is where the most dangerous attacks develop. It\'s where players like De Bruyne, Özil and Iniesta lived.', example:'Players in the half-space can go wide OR through the middle. Defenders don\'t know which way to go. That uncertainty = danger.' },
  ],

  // ── PROFESSIONAL KNOWLEDGE ───────────────────────────────

  p1: [ // Football IQ
    { icon:'🧠', title:'Football IQ Is Trainable', body:'Football intelligence — reading the game, anticipating play, making the right decision — can be improved just like technique. Watch more football, think about WHY decisions are made.', example:'After every game you watch, ask yourself: why did that player go THERE? What were they seeing that made them do that? That builds your football brain.' },
    { icon:'🔮', title:'Anticipation Separates Good From Great', body:'Great players don\'t react to what\'s happening — they predict what\'s about to happen. They read the game two passes ahead and are already in position.', example:'Pirlo looked slow but was always in the right place. He wasn\'t slow — he was just always there early because he read the game so well.' },
    { icon:'🎭', title:'The Best Players Make Teammates Better', body:'The highest level of football intelligence isn\'t doing brilliant things yourself — it\'s making everyone around you play better. The best players improve their whole team.', example:'Paul Scholes made everyone around him better. Xavi. Pirlo. De Bruyne. That\'s the gaffer\'s favourite quality in a player.' },
  ],

  p2: [ // World football
    { icon:'🌍', title:'Football Is the World\'s Game', body:'Over 4 billion people — more than half the world\'s population — watch football. It\'s played in every country on Earth and has more players than any other sport.', example:'Football is played in the Amazon rainforest, the Sahara desert, and the Arctic. Wherever there\'s a ball and a space, there\'s football.' },
    { icon:'🏆', title:'The World Cup Is Everything', body:'The FIFA World Cup is held every 4 years and is the most watched sporting event on Earth. Winning it is the highest achievement in football. Brazil have won it 5 times — more than anyone.', example:'The 1970 Brazil team (Pelé\'s final World Cup) is still considered by many to be the greatest football team ever assembled.' },
    { icon:'👑', title:'The GOAT Debate Never Ends', body:'Messi vs Ronaldo. Pelé vs Maradona. The "Greatest of All Time" debate is football\'s biggest argument. But here\'s the truth: different players, different eras, different games. There\'s no wrong answer.', example:'Messi won the 2022 World Cup to complete his collection. Ronaldo has 5 Champions Leagues. Pelé won 3 World Cups. All legends.' },
  ],

  // ── RESERVE/SEMIPRO CHAPTERS ─────────────────────────────

  ta4: [ // Attacking patterns
    { icon:'🔀', title:'Patterns of Play Beat Improvisation', body:'The best attacking teams don\'t improvise — they practise specific patterns of movement until they\'re automatic. When the right situation appears, the movement just happens.', example:'Man City practise hundreds of specific combinations in training. When you watch them play, those combinations appear naturally — because they\'ve done them 1,000 times.' },
    { icon:'🔄', title:'Third Man Runs Are Deadly', body:'Player A passes to B. B lays it off. Player A sprints behind the defence — the "third man run." Defenders track the ball, not the run. That player arrives unmarked.', example:'Try it in training: one-two, then the passer makes a run in behind. The timing makes it almost undefendable.' },
    { icon:'⚡', title:'Quick Combinations in Tight Areas', body:'When space is tight, quick one-touch combinations beat pressing every time. Two or three players working together faster than defenders can react.', example:'Barcelona\'s tiki-taka was built on this — short, quick combinations that made pressing impossible. Speed of thought, not speed of feet.' },
  ],

  ta5: [ // Defensive organisation
    { icon:'🏰', title:'Defensive Shape Is a Team Skill', body:'Individual defending is important, but defensive organisation — every player in the right position relative to the ball — is what stops goals.', example:'A team that defends as a unit of 10 is harder to break down than a team with 10 individual defenders. Shape is everything.' },
    { icon:'📐', title:'Compact = Hard to Break Down', body:'A compact defensive shape means staying close together — making the spaces between players small. Attackers need space to operate. Remove the space, remove the danger.', example:'Atletico Madrid under Simeone are masters of this. They compress the space, make it tiny, and dare you to find a way through.' },
    { icon:'🔄', title:'Recovery Runs Win Games', body:'When the defence is beaten, the players who sprint back fastest are the ones who save the goal. Recovery running is unglamorous but it wins games.', example:'The Gaffer says: sprinting back when your team loses the ball is one of the most important things a player can do. Do it every time.' },
  ],

  ta6: [ // Width and depth
    { icon:'📏', title:'Width Stretches the Defence', body:'When attackers play wide, they force defenders to spread out — creating gaps in central areas. Width is a weapon even if the wide player never gets the ball.', example:'Manchester United\'s Cristiano Ronaldo stretching wide forced central defenders to cover more ground — creating space for Rooney to exploit.' },
    { icon:'↕️', title:'Depth Creates Options', body:'Playing with players at different heights on the pitch (some deep, some high) means the team always has a short pass option AND a long pass option.', example:'Always have a player available close and a player available in behind. Two options means the press can\'t cover both.' },
    { icon:'📐', title:'The Half-Space Is Gold', body:'Between the wide area and the centre, the "half-space" is the most dangerous zone to receive in. From there, a player can go wide OR central — defenders can\'t commit either way.', example:'Kevin De Bruyne operates in the right half-space almost exclusively. That freedom to go two ways is why he\'s undefendable.' },
  ],

  ta7: [ // Playing out from back
    { icon:'🏗️', title:'Building From the Back', body:'Instead of kicking long, modern teams pass out from the back to maintain possession and advance up the pitch in an organised way — dragging opponents out of position.', example:'Liverpool, Man City, Chelsea — all build from the goalkeeper. It looks risky but it actually gives away the ball less than kicking long.' },
    { icon:'🔢', title:'Create Overloads to Beat the Press', body:'When building from the back, create situations where you have more players than they have pressers — overloads. 3 vs 2, 4 vs 3. Always have the spare man.', example:'Drop a midfielder into defence to create a 3v2 against two pressers. The spare man always has time and space.' },
    { icon:'⚡', title:'Speed of Play Beats the Press', body:'The press only works if you\'re slow. Quick one and two-touch football makes pressing impossible — the ball moves faster than legs.', example:'Count how many touches Liverpool take when under pressure. One touch. Sometimes zero — letting the ball run. That speed kills the press.' },
  ],

  ta8: [ // Counter-attacking
    { icon:'⚡', title:'The Counter-Attack Starts When You Win the Ball', body:'The best counter-attacks begin in the defensive half. Win the ball, look up immediately, and play forward fast — before the opponent can reorganise.', example:'The first 5 seconds after winning the ball are the most dangerous for the opposition. Don\'t waste them — go NOW.' },
    { icon:'🎯', title:'Numbers Count — Go When You Have Them', body:'A counter-attack is most dangerous when you have more players than they have defenders. 3v2, 2v1 — go immediately. 2v2 or less — wait for support.', example:'Count the numbers BEFORE you go. If you\'re outnumbered on the counter, slow down and wait. Rushing a 1v2 loses possession.' },
    { icon:'🏃', title:'Run in Behind, Not Toward the Ball', body:'On a counter, the best run is behind the defensive line — not back toward the ball. Run into the space behind defenders while they\'re still pressing forward.', example:'The sprint in behind forces a defender to turn and chase. That\'s much harder than facing the ball. Get behind them fast.' },
  ],

  ta9: [ // High line vs deep block
    { icon:'🏟️', title:'High Line = Compress and Press', body:'A high defensive line pushes up toward the halfway line — compressing the game, supporting pressing, and catching attackers offside. Risky if beaten in behind.', example:'City under Guardiola defend with a very high line. It squeezes the pitch but needs fast, confident centre-backs who can read the game.' },
    { icon:'🏰', title:'Deep Block = Hard to Break', body:'A deep defensive block sits in two compact lines near your own penalty area. Hard to break down but requires discipline. Every player must hold their position.', example:'Atletico Madrid beat City and Liverpool with deep blocks. Organisation and belief are more important than individual quality here.' },
    { icon:'⚖️', title:'Which to Choose?', body:'High line works when you have fast, intelligent defenders and a pressing team in front. Deep block works when you want to absorb and counter. Choose based on the opponent and your personnel.', example:'The Gaffer says: know your team\'s strengths. Play the game that suits YOUR players, not the one that looks good on paper.' },
  ],

  ta10: [ // Man marking vs zonal
    { icon:'🎯', title:'Man Marking — Follow Your Player', body:'In man-to-man marking, each defender is responsible for a specific attacker — they go wherever that attacker goes. Simple responsibility, but it can create gaps elsewhere.', example:'At set pieces, defenders might be assigned specific attackers. "You\'ve got number 9. Wherever he goes, you go." Clear. Simple.' },
    { icon:'📐', title:'Zonal Marking — Guard Your Zone', body:'In zonal marking, defenders guard an area of the pitch rather than a specific player. Anyone who enters your zone is your responsibility. Less personal, more positional.', example:'At corners, zonal defenders stand in specific spots. Any attacker who enters their zone is their challenge. They don\'t follow players around.' },
    { icon:'🤔', title:'Both Have Weaknesses', body:'Man marking can be exploited by clever runs that drag defenders out of position. Zonal marking can be beaten by late runs that arrive just as the ball does. Most teams mix both.', example:'The debate between man and zonal is never settled because both work and both have weaknesses. Good teams adapt to the opposition.' },
  ],

  // ── WINGER ───────────────────────────────────────────────

  w1: [ // Crossing
    { icon:'🌐', title:'Deliver to the Danger Zone', body:'The most dangerous crossing area is between the six-yard box and the penalty spot. Cross to this area and you give attackers the best chance of scoring.', example:'Cut it back to the penalty spot, swing it to the back post, or drive it low across the six-yard box. These are the three best cross types.' },
    { icon:'🕐', title:'Time Your Run to the Byline', body:'Don\'t try to cross from halfway up the wing — get to the byline first. From there, the goalkeeper can\'t come out, defenders are turning, and attackers are running in.', example:'Trent Alexander-Arnold is deadly because he gets low and delivers from the byline — the angle makes every cross dangerous.' },
    { icon:'👀', title:'Pick Out the Runner, Not the Space', body:'Before you cross, check who\'s making the best run. One runner might be in perfect position but completely unmarked. Find them, not just the general box area.', example:'The best assist is when you pick out exactly the right runner at exactly the right moment. One look before you cross changes everything.' },
  ],

  w2: [ // 1v1
    { icon:'💨', title:'Commit the Defender First', body:'Don\'t try to go past a defender from 10 yards away. Get closer — 2-3 yards — and make them commit to a direction. THEN go the other way.', example:'Slow down as you approach, then accelerate. The slow-down makes the defender plant their feet. Once they\'re planted, go!' },
    { icon:'🔄', title:'Use Both Feet to Stay Unpredictable', body:'A winger who only goes one way is easy to defend. If you can go either direction with either foot, the defender has to guess. They can\'t show you one way.', example:'Neymar is lethal because he can go right or left with both feet. Defenders have to respect both options — that indecision is your advantage.' },
    { icon:'🎭', title:'The Body Feint Is Your Best Friend', body:'Drop your shoulder hard one way. The defender\'s brain tells their body to follow. But go the other way. By the time their brain realises, you\'re gone.', example:'The shoulder drop takes less than 0.3 seconds. That\'s faster than a defender can recover once they\'ve gone the wrong way.' },
  ],

  // ── FULL-BACK ────────────────────────────────────────────

  fb1: [ // Attacking duties
    { icon:'⚡', title:'The Modern Full-Back Attacks', body:'Modern football expects full-backs to push forward and create attacking opportunities — overlapping with wingers, making crosses, even shooting. You\'re not just a defender anymore.', example:'Trent Alexander-Arnold has more assists than most midfielders. Full-backs who attack are one of modern football\'s biggest weapons.' },
    { icon:'🔄', title:'Overlap or Underlap', body:'An overlap = running outside the winger into the wide area. An underlap = running inside the winger through the centre. Both create different problems for defenders.', example:'Overlap: "I\'m in space on the outside, cross it!" Underlap: "I\'m in the box, lay it inside!" Read which gap is open.' },
    { icon:'⚖️', title:'Know When NOT to Go Forward', body:'The best attacking full-backs know when to stay back. If your team loses the ball while you\'re forward, the opposition has a 2v1 on your side. Read the situation first.', example:'Before overlapping, check: where\'s my winger? Where\'s the cover? If you go and you get caught, it\'s a direct goal threat. Be smart.' },
  ],

  fb2: [ // Defensive duties
    { icon:'🛡️', title:'Your Primary Job Is Defending', body:'No matter how far forward you go, defending is your core job. When the team loses the ball, you need to get back FAST and stop attacks down your side.', example:'The best attacking full-backs are brilliant defensively too. It\'s not one or the other — you need to be both.' },
    { icon:'1️⃣', title:'Don\'t Get Beat One-on-One', body:'As a full-back, if a winger beats you 1v1, it creates an immediate chance on goal. Don\'t dive in — stay on your feet, show them outside (away from goal), and wait for support.', example:'Show the winger toward the corner flag — away from goal. Even if they get past you, they\'re in a less dangerous position.' },
    { icon:'📢', title:'Communicate With Your Centre-Back', body:'Full-back and centre-back need to be in constant communication — talking about who marks who, when to push up, when to hold. You\'re a partnership.', example:'Before every corner and free kick, agree with your centre-back: who takes who? Don\'t assume. TALK.' },
  ],
};

// ══════════════════════════════════════════════════════════════
//  COACH SAYS — mid-quiz Gaffer tips
//  One per topic, shown every 3 correct answers
// ══════════════════════════════════════════════════════════════

var COACH_SAYS = {
  Fundamentals: [
    "The Gaffer says: technical skills are built through repetition. 1,000 touches a day changes everything! 🔁",
    "Every pro you've ever watched spent thousands of hours on basics. The boring stuff makes the brilliant stuff possible.",
    "Don't rush — slow practice creates fast players. Get the technique right first, then add pace.",
    "The Gaffer's rule: if you can't do it in training, you can't do it in a game. Practice like you play!",
  ],
  Tactics: [
    "The Gaffer says: tactics only work if everyone knows their role. Communication is the most underrated skill in football.",
    "Football is 90% played off the ball. What you do when you DON'T have it is what good players do differently.",
    "The Gaffer's tip: watch the space, not the ball. Space is where football happens.",
    "Good teams train tactics until they're automatic. Then they don't have to think — they just play.",
  ],
  Striker: [
    "The Gaffer says: strikers who don't score can still be the best player on the pitch. Movement and link play matter as much as goals.",
    "A striker who works hard without the ball makes everyone else's job easier. Selfless running = team goals.",
    "The Gaffer's secret: the best strikers never stop moving — even if they know they won't get the ball. The run itself creates space.",
  ],
  Midfielder: [
    "The Gaffer says: midfielders control the game. When a midfielder plays well, the whole team plays well. The engine room wins matches.",
    "The best midfielders are always available — never hiding, always offering an option, always communicating.",
    "The Gaffer's tip: if you're not sure what to do, pass to a player facing forward. Forward-facing = time and options.",
  ],
  Defender: [
    "The Gaffer says: defenders who talk are defenders who win. Organise your team — it's your job!",
    "Patience is the defender's superpower. Rushing in is exciting but staying on your feet wins duels.",
    "The Gaffer's secret: the best centre-backs read the striker's movement before the ball arrives. Anticipate — don't react.",
  ],
  Goalkeeper: [
    "The Gaffer says: goalkeepers who command their area — talking, claiming, organising — prevent more goals than their reflexes do.",
    "Every save starts with positioning. Get in the right place and the save becomes easy.",
    "The Gaffer's tip: a goalkeeper who communicates clearly gives the whole team confidence. Your voice is your best asset.",
  ],
  Rules: [
    "The Gaffer says: knowing the laws better than your opponent is a real advantage. Use the rules — don't just play around them.",
    "Referees are human. Knowing the laws means you can respectfully explain your case. Arguing without knowledge achieves nothing.",
    "Fun fact: the offside law has been changed 8 times since 1863. The current version has been in place since 1925.",
  ],
  default: [
    "The Gaffer says: football is simple. It's the simple things done brilliantly that win games. ⚽",
    "Hard work beats talent when talent doesn't work hard. Keep going! 💪",
    "The Gaffer's tip: your biggest improvement will come from the thing you practice most that others ignore.",
    "Every question you get right is one more thing locked in your football brain. Keep building! 🧠",
    "The Gaffer says: the players who review their mistakes are the ones who stop making them.",
  ],
};

function getCoachSays(category) {
  var pool = COACH_SAYS[category] || COACH_SAYS.default;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ══════════════════════════════════════════════════════════════
//  TIP CARD MODAL — shows before each lesson
// ══════════════════════════════════════════════════════════════

var _tipCallback = null;
var _tipIndex    = 0;
var _tipCards    = [];

function showTipCards(chapterId, levelNum, onComplete) {
  var tips = CHAPTER_TIPS[chapterId];

  // If no tips for this chapter, just proceed
  if (!tips || tips.length === 0) {
    if (typeof onComplete === 'function') onComplete();
    return;
  }

  _tipCallback = onComplete;
  _tipIndex    = 0;
  _tipCards    = tips;

  var existing = document.getElementById('tip-card-overlay');
  if (existing) existing.remove();

  renderTipCard();
}

function renderTipCard() {
  var existing = document.getElementById('tip-card-overlay');
  if (existing) existing.remove();

  var tip   = _tipCards[_tipIndex];
  var total = _tipCards.length;
  var isLast = _tipIndex >= total - 1;

  var overlay = document.createElement('div');
  overlay.id = 'tip-card-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:300;display:flex;flex-direction:column;' +
    'align-items:center;justify-content:flex-end;padding:1rem;background:rgba(0,0,0,.85);' +
    'backdrop-filter:blur(12px);';

  // Progress dots
  var dotsHtml = '';
  for (var i = 0; i < total; i++) {
    dotsHtml += '<div style="width:' + (i === _tipIndex ? '24px' : '8px') + ';height:8px;border-radius:99px;' +
      'background:' + (i === _tipIndex ? '#b8ff57' : 'rgba(255,255,255,.2)') + ';transition:all .3s;"></div>';
  }

  overlay.innerHTML =
    // Skip button
    '<button onclick="skipTips()" style="position:absolute;top:1.2rem;right:1.2rem;background:rgba(255,255,255,.08);' +
    'border:1px solid rgba(255,255,255,.12);color:rgba(240,244,255,.4);font-family:\'DM Sans\',sans-serif;' +
    'font-size:.78rem;font-weight:600;padding:.35rem .85rem;border-radius:99px;cursor:pointer;">Skip</button>' +

    // Card
    '<div style="width:100%;max-width:420px;background:#0a1425;border:1px solid var(--b2);' +
    'border-radius:24px 24px 20px 20px;overflow:hidden;animation:tipSlide .35s cubic-bezier(.34,1.2,.64,1) both;">' +

      // Header with Gaffer
      '<div style="background:linear-gradient(135deg,rgba(184,255,87,.08),rgba(94,223,255,.05));' +
      'padding:1.5rem 1.5rem 1rem;text-align:center;">' +
        '<div style="font-size:3.2rem;filter:drop-shadow(0 0 16px #b8ff57);animation:gafferBob 2.5s ease-in-out infinite;line-height:1;margin-bottom:.2rem;">🧠</div>' +
        '<div style="font-size:1.1rem;filter:drop-shadow(0 0 8px #5edfff);">👔</div>' +
        '<div style="font-size:.68rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;' +
        'color:var(--lime);margin-top:.5rem;">THE GAFFER SAYS</div>' +
      '</div>' +

      // Content
      '<div style="padding:1.2rem 1.5rem;">' +
        '<div style="font-size:2.2rem;text-align:center;margin-bottom:.65rem;">' + tip.icon + '</div>' +
        '<h3 style="font-family:\'Bebas Neue\',sans-serif;font-size:1.55rem;line-height:1;' +
        'text-align:center;margin-bottom:.75rem;color:var(--t1);">' + tip.title + '</h3>' +
        '<p style="font-size:.9rem;line-height:1.65;color:rgba(240,244,255,.7);text-align:center;' +
        'margin-bottom:.85rem;">' + tip.body + '</p>' +
        '<div style="background:rgba(184,255,87,.06);border:1px solid rgba(184,255,87,.15);' +
        'border-radius:12px;padding:.75rem .9rem;">' +
          '<div style="font-size:.62rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;' +
          'color:var(--lime);margin-bottom:.3rem;">⚽ EXAMPLE</div>' +
          '<div style="font-size:.82rem;color:rgba(240,244,255,.6);line-height:1.55;">' + tip.example + '</div>' +
        '</div>' +
      '</div>' +

      // Footer
      '<div style="padding:.75rem 1.5rem 1.4rem;">' +
        '<div style="display:flex;justify-content:center;gap:.4rem;margin-bottom:.85rem;">' + dotsHtml + '</div>' +
        '<button onclick="nextTip()" style="width:100%;padding:.95rem;border:none;border-radius:13px;' +
        'background:' + (isLast ? 'linear-gradient(135deg,#b8ff57,#5edfff)' : 'var(--s2)') + ';' +
        'color:' + (isLast ? '#000' : 'var(--t1)') + ';font-family:\'DM Sans\',sans-serif;font-weight:900;' +
        'font-size:.95rem;cursor:pointer;border:' + (isLast ? 'none' : '1px solid var(--b2)') + ';">' +
        (isLast ? "Let's Go! ⚽" : 'Next Tip →') + '</button>' +
      '</div>' +
    '</div>';

  document.body.appendChild(overlay);

  // Inject tip animations
  if (!document.getElementById('tip-anims')) {
    var s = document.createElement('style'); s.id = 'tip-anims';
    s.textContent =
      '@keyframes tipSlide{from{transform:translateY(80px);opacity:0}to{transform:translateY(0);opacity:1}}' +
      '@keyframes gafferBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}';
    document.head.appendChild(s);
  }
}

window.nextTip = function() {
  _tipIndex++;
  if (_tipIndex >= _tipCards.length) {
    var overlay = document.getElementById('tip-card-overlay');
    if (overlay) overlay.remove();
    if (typeof _tipCallback === 'function') { var cb = _tipCallback; _tipCallback = null; cb(); }
  } else {
    renderTipCard();
  }
};

window.skipTips = function() {
  var overlay = document.getElementById('tip-card-overlay');
  if (overlay) overlay.remove();
  if (typeof _tipCallback === 'function') { var cb = _tipCallback; _tipCallback = null; cb(); }
};

// ══════════════════════════════════════════════════════════════
//  GAFFER REACTION — shown after each answer
// ══════════════════════════════════════════════════════════════

function getGafferReaction(correct) {
  var pool = correct ? GAFFER.correct : GAFFER.wrong;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ══════════════════════════════════════════════════════════════
//  COACH SAYS POPUP — shown every 3 correct answers mid-quiz
// ══════════════════════════════════════════════════════════════

function maybeShowCoachSays(score, category) {
  if (score > 0 && score % 3 === 0) {
    showCoachSaysPopup(category);
  }
}

function showCoachSaysPopup(category) {
  var existing = document.getElementById('coach-says-popup');
  if (existing) existing.remove();

  var msg = getCoachSays(category);
  var div = document.createElement('div');
  div.id = 'coach-says-popup';
  div.style.cssText = 'position:fixed;bottom:100px;left:50%;transform:translateX(-50%);z-index:400;' +
    'width:calc(100% - 2rem);max-width:380px;background:#0a1425;border:1px solid rgba(184,255,87,.25);' +
    'border-radius:16px;padding:.85rem 1rem;display:flex;align-items:flex-start;gap:.75rem;' +
    'animation:coachPop .4s cubic-bezier(.34,1.2,.64,1) both;box-shadow:0 8px 32px rgba(0,0,0,.5);';
  div.innerHTML =
    '<div style="font-size:1.8rem;flex-shrink:0;filter:drop-shadow(0 0 8px #b8ff57);">🧠</div>' +
    '<div>' +
      '<div style="font-size:.6rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--lime);margin-bottom:.25rem;">THE GAFFER</div>' +
      '<div style="font-size:.82rem;line-height:1.5;color:rgba(240,244,255,.8);">' + msg + '</div>' +
    '</div>';
  document.body.appendChild(div);

  // Inject anim if needed
  if (!document.getElementById('coach-anim')) {
    var s = document.createElement('style'); s.id = 'coach-anim';
    s.textContent = '@keyframes coachPop{from{transform:translateX(-50%) translateY(20px);opacity:0}to{transform:translateX(-50%) translateY(0);opacity:1}}';
    document.head.appendChild(s);
  }

  setTimeout(function() {
    if (div.parentNode) {
      div.style.transition = 'opacity .4s, transform .4s';
      div.style.opacity = '0';
      div.style.transform = 'translateX(-50%) translateY(10px)';
      setTimeout(function() { if (div.parentNode) div.remove(); }, 400);
    }
  }, 3000);
}

// ══════════════════════════════════════════════════════════════
//  FUT-STYLE PACK OPENING
// ══════════════════════════════════════════════════════════════

var RARITY_CONFIG = {
  common:    { label:'Common',    color:'#94a3b8', glow:'rgba(148,163,184,.4)', shimmer:'rgba(148,163,184,.6)',  stars:1 },
  uncommon:  { label:'Uncommon',  color:'#4ade80', glow:'rgba(74,222,128,.4)',  shimmer:'rgba(74,222,128,.6)',   stars:2 },
  rare:      { label:'Rare',      color:'#60a5fa', glow:'rgba(96,165,250,.5)',  shimmer:'rgba(96,165,250,.7)',   stars:3 },
  epic:      { label:'Epic',      color:'#c084fc', glow:'rgba(192,132,252,.5)', shimmer:'rgba(192,132,252,.7)',  stars:4 },
  legendary: { label:'Legendary', color:'#fbbf24', glow:'rgba(251,191,36,.6)',  shimmer:'rgba(251,191,36,.8)',   stars:5 },
};

function openFUTPack(prize, onCollect) {
  var existing = document.getElementById('fut-pack-overlay');
  if (existing) existing.remove();

  var rc = RARITY_CONFIG[prize.rarity] || RARITY_CONFIG.common;

  var overlay = document.createElement('div');
  overlay.id = 'fut-pack-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:500;display:flex;align-items:center;' +
    'justify-content:center;background:#000;overflow:hidden;';

  overlay.innerHTML =
    // Background glow
    '<div id="pack-bg-glow" style="position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,' +
    rc.glow + ',transparent 65%);opacity:0;transition:opacity .6s;pointer-events:none;"></div>' +

    // Flash overlay
    '<div id="pack-flash" style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .15s;"></div>' +

    // Pack container
    '<div id="pack-container" style="display:flex;flex-direction:column;align-items:center;justify-content:center;' +
    'width:100%;height:100%;position:relative;z-index:1;">' +

      // Tap instruction
      '<div id="pack-instruction" style="position:absolute;bottom:3rem;font-size:.85rem;font-weight:700;' +
      'color:rgba(255,255,255,.4);letter-spacing:.1em;text-transform:uppercase;animation:packPulse 1.5s ease-in-out infinite;">' +
      'TAP TO OPEN</div>' +

      // The pack
      '<div id="the-pack" onclick="revealFUTPack()" style="cursor:pointer;display:flex;flex-direction:column;' +
      'align-items:center;gap:.5rem;animation:packShake 2s ease-in-out infinite;">' +
        '<div style="font-size:5rem;filter:drop-shadow(0 0 30px ' + rc.glow + ');">📦</div>' +
        '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.8rem;color:' + rc.color + ';' +
        'text-shadow:0 0 20px ' + rc.glow + ';">' + rc.label.toUpperCase() + ' PACK</div>' +
        '<div style="font-size:.72rem;color:rgba(255,255,255,.3);font-weight:600;letter-spacing:.08em;">' +
        'FOOTY BRAIN</div>' +
      '</div>' +
    '</div>' +

    // Card reveal (hidden initially)
    '<div id="card-reveal" style="position:absolute;inset:0;display:none;align-items:center;' +
    'justify-content:center;flex-direction:column;">' +

      // Shimmer background
      '<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,' +
      rc.glow + ',transparent 60%);"></div>' +

      // The card
      '<div id="fut-card" style="position:relative;width:220px;border-radius:16px;overflow:hidden;' +
      'box-shadow:0 0 40px ' + rc.glow + ',0 20px 60px rgba(0,0,0,.8);' +
      'animation:cardReveal .6s cubic-bezier(.34,1.2,.64,1) both;">' +

        // Card background
        '<div style="background:linear-gradient(160deg,#0a1425,#050810);padding:1.5rem 1.2rem;' +
        'text-align:center;position:relative;overflow:hidden;">' +

          // Shimmer effect
          '<div style="position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,' +
          rc.shimmer + ' 50%,transparent 65%);animation:cardShimmer 2s linear infinite;pointer-events:none;"></div>' +

          // Rarity bar
          '<div style="background:' + rc.color + ';padding:.25rem .75rem;border-radius:99px;' +
          'font-size:.58rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#000;' +
          'display:inline-block;margin-bottom:1rem;">' + rc.label + '</div>' +

          // Stars
          '<div style="font-size:.85rem;margin-bottom:.5rem;">' +
          '★'.repeat(rc.stars) + '<span style="opacity:.2;">' + '★'.repeat(5 - rc.stars) + '</span></div>' +

          // Item emoji
          '<div style="font-size:3.2rem;margin-bottom:.5rem;filter:drop-shadow(0 0 12px ' + rc.glow + ');">' +
          (prize.emoji || '🎴') + '</div>' +

          // Item name
          '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.3rem;line-height:1.1;' +
          'color:#fff;margin-bottom:.3rem;">' + (prize.name || 'Prize') + '</div>' +

          // Item desc
          '<div style="font-size:.7rem;color:rgba(255,255,255,.45);line-height:1.4;">' +
          (prize.desc || prize.fact || prize.catchphrase || '') + '</div>' +

          // Rarity tag
          '<div style="margin-top:.75rem;padding:.2rem .65rem;border-radius:99px;display:inline-block;' +
          'background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);' +
          'font-size:.6rem;font-weight:700;color:' + rc.color + ';letter-spacing:.08em;">' +
          rc.label.toUpperCase() + '</div>' +

        '</div>' +
      '</div>' +

      // Collect button
      '<button id="collect-btn" onclick="collectFUTPrize()" style="margin-top:1.8rem;padding:.85rem 2.5rem;' +
      'border:none;border-radius:13px;background:linear-gradient(135deg,' + rc.color + ',#fff);' +
      'color:#000;font-family:\'DM Sans\',sans-serif;font-weight:900;font-size:1rem;cursor:pointer;' +
      'animation:cardReveal .6s .4s cubic-bezier(.34,1.2,.64,1) both;opacity:0;' +
      'box-shadow:0 4px 20px ' + rc.glow + ';">Collect! ✨</button>' +

    '</div>';

  document.body.appendChild(overlay);
  window._futPrize = prize;
  window._futOnCollect = onCollect;

  // Glow in
  setTimeout(function() {
    var glow = document.getElementById('pack-bg-glow');
    if (glow) glow.style.opacity = '1';
  }, 100);

  // Inject FUT animations
  if (!document.getElementById('fut-anims')) {
    var s = document.createElement('style'); s.id = 'fut-anims';
    s.textContent =
      '@keyframes packShake{0%,100%{transform:rotate(0deg) scale(1)}10%{transform:rotate(-2deg) scale(1.02)}20%{transform:rotate(2deg) scale(1.02)}30%{transform:rotate(-1deg)}40%{transform:rotate(1deg)}50%{transform:rotate(0deg) scale(1.03)}60%{transform:rotate(-1deg)}70%{transform:rotate(1deg)}80%,90%{transform:rotate(0deg) scale(1)}}' +
      '@keyframes packPulse{0%,100%{opacity:.4}50%{opacity:.9}}' +
      '@keyframes cardReveal{from{transform:scale(.3) translateY(60px) rotateY(90deg);opacity:0}to{transform:scale(1) translateY(0) rotateY(0deg);opacity:1}}' +
      '@keyframes cardShimmer{0%{transform:translateX(-100%) skewX(-15deg)}100%{transform:translateX(300%) skewX(-15deg)}}' +
      '@keyframes flashIn{0%{opacity:0}50%{opacity:1}100%{opacity:0}}';
    document.head.appendChild(s);
  }
}

window.revealFUTPack = function() {
  var pack = document.getElementById('the-pack');
  var instr = document.getElementById('pack-instruction');
  var flash = document.getElementById('pack-flash');
  var reveal = document.getElementById('card-reveal');
  var collectBtn = document.getElementById('collect-btn');
  var rarity = window._futPrize ? window._futPrize.rarity : 'common';

  if (pack) pack.style.display = 'none';
  if (instr) instr.style.display = 'none';

  // Flash
  if (flash) {
    flash.style.opacity = '1';
    setTimeout(function() { flash.style.opacity = '0'; }, 150);
  }

  // Confetti for rare+
  if (['rare','epic','legendary'].includes(rarity)) {
    var colors = {
      rare:      ['#38bdf8','#5edfff','#fff'],
      epic:      ['#c084fc','#9b7fff','#e9d5ff'],
      legendary: ['#fbbf24','#f59e0b','#fff'],
    };
    if (typeof confetti !== 'undefined') {
      setTimeout(function() {
        confetti({ particleCount: rarity==='legendary'?200:rarity==='epic'?120:60, spread: rarity==='legendary'?100:70, origin:{y:.5}, colors: colors[rarity] });
      }, 300);
    }
  }

  // Show card
  setTimeout(function() {
    if (reveal) { reveal.style.display = 'flex'; }
    if (collectBtn) {
      setTimeout(function() {
        collectBtn.style.opacity = '1';
      }, 400);
    }
  }, 200);
};

window.collectFUTPrize = function() {
  var overlay = document.getElementById('fut-pack-overlay');
  if (overlay) overlay.remove();
  if (typeof window._futOnCollect === 'function') {
    window._futOnCollect(window._futPrize);
    window._futOnCollect = null;
  }
  window._futPrize = null;
};

// ══════════════════════════════════════════════════════════════
//  INTEGRATION — hook into quiz flow
//  Call these from core.js quiz engine
// ══════════════════════════════════════════════════════════════

// Call before starting a chapter level (after intro card)
window.startLevelWithTips = function(chapterId, levelNum, isLegendary) {
  var ch = typeof getChapterById === 'function' ? getChapterById(chapterId) : null;
  var cat = ch ? ch.cat : 'default';

  // First time seeing this level = show tips
  var firstTime = typeof hasSeenIntro === 'function' ? !hasSeenIntro(chapterId, levelNum) : true;

  if (firstTime && !isLegendary) {
    showTipCards(chapterId, levelNum, function() {
      if (typeof startChapterLevel === 'function') startChapterLevel(chapterId, levelNum, isLegendary);
    });
  } else {
    if (typeof startChapterLevel === 'function') startChapterLevel(chapterId, levelNum, isLegendary);
  }
};

// Call after every correct answer to maybe show Coach Says
window.checkCoachSays = function(score, category) {
  maybeShowCoachSays(score, category);
};

// Expose getGafferReaction globally for use in quiz feedback
window.getGafferReaction = getGafferReaction;

// Expose FUT pack opening globally
window.openFUTPack = openFUTPack;
