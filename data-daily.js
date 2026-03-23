// ============================================================
//  Footy Brain — data-daily.js
//  Daily Challenge Pool — 60 questions covering all topics
//  Date-seeded shuffle ensures a fresh set every calendar day.
//  CUSTOMISE: Add more questions to DAILY_POOL below.
// ============================================================

'use strict';

// ── 60-question daily pool ────────────────────────────────────
// Each object: { q, opts (array of 4), a (index of correct), exp, cat }
// CUSTOMISE: Add your own questions here. Keep the same format.
var DAILY_POOL = [

  // ── RULES & BASICS ──────────────────────────────────────────
  { cat:'Rules', q:'How many players are on the pitch per team?', a:3,
    opts:['9','10','12','11'],
    exp:'11 per side — a match can continue with as few as 7.' },

  { cat:'Rules', q:'A goal kick is awarded when…', a:0,
    opts:['The attacking team last touched the ball over the goal line',
          'The goalkeeper makes a save from open play',
          'The ball goes out for a throw-in near the penalty area',
          'A penalty kick is saved by the goalkeeper'],
    exp:'Goal kick: the attacking team last touched it before it crossed the goal line without a goal.' },

  { cat:'Rules', q:'You CANNOT be offside from which restart?', a:1,
    opts:['An open-play pass from your goalkeeper',
          'A corner kick, throw-in or goal kick',
          'A free kick taken inside your own half',
          'A penalty kick that rebounds into play'],
    exp:'Offside does not apply from corners, throw-ins or goal kicks — these are all dead-ball restarts.' },

  { cat:'Rules', q:'DOGSO stands for…', a:2,
    opts:['Deliberate Off-Side Goal-Scoring Offence',
          'Direct Or Goalward Shot Opportunity',
          'Denying an Obvious Goal-Scoring Opportunity',
          'Dangerous Or Gross Sporting Offence'],
    exp:'DOGSO is a red-card offence — denying a clear goalscoring chance by fouling the attacker.' },

  { cat:'Rules', q:'What does the referee signal when waving play on after a foul?', a:1,
    opts:['The foul is ignored and will not be reviewed',
          'Advantage — the fouled team keeps the ball so stopping would punish them',
          'The clock is being stopped for an injury assessment',
          'An indirect free kick will be given once the ball goes out of play'],
    exp:'Advantage lets the fouled team keep momentum. The referee can still card the fouler at the next stoppage.' },

  { cat:'Rules', q:'How long is each half of a standard football match?', a:2,
    opts:['30 minutes','40 minutes','45 minutes','60 minutes'],
    exp:'45 minutes per half plus stoppage time added by the referee.' },

  { cat:'Rules', q:'A handball is an offence when the arm is in…', a:0,
    opts:['An unnatural position that makes the body bigger OR the contact is deliberate',
          'Any position at all — contact with the arm is always a foul',
          'Only positions where the player is clearly trying to handle the ball',
          'An elevated position above shoulder height regardless of intent'],
    exp:'Context matters — the arm position and intent both factor in. An unnatural arm that makes the body bigger is handball even without deliberate intent.' },

  { cat:'Rules', q:'What is a "direct free kick"?', a:3,
    opts:['Any free kick taken quickly before the wall is set',
          'A free kick in your own half that must be played forward',
          'A free kick where a teammate must touch the ball first before a shot',
          'A free kick where the ball can go straight into goal without touching another player'],
    exp:'Direct free kicks score without needing a touch from a teammate — unlike indirect free kicks.' },

  // ── TACTICS ─────────────────────────────────────────────────
  { cat:'Tactics', q:'What does "pressing high" mean?', a:1,
    opts:['Pressing opponents deep in your own half',
          'Pressing opponents aggressively in their own half to win the ball high up the pitch',
          'Pressing only when the ball is played backward',
          'Pressing with your strikers but keeping midfielders and defenders back'],
    exp:'A high press wins the ball close to the opponent\'s goal — creating short scoring opportunities.' },

  { cat:'Tactics', q:'What is a "false 9"?', a:2,
    opts:['A centre-forward who only plays on the right side of the pitch',
          'A striker who avoids shooting to create chances for teammates',
          'A striker who drops deep into midfield, dragging defenders out of position and creating space in behind',
          'A winger who cuts inside to play as a central midfielder'],
    exp:'Guardiola perfected the false 9 — when Messi dropped deep, the defensive line had to choose: follow him (leave gaps) or let him receive freely in midfield.' },

  { cat:'Tactics', q:'What does a "double pivot" provide?', a:0,
    opts:['Two defensive midfielders who screen the back four and provide double cover in central areas',
          'Two wingers who play very wide to stretch the opposition defence',
          'Two strikers operating as a partnership in a 4-4-2 formation',
          'A pair of full-backs who both overlap simultaneously on attacking moves'],
    exp:'The double pivot gives the back four protection and creates two reliable passing options in the centre — the foundation of controlled possession.' },

  { cat:'Tactics', q:'What does "width" do for an attacking team?', a:3,
    opts:['It makes the pitch seem smaller so possession is easier to keep',
          'It allows the full-backs to push forward without defensive risk',
          'It ensures wingers can cross from deep positions into the box',
          'It stretches the defence sideways, opening gaps centrally for midfielders and strikers'],
    exp:'Width pins defenders wide — freeing the central zones for combinations through the middle.' },

  { cat:'Tactics', q:'What is "gegenpressing"?', a:1,
    opts:['A slow, patient style of pressing used by deep defensive teams',
          'Immediate counter-pressing the instant you lose the ball, when the opponent is disorganised',
          'Pressing only in your own half to protect the defensive block',
          'A type of press reserved for the final 15 minutes when protecting a lead'],
    exp:'Klopp\'s Gegenpressing exploits the transition moment — when possession changes, both teams are out of shape. Winning it back within 5 seconds is the goal.' },

  { cat:'Tactics', q:'In a 4-2-3-1, what do the two holding midfielders primarily provide?', a:2,
    opts:['The two main creators who link midfield to the attack',
          'Wide options who support the full-backs in defensive transitions',
          'A protective screen in front of the back four plus two reliable distribution options',
          'Two strikers who press high from the start position in front of the striker'],
    exp:'The double pivot in a 4-2-3-1 shields the defence and circulates the ball — freeing the three attacking midfielders to be creative.' },

  { cat:'Tactics', q:'What is a "press trigger"?', a:3,
    opts:['The whistle that signals to start pressing high after a goal kick',
          'A verbal cue from the manager that tells the team to begin pressing immediately',
          'The moment a yellow-carded player receives the ball, signalling they will not risk another foul',
          'A pre-agreed situation — a heavy touch, back-pass under pressure — that signals the whole team to press simultaneously'],
    exp:'Press triggers make pressing organised and coordinated. One player going while others don\'t is worse than not pressing at all.' },

  { cat:'Tactics', q:'What does PPDA measure in football analytics?', a:0,
    opts:['Passes Permitted per Defensive Action — lower = more intense pressing',
          'Points Per Draw Away — a measure of a team\'s performance in away draws',
          'Passes Per Defensive Area — how many passes a team makes in their own half',
          'Player Performance Data Analysis — an overall rating system for individual players'],
    exp:'A team with PPDA of 6 presses far more intensely than one with PPDA of 14 — they allow only 6 opposition passes before making a defensive action.' },

  { cat:'Tactics', q:'What is a "half-space" in football?', a:1,
    opts:['The area directly in front of the goalkeeper between the six-yard box and penalty spot',
          'The zone between the winger and centre-forward — diagonally dangerous and hardest to defend',
          'The centre-circle area used by central midfielders to control the tempo of a game',
          'The space behind the full-back that wingers attack in a 1v1 situation'],
    exp:'The half-space is the most dangerous attacking zone. Players receiving here can shoot, play through-balls or combine — forcing defenders to cover multiple threats simultaneously.' },

  // ── TECHNIQUE ───────────────────────────────────────────────
  { cat:'Technique', q:'What is a "directional first touch"?', a:2,
    opts:['A touch that deliberately slows the ball down to buy time under pressure',
          'Any first touch made with the weaker foot to develop two-footedness',
          'A first touch that moves the ball into space for the next action before defenders can close',
          'The first touch made with the instep to change the ball\'s pace and direction'],
    exp:'Elite players weaponise their first touch — it eliminates a second touch and creates space that didn\'t exist before the ball arrived.' },

  { cat:'Technique', q:'What does "jockeying" mean in defending?', a:0,
    opts:['Delaying the attacker — staying goalside, balanced and patient without committing to a tackle',
          'Sprinting at the attacker at full pace to close them down as fast as possible',
          'Retreating into the penalty area to prevent any run in behind',
          'Pressing aggressively from behind to force an error or a back-pass'],
    exp:'Jockeying is patience — low, side-on, on your toes. You\'re waiting for the attacker to make a mistake rather than gambling on a tackle.' },

  { cat:'Technique', q:'For maximum power in a driven shot, which surface of the foot do you use?', a:3,
    opts:['The inside of the foot — maximises accuracy and control',
          'The toe — concentrates force into one point for maximum impact',
          'The outside — creates natural swerve and pace simultaneously',
          'The laces (instep) — the largest firm surface on the boot'],
    exp:'Striking with the laces creates a clean, powerful contact. The foot must be locked and the ankle firm — a loose ankle wastes energy and sends the ball off-target.' },

  { cat:'Technique', q:'What is a "step-over" designed to do?', a:1,
    opts:['Protect the ball by shielding it with the body during a defensive 1v1',
          'Shift the defender\'s body weight to the wrong side before you burst past them in the other direction',
          'Create backspin on the ball to make a cross dip in front of the goalkeeper',
          'Signal to a teammate that a one-two combination is about to happen'],
    exp:'Timing is everything — the step-over works when executed just as the defender\'s weight commits to one side. Cristiano Ronaldo\'s step-overs were timed precisely to the defender\'s shift.' },

  { cat:'Technique', q:'What is "shielding the ball" in football?', a:2,
    opts:['Blocking the goalkeeper\'s view before a free kick is taken',
          'Pressing with your body to slow an opposition attacker down',
          'Using your body as a legal barrier between the defender and the ball',
          'Covering the ball with both feet during a throw-in situation'],
    exp:'Shielding lets you retain possession under pressure — your body legally blocks access to the ball. Key: keep the ball on the far foot and stay wide to maximise your barrier.' },

  { cat:'Technique', q:'What does it mean to "cushion" a pass?', a:0,
    opts:['Withdrawing the receiving surface slightly on contact to absorb the ball\'s pace',
          'Using the chest to control the ball when it arrives at head height',
          'Slowing your run deliberately so the ball arrives at a slower pace',
          'Using the outside of the boot to slow a through-ball in the channel'],
    exp:'Cushioning — withdrawing the foot on contact — kills the ball\'s pace and sets it perfectly for the next action. A firm surface produces a bounce; a cushioned surface produces control.' },

  // ── HISTORY & ICONS ─────────────────────────────────────────
  { cat:'History', q:'Who won the World Cup as both a player and a manager?', a:1,
    opts:['Pelé','Franz Beckenbauer','Johan Cruyff','Zinedine Zidane'],
    exp:'Beckenbauer won the 1974 World Cup as captain of West Germany and the 1990 World Cup as manager — the only person to achieve both.' },

  { cat:'History', q:'Which club developed "Total Football" in the 1970s?', a:3,
    opts:['Bayern Munich','Liverpool FC','FC Barcelona','Ajax Amsterdam'],
    exp:'Ajax under Rinus Michels and Johan Cruyff created Total Football — a system where every player could play every position, requiring supreme technical quality and intelligence.' },

  { cat:'History', q:'How many World Cups has Brazil won?', a:0,
    opts:['5','4','3','6'],
    exp:'Brazil leads all nations with five World Cup titles: 1958, 1962, 1970, 1994 and 2002.' },

  { cat:'History', q:'What was significant about Hungary beating England 6-3 at Wembley in 1953?', a:2,
    opts:['It was the first ever football match played under floodlights at Wembley',
          'It was the first World Cup qualifier ever played on English soil',
          'It was England\'s first ever home defeat to non-British opposition — ending the myth of English superiority',
          'It was the first match where a referee used a yellow card as a formal caution'],
    exp:'Hungary\'s tactical superiority — especially the false 9 of Nandor Hidegkuti — was so complete it changed football thinking globally overnight.' },

  { cat:'History', q:'What is the "Cruyff Turn"?', a:1,
    opts:['A full-body rotation used to generate power in a driven shot from the edge of the box',
          'Faking to pass or cross, then dragging the ball behind the standing leg and turning 180 degrees away',
          'A defensive technique for covering a runner in behind while watching the ball',
          'A set-piece routine where the ball is played behind the standing player into space'],
    exp:'Cruyff unveiled it at the 1974 World Cup against Sweden — Jan Olsson was the first victim. It has been taught in football academies worldwide ever since.' },

  { cat:'History', q:'In which year was the Premier League founded?', a:2,
    opts:['1985','1988','1992','1996'],
    exp:'The Premier League launched in August 1992 after the First Division clubs broke away from the Football League.' },

  // ── ANALYTICS & MODERN FOOTBALL ─────────────────────────────
  { cat:'Analytics', q:'What does "Expected Goals (xG)" measure?', a:2,
    opts:['The total number of shots on target a team produces per match',
          'A player\'s historical goal-scoring record adjusted for competition level',
          'The statistical probability that a specific shot results in a goal, based on position, angle and assist type',
          'The number of goals a team is expected to concede based on their defensive record'],
    exp:'xG tells you whether a team deserved to score more or fewer goals than they did. Over a season, teams\' results tend to converge toward their xG.' },

  { cat:'Analytics', q:'What does a team\'s PPDA of 5.0 tell you compared to one with 14.0?', a:0,
    opts:['The first team presses extremely aggressively — allowing only 5 passes before a defensive action vs 14',
          'The first team scores significantly more goals per game from open play',
          'The first team has far better individual defenders who concede fewer shots',
          'The first team plays a much slower, more patient style of football'],
    exp:'PPDA is a direct intensity comparison — 5.0 is elite-level pressing. Liverpool under Klopp regularly posted PPDA below 7.' },

  { cat:'Analytics', q:'A progressive pass is best defined as…', a:3,
    opts:['Any pass played at pace into the final third of the opposition\'s half',
          'A pass that is played first-time without controlling the ball first',
          'A long diagonal pass designed to switch play to the opposite side of the pitch',
          'A pass that significantly advances the ball toward the opponent\'s goal — genuine forward intent, not sideways recycling'],
    exp:'Progressive passing separates teams that genuinely threaten from those that simply move the ball. It measures attacking intent rather than possession volume.' },

  // ── POSITIONS & ROLES ────────────────────────────────────────
  { cat:'Positions', q:'What does a "box-to-box midfielder" contribute?', a:0,
    opts:['Full contribution in both penalty areas — equal attacking intent and defensive work-rate throughout',
          'A central midfielder who concentrates primarily on attacking and leaves defensive work to others',
          'A midfielder who stays close to the defensive line and rarely ventures forward',
          'A player who covers the space between the two central midfielders without advancing'],
    exp:'Box-to-box midfielders are the engine of the team. Gerrard, Lampard, Vieira — all defined by their ability to contribute fully at both ends of the pitch.' },

  { cat:'Positions', q:'What does a "pivot" (holding midfielder) primarily do?', a:2,
    opts:['A wide midfielder who cuts inside to link play between the wingers and central striker',
          'An attacking midfielder who drops deep to receive from the goalkeeper under pressure',
          'A defensive midfielder who screens the back four, breaks up play and distributes calmly under pressure',
          'A centre-forward who drops into midfield to create overloads against a high defensive line'],
    exp:'The pivot protects the back four and distributes — Busquets, Casemiro, Fernandinho. The best pivots look simple but their positioning eliminates danger before it develops.' },

  { cat:'Positions', q:'What is a "blindside run" in attacking play?', a:1,
    opts:['Sprinting flat out in behind the last defender along the touchline',
          'Making a run where the defender cannot see you without turning — arriving in their blind spot',
          'A diagonal cut from the flank across the face of goal toward the back post',
          'Running directly at the opposition goalkeeper to narrow their angle on a through-ball'],
    exp:'Blindside runs exploit the defender\'s field of vision — you arrive in the space they can\'t see without turning. The moment they turn to track you, space opens elsewhere.' },

  { cat:'Positions', q:'What does "hold-up play" mean for a striker?', a:3,
    opts:['Deliberately running slowly to preserve energy for the most important moments in the final third',
          'Staying as close to the defensive line as possible to remain in an offside position as a trap',
          'Shooting from range early in a match to force the goalkeeper into early action',
          'Receiving with back to goal, shielding under pressure and linking play for arriving teammates'],
    exp:'Hold-up play turns a lone striker into the team\'s pivot — buying time for teammates to advance and creating the platform for attacking moves.' },

  { cat:'Positions', q:'What is "cover shadowing" in defensive play?', a:0,
    opts:['Positioning your body to block the passing lane to a specific opponent without marking them directly',
          'Following the nearest attacker wherever they run regardless of where the ball is on the pitch',
          'Dropping deeper than your defensive line to cover the space in behind against long balls',
          'Moving to the near post to cover the most likely finishing zone during a corner kick'],
    exp:'Cover shadowing removes a player from the game without engaging them — you\'re blocking the passing lane, not the player. It reduces options without the risk of being beaten 1v1.' },

  { cat:'Positions', q:'When should a goalkeeper "narrow the angle"?', a:2,
    opts:['When a cross is played in from a wide position to make it harder to head toward goal',
          'When taking a goal kick to increase accuracy on long distributions',
          'When an attacker is through on goal — coming off the line reduces the visible target',
          'When organising the defensive wall for a direct free kick within shooting range'],
    exp:'Moving off your line toward the attacker makes the visible goal much smaller. The closer you advance, the less goal the attacker can see — at the right distance, they\'re almost forced into one corner.' },

  // ── MENTAL GAME ─────────────────────────────────────────────
  { cat:'Mental', q:'What is "composure" in football?', a:1,
    opts:['The ability to run faster than opponents in the final 15 minutes despite fatigue',
          'Staying calm and executing good decisions and technique even in high-pressure moments',
          'A technique for controlling breathing during penalty kicks before striking the ball',
          'The physical quality that allows a player to maintain their sprint speed late in a game'],
    exp:'Composure is trainable — the more pressure situations you expose yourself to in training, the calmer you become in matches. It\'s a skill, not a personality trait.' },

  { cat:'Mental', q:'What is a "reset routine" used for in elite sport?', a:3,
    opts:['A weekly recovery programme combining ice baths, massage and nutrition after matches',
          'A tactical re-briefing session held at half-time to adjust the game plan',
          'A warm-up sequence each player performs identically before every match',
          'A personal ritual used after a mistake to mentally separate the error from the next action'],
    exp:'Nadal\'s pre-serve ritual, goalkeepers touching the post — these are reset routines. They create a mental gap between the mistake and the next moment, preventing errors from cascading.' },

  { cat:'Mental', q:'What is "intrinsic motivation" in football?', a:2,
    opts:['The natural physical advantage a player has from their genetics and body type',
          'Motivation driven by external rewards — money, trophies, praise from coaches',
          'Being driven from within — love of the game, desire to improve and personal goals',
          'The competitive instinct triggered by facing stronger opposition'],
    exp:'Intrinsically motivated players train when no one is watching and push themselves without external pressure. They consistently outlast and outwork those motivated only by external rewards.' },

  { cat:'Mental', q:'What does "playing with freedom" mean?', a:0,
    opts:['Performing without fear of failure — expressing yourself and making decisions instinctively without hesitation',
          'Playing without tactical instructions and relying on individual creativity and improvisation',
          'A style of play where dribbling and individual skill are prioritised over teamwork',
          'Playing without physical restraint — full-blooded challenges and aggressive pressing'],
    exp:'Playing with freedom is the mental state where training becomes automatic — decisions happen before conscious thought. Fear of failure is the handbrake. Remove it and potential flows.' },

  // ── FITNESS ─────────────────────────────────────────────────
  { cat:'Fitness', q:'What type of fitness is most important for football?', a:1,
    opts:['Pure endurance — the ability to maintain a steady pace for 90 minutes without slowing down',
          'Repeated sprint ability — sprinting, recovering quickly, and sprinting again throughout the match',
          'Maximum strength — the ability to produce peak power in a single explosive effort',
          'Flexibility — a wide range of motion that prevents injury during turning and stretching actions'],
    exp:'Elite footballers sprint 50-80 times per match over short distances. The ability to recover between those sprints — not just sprint once — is the defining fitness quality.' },

  { cat:'Fitness', q:'The most important recovery window after a match is…', a:3,
    opts:['The night after the match — deep sleep is when muscle repair peaks',
          '24 hours post-match when inflammation has subsided and the body begins rebuilding',
          '48 hours after the match once the muscles have fully cleared metabolic waste',
          'Within 30 minutes of the final whistle — carbohydrate and protein intake significantly speeds recovery'],
    exp:'The 30-minute window post-match is when glycogen replenishment and protein synthesis are most efficient. A protein shake and carbohydrates immediately after the game accelerates readiness for the next fixture.' },

  // ── FORMATIONS & SYSTEMS ─────────────────────────────────────
  { cat:'Tactics', q:'What is the key advantage of a 3-5-2 formation?', a:2,
    opts:['Three strikers give greater attacking threat and more varied finishing options',
          'The goalkeeper has better distribution options with three defenders close to receive',
          'Midfield overload through five central players plus defensive coverage from three centre-backs',
          'The formation automatically creates an offside trap because of the three-defender line'],
    exp:'Three CBs give security behind a midfield five that dominates central areas. Wing-backs provide width and attacking threat without sacrificing the defensive base.' },

  { cat:'Tactics', q:'In a 4-3-3, what is the primary role of the two wide forwards?', a:0,
    opts:['To stay wide and pin back opposition full-backs, creating central space for the striker and midfielders',
          'To drift inside and play as attacking midfielders in a narrowed shape',
          'To press from deep positions to help the defensive line when out of possession',
          'To play on the same side as the ball at all times to create overloads in wide areas'],
    exp:'Wide forwards in a 4-3-3 pin full-backs — if they hold width, the full-back must stay. This opens the central corridor and allows the striker and midfielders to operate with more space.' },

  // ── GOALKEEPER ───────────────────────────────────────────────
  { cat:'Goalkeeper', q:'What is a "sweeper-keeper"?', a:3,
    opts:['A goalkeeper who sweeps the pitch with a long mop after the match is finished',
          'A goalkeeper who stays on the goal line at all times to maximise shot-stopping area',
          'A goalkeeper who uses primarily their feet to distribute rather than throwing',
          'A goalkeeper who comes off their line proactively to deal with through-balls and act as a last defender'],
    exp:'The sweeper-keeper extends the defensive line — Neuer popularised it. They must read the game like an outfield player, being decisive when to come and when to hold.' },

  { cat:'Goalkeeper', q:'What is the correct ready position for a goalkeeper?', a:1,
    opts:['Standing tall with arms at sides, weight slightly on the back foot, eyes forward',
          'On toes with weight slightly forward, hands up and ready, knees slightly bent for balance',
          'Crouched very low with hands on knees, ready to dive to either corner',
          'One foot forward in a staggered stance with arms crossed at chest height'],
    exp:'The ready position allows explosive movement in any direction. On toes, slightly forward — never flat-footed. Hands up reduces reaction time on shots that require gloves.' },

  // ── SET PIECES ───────────────────────────────────────────────
  { cat:'Set Pieces', q:'What is "zonal marking" at corners?', a:0,
    opts:['Players defend a specific zone of space and attack any ball entering their area, rather than marking an individual',
          'Each defender is assigned to mark the nearest opposition player at the moment the corner is taken',
          'A goalkeeper-specific role where they command their entire penalty area during all dead-ball situations',
          'Only used by teams defending with a very low defensive block that rarely attacks corners'],
    exp:'Zonal marking means you own an area — you attack any ball that enters it. Man-marking follows a player; zonal marking holds a position. Both systems have strengths and weaknesses.' },

  { cat:'Set Pieces', q:'What is a "dummy run" at a set piece?', a:2,
    opts:['A poorly executed run that the opposing defender reads and intercepts easily',
          'A run made by a substitute warming up along the touchline near a set piece',
          'A deliberate decoy movement designed to drag a defender away from the actual target runner',
          'A run to the goalkeeper\'s near post to block their view of the incoming corner'],
    exp:'Dummy runs create organised chaos — the defender must decide to follow or hold. One defender following the decoy leaves the real runner free. Coordinated dummy runs are extremely difficult to defend.' },

  { cat:'Set Pieces', q:'What is an "inswinging" corner?', a:1,
    opts:['A corner that curves away from the goal — making it difficult for the goalkeeper to judge',
          'A corner with spin that curves toward the goal — creating uncertainty for both defenders and goalkeeper',
          'A corner played short to the nearest teammate to disrupt the zonal marking shape',
          'An illegal delivery that curves behind the goal line before entering the playing area'],
    exp:'Inswinging corners curve toward goal — the keeper must decide early whether to come or stay. Get that decision wrong and the ball swerves beyond them.' },

  // ── KNOWLEDGE CARDS ──────────────────────────────────────────
  { cat:'Trivia', q:'What xG does a penalty kick have?', a:2,
    opts:['0.95 — almost certain goal','0.88','0.76 — lower than you might think','0.65'],
    exp:'A penalty is only 0.76 xG — meaning top goalkeepers save roughly 1 in 4. The psychological pressure makes it feel like a certainty, but the statistics say otherwise.' },

  { cat:'Trivia', q:'What does "tiki-taka" primarily rely on?', a:0,
    opts:['Short passing, constant movement and high pressing to regain possession immediately when lost',
          'Long diagonal passes to exploit space behind a high defensive line',
          'Individual dribbling combined with fast vertical transitions on the counter-attack',
          'A deep defensive block combined with fast, direct counter-attacking football'],
    exp:'Tiki-taka — perfected by Guardiola\'s Barcelona — controls games through relentless short passing, pressing to regain the ball, and positional intelligence.' },

  { cat:'Trivia', q:'What is a "brace" in football?', a:3,
    opts:['A protective guard worn under socks to protect the shins from hard challenges',
          'A header that hits the crossbar and bounces onto the goal line without crossing it',
          'A tackle from behind that results in a direct free kick or penalty kick',
          'Two goals scored by the same player in a single match'],
    exp:'Score two goals in one match and you\'ve got a brace. Three is a hat-trick. Four is occasionally called a "poker" or "super hat-trick".' },

  { cat:'Trivia', q:'Who holds the record for most Premier League goals scored?', a:1,
    opts:['Frank Lampard','Alan Shearer','Wayne Rooney','Andrew Cole'],
    exp:'Alan Shearer scored 260 Premier League goals — a record that has stood since 2006 and is widely considered one of the most enduring records in English football.' },

  { cat:'Trivia', q:'What is the "offside trap"?', a:2,
    opts:['A defensive set piece routine where all five defenders sprint forward after a corner is cleared',
          'A rule that prevents a defender from deliberately moving forward to catch attackers offside',
          'A coordinated defensive move where all defenders step up simultaneously to catch attackers in an offside position',
          'A pressing trigger used only in the final 10 minutes to pin opponents in their own half'],
    exp:'The offside trap requires absolute coordination — every defender must step up at the exact same moment. One player out of sync and the trap is beaten. Atletico Madrid execute it better than almost any team.' },

  { cat:'Trivia', q:'What year was the offside law last significantly changed?', a:1,
    opts:['1895','1925','1938','1992'],
    exp:'In 1925, the number of defenders required between an attacker and the goal line was reduced from 3 to 2. This immediately caused goals to triple — from 1.6 to 3.7 per game on average.' },

  { cat:'Trivia', q:'Which country has won the most FIFA World Cups?', a:0,
    opts:['Brazil — 5 titles','Germany — 4 titles','Italy — 4 titles','Argentina — 3 titles'],
    exp:'Brazil leads with 5 World Cup victories: 1958, 1962, 1970, 1994 and 2002. Germany and Italy are joint second with 4 each.' },

  { cat:'Trivia', q:'What was so revolutionary about Hungary beating England 6-3 in 1953?', a:3,
    opts:['It was the first match played under floodlights at Wembley stadium',
          'It introduced the concept of using a sweeper behind the defensive line',
          'It led directly to the creation of the European Cup, later the Champions League',
          'England had never lost at home to non-British opposition — Hungary\'s tactical superiority ended that myth forever'],
    exp:'Hidegkuti\'s false 9 role and Hungary\'s fluid positional play was so advanced that England\'s players literally did not know who to mark. It changed how the world thought about football tactics.' },
];

// ── Day-seeded shuffle — fresh each calendar day ──────────────
// Returns count questions in a different order every day.
// Questions never repeat within the same day for any user.
function getDailyQuestions(count) {
  count = count || 10;
  var today = new Date().toDateString();

  // Check if we already computed today's set and it's still today
  try {
    var cached = JSON.parse(localStorage.getItem('fb_daily_pool') || 'null');
    if (cached && cached.date === today && Array.isArray(cached.pool) && cached.pool.length >= count) {
      return cached.pool.slice(0, count).map(shuffleQuestion);
    }
  } catch(e) {}

  // Day-seeded LCG shuffle for deterministic daily ordering
  var seed = 0;
  for (var i = 0; i < today.length; i++) {
    seed = (seed * 31 + today.charCodeAt(i)) | 0;
  }

  var pool = DAILY_POOL.slice();
  for (var j = pool.length - 1; j > 0; j--) {
    seed = (seed * 1664525 + 1013904223) | 0;
    var k = Math.abs(seed) % (j + 1);
    var tmp = pool[j]; pool[j] = pool[k]; pool[k] = tmp;
  }

  // Cache the daily ordering in localStorage
  try {
    localStorage.setItem('fb_daily_pool', JSON.stringify({ date: today, pool: pool }));
  } catch(e) {}

  return pool.slice(0, count).map(shuffleQuestion);
}

// ── Today's single featured daily question (for home screen) ──
function getTodaysFeaturedQuestion() {
  var qs = getDailyQuestions(1);
  return qs[0] || null;
}
