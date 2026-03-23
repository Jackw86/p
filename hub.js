// hub.js — Footy Brain Learning Hub (Pro feature)
// Training Academy: Masterclasses, Skill Labs, Tactical Board

'use strict';

// ══════════════════════════════════════════════════════════════
//  LESSON CONTENT
// ══════════════════════════════════════════════════════════════

var HUB_LESSONS = {
  tactics: {
    cat:'TACTICAL SCHOOL', title:'Tactical School', icon:'📐', color:'#00d4ff',
    cards:[
      { num:'1 of 5', icon:'📐', title:'What Is A Formation — And Why It Matters',
        body:'A formation is the tactical blueprint your team starts from. The numbers describe defenders, midfielders and forwards from back to front — the goalkeeper is never counted.\n\n4-3-3 means four defenders, three midfielders, three forwards. 4-2-3-1 means four defenders, two holding midfielders, three attacking midfielders and one striker. But here is the crucial point most players miss: the starting formation is just the map. The territory is what your team actually does with it.\n\nGuardiola\'s Man City line up as 4-3-3. In possession they become a 3-2-5 — both full-backs invert into midfield, a defender steps into a holding role, and three attackers plus two wide players occupy the front line. The formation on the team sheet and the shape on the pitch are often two completely different things.\n\nStep 1 to understanding tactics: stop watching the ball. Watch the shape. Where are the lines of players? How far apart? What spaces do they protect? What spaces do they leave? The formation creates both the weapon and the vulnerability.',
        key:{ label:'The Gaffer Says', text:'No formation beats another on paper. 4-3-3 can destroy 4-4-2 or get completely outplayed by it. Everything depends on the players, the instructions and the execution. The formation is the starting position. The game plan is what matters.' },
        ex:{ label:'Practical Exercise', text:'Watch 10 minutes of any professional match with the sound off. Count the defensive shape when the ball goes wide. How many players are between the ball and the goal? How far apart are the defensive and midfield lines? After 10 minutes you will see the game completely differently.' }},
      { num:'2 of 5', icon:'⚡', title:'The Pressing Trigger — How Elite Teams Win the Ball Back',
        body:'Random pressing wastes energy and creates gaps. Organised pressing wins games. The key difference is the press trigger — a specific, pre-agreed signal that tells every player on the pitch to press simultaneously.\n\nWithout a trigger, pressing becomes chaotic. One player chases, others hold, gaps open up, and the opponent plays through easily. With a trigger, every player reads the same situation and moves at the same instant. The press becomes a coordinated trap rather than an individual effort.\n\nCommon press triggers used by elite teams include: the goalkeeper receiving from a back-pass under pressure; a central defender turning with the ball facing their own goal; a sideways pass to a player who is facing away from goal; a heavy first touch that takes the ball more than two metres from a defender\'s feet. When any of these moments occur, the whole team simultaneously steps up, cuts off passing angles, and suffocates the opponent in their own half.\n\nKlopp\'s Liverpool drilled this so relentlessly that their PPDA — Passes Per Defensive Action — regularly fell below 7. That means opponents could string only 6 or 7 passes before Liverpool forced a defensive action. The opponent could not build from the back. The press destroyed their structure before the attack had even begun.\n\nTo use press triggers yourself: agree on two or three specific triggers with your team before the game. When you see one, call it with one word — "Press!" or "Now!" Everyone goes together. If anyone doesn\'t go, the press fails. If everyone goes, the press traps.',
        key:{ label:'Key Concept', text:'One player pressing alone wastes energy and creates space for the nearest opponent. Ten players pressing together — all moving simultaneously when the trigger fires — is a trap that removes every passing option at once. The collective movement is the weapon, not the individual chase.' },
        ex:{ label:'Watch This', text:'Next time you watch Liverpool, pick one press. The moment someone makes a backward pass under pressure, count how many Liverpool players move forward simultaneously. It will usually be five or six players moving within half a second. That is a trained, drilled trigger response. It looks instinctive. It is not.' }},
      { num:'3 of 5', icon:'🔀', title:'Width And Depth — The Two Dimensions of Attack',
        body:'Every attacking move is fundamentally trying to do one of two things: stretch the defensive shape so gaps open, or get players in behind the defensive line where goalscoring chances exist. Width and depth are the two tools that make this happen.\n\nWidth stretches the defence sideways. When your winger is pinned wide, the opposition full-back must cover them. That full-back can no longer help cover the centre. The centre-back cannot leave their central position to help the full-back. A genuine channel opens between them — and through that channel, your striker or attacking midfielder can operate with more space than they\'d have in a narrow system.\n\nDepth stretches the defence forward and backward. When your striker makes a run in behind the defensive line, the centre-backs must track it or give away a goalscoring chance. The moment centre-backs step up to track the run, space appears in front of them for a dropping midfielder. The moment they hold their line, the striker is free. The defence cannot simultaneously deal with the runner in behind and the player in front of them.\n\nElite teams use both dimensions simultaneously. Guardiola\'s teams keep the ball wide to pin full-backs, play runners in behind to stretch centre-backs, and use the half-spaces — the zone between the winger and centre-forward — to access the most dangerous finishing areas. The defence cannot protect all of this space at once.\n\nThe practical lesson: if you are playing in a narrow system, you will find central play crowded. If you have genuine width, you will find central play much more comfortable. Never sacrifice width unless you have a specific tactical reason to do so.',
        key:{ label:'The Gaffer Says', text:'When you play a wide pass to your winger, watch what happens to the opposition full-back — they must shift to cover. Now watch the central midfield. A gap has just opened. Your width on one side just created space on the other. This is why coaches tell wingers to stay wide. Not for the cross. For what the width creates elsewhere.' },
        ex:{ label:'Try This', text:'In your next game, when you have the ball in central areas, ask your winger to push as wide as possible — right to the touchline. Watch the space that opens up for your central midfielder or striker. Do not pass wide because it\'s safe. Pass wide because of the space it creates. Width is a weapon, not a comfort move.' }},
      { num:'4 of 5', icon:'🏰', title:'Defensive Shape — The Art of Collective Organisation',
        body:'The single biggest tactical misconception in grassroots football is that defending is an individual responsibility. In fact, effective defending is almost entirely a collective act. Every player moves relative to the ball — not relative to their personal attacker.\n\nThe fundamental principle is this: the defensive shape moves as one unit, like a sliding door. When the ball goes left, the entire team shifts left. The left-sided players press it, the central players fill the left-central zone, and the right-sided players shift centrally to cover the space vacated by the centre. When the ball goes right, the whole shape inverts. Nobody chases the ball as an individual. The shape responds to the ball\'s position.\n\nCompactness — keeping short distances between the defensive and midfield lines — is the specific quality that makes this work. Atletico Madrid under Diego Simeone maintain two lines of four that are rarely more than 8-10 metres apart vertically. This means a ball played between them travels barely three or four metres before a midfielder or defender can deal with it. The gap exists on the pitch, but it does not exist long enough to exploit.\n\nThe practical implication: the most common reason a defensive shape breaks down is one player chasing the ball individually while others hold their position. The individual chase creates space. The space gets exploited. The goal conceded has almost nothing to do with the individual who made the tackle — it resulted from the chase that opened the gap.\n\nTo develop defensive shape: in your next session, practice maintaining your horizontal line during sideways ball movement. Every player on the line shifts together. When the ball stops, the line holds. When the ball moves, the line moves. Two weeks of this and your defensive organisation will be unrecognisable.',
        key:{ label:'Key Concept', text:'Compact defending removes the space that attackers need. When your defensive and midfield lines are 8-10 metres apart, there is no room between them for the opponent to receive and turn. Force the ball wide by staying compact centrally. The touchline limits the attacker to one direction. Your shape limits everything else.' },
        ex:{ label:'Real Example', text:'Watch Atletico Madrid defending. Count the number of metres between their midfield and defensive lines. It is almost always under 10. Now watch how they shift laterally — every player moves simultaneously when the ball moves. No individual chases. No gaps appear. This collective movement looks simple but requires extraordinary concentration from every player for 90 minutes.' }},
      { num:'5 of 5', icon:'🧠', title:'Reading the Game — Football Intelligence',
        body:'Every football skill — passing, dribbling, shooting, defending — is made dramatically easier if it is preceded by excellent reading of the game. A player who reads correctly is in the right position before the ball arrives. They have already processed what they are going to do. By the time the ball reaches their feet, others are still reacting while they are already executing.\n\nThe mechanism is scanning. Research at the elite level has shown that the best midfielders — Xavi, De Bruyne, Busquets — scan the pitch with their eyes and body movement approximately five times per touch. Before the ball arrives, they already know who is pressing, who is free, what space is available, and what their next two or three actions will be. Decision-making has already happened. The touch is just execution.\n\nFor a young player developing game intelligence, the habit to build is this: every time a ball is played in your direction, look over both shoulders before it arrives. One scan left, one scan right. See who is there. See what space exists. Form a picture of the situation. By the time the ball reaches you, your brain already has an image of the pitch to work from. You make faster decisions with better information.\n\nThis is exactly why Andrea Pirlo appeared to have so much time despite not being particularly fast. He was never surprised. Every touch confirmed or updated a picture he had already formed. The reading happened before the touch. The touch was just the completion of a decision already made.\n\nFootball intelligence is trainable. It requires no physical gifts. It is simply the habit of looking early, processing quickly, and deciding before the ball arrives.',
        key:{ label:'The Gaffer Says', text:'Scan the pitch every 2-3 seconds. By the time the ball reaches you, you should already know exactly what you are doing. Great players are not faster than average players — they just make their decisions much earlier. Scanning gives you that time. Build the habit in training and it becomes automatic in matches.' },
        ex:{ label:'Pirlo\'s Secret', text:'Andrea Pirlo in his prime never looked hurried. Opponents pressing at full pace appeared to arrive too late. The reason is not physical. Pirlo had already processed the situation and moved the ball before they could close. He made the pass with his brain three seconds before he made it with his foot. That is reading the game at its highest level.' }},
    ]
  },
  mental: {
    cat:'MENTAL GAME', title:'Elite Mindset', icon:'🧠', color:'#9b7fff',
    cards:[
      { num:'1 of 4', icon:'💪', title:'Confidence Is A Skill — Not A Personality Trait',
        body:'The most damaging myth in youth football is that confidence is something you either have or you do not. Some players seem naturally confident; others seem to struggle. In reality, confidence is a skill — and like every skill, it is built through specific, repeatable practices.\n\nConfidence is constructed from three building blocks: preparation, recalled success, and physical signals. Preparation is the foundation. A player who has trained thoroughly, who knows their responsibilities, who has practised the specific skills they will need in the match — that player goes into the game with earned confidence rather than hoped-for confidence. Earned confidence is durable. Hoped-for confidence collapses under pressure.\n\nRecalled success is the mental practice that reinforces preparation. Before every game, elite athletes deliberately recall specific moments of excellent performance — not vague feelings of "playing well", but specific moments. A particular tackle. A specific pass under pressure. A goal. These recalled moments activate the same neural pathways in the brain as the actual performance. Research in sports psychology has demonstrated this repeatedly. Your brain does not perfectly distinguish between remembering an excellent performance and having one. Use this.\n\nPhysical signals matter more than people realise. Body language affects chemistry. A player who walks with their head up, shoulders back, and positive expression actually increases their cortisol regulation and testosterone — both of which affect performance. "Act as if" is not just motivational advice. It is neuroscience.',
        key:{ label:'The Gaffer Says', text:'Confidence follows competence. Do the work in training and confidence in matches becomes inevitable. Do not wait to feel confident before committing to the work — commit to the work and the confidence will follow it. This is the only direction the equation goes.' },
        ex:{ label:'Tonight\'s Exercise', text:'Before your next training session, close your eyes for two minutes and recall your single best football moment in as much sensory detail as you can. See the pitch, feel the ball, hear the sounds around you, feel what you felt physically. This is not self-delusion. This is neuroscience-backed mental preparation used by professionals at every level.' }},
      { num:'2 of 4', icon:'🎯', title:'Handling Mistakes — The Reset as a Performance Tool',
        body:'Every professional footballer makes mistakes in every single game they play. At the elite level, the Champions League final included, errors happen constantly. Miscontrolled balls, mistimed tackles, misplaced passes — the most technically gifted players on the planet make them regularly. The difference between good players and exceptional ones is not the absence of mistakes. It is the duration and depth of the emotional response to them.\n\nHolding onto a mistake — replaying it mentally, feeling frustration or embarrassment, dwelling on the error — creates a cognitive load that degrades performance on every subsequent action. You cannot be fully present to execute the next challenge if your attention is partially occupied by the previous failure. The mistake is physically in the past. But mentally, if you carry it, it exists in the present and contaminates it.\n\nThe reset is a specific tool for interrupting this process. Immediately after a mistake: take a single slow breath — not because breathing is magical, but because it briefly interrupts the rumination pattern. Say your reset word internally — "Go", "Next", or "Sharp" — something short and forward-directed. Then physically move. Movement is the psychological signal that the moment has ended and a new moment has begun.\n\nThe whole reset takes approximately two seconds. Elite players — Messi, Neuer, van Dijk — have personal reset rituals that are visible on camera if you look for them. A brief look down, a shake of the head, then immediate movement and full attention to what comes next. The mistake disappears from their consciousness within seconds. This is trainable.',
        key:{ label:'The Reset', text:'After every mistake in training, practise the reset: one breath, one forward word, immediate movement. Do not skip it. The more automatically you can execute the reset in training, the more available it will be in a match under pressure. Make it a habit until it is instinctive.' },
        ex:{ label:'Watch Messi', text:'In your next game watching professional football, count how many seconds Messi appears frustrated or distracted after losing the ball. You will almost always see the reset happen within three seconds. Then he is sprinting back, positioning intelligently, fully engaged. The capacity to reset is arguably more valuable than any technical skill.' }},
      { num:'3 of 4', icon:'🫁', title:'Pressure Into Power — Reframing the Nervous System',
        body:'"Pressure is a privilege." This phrase has become a cliché, but it contains a genuine insight worth understanding deeply. Pressure exists only because something matters. Only players who have worked hard enough, developed well enough, and been asked to perform in important moments feel it. The player with no pressure has not reached the stage where anything meaningful depends on their performance.\n\nThe physical sensation of pre-match nerves and pre-match excitement are physiologically identical. Your heart rate elevates. Your breathing becomes shallower. Adrenaline enters your bloodstream. Your awareness heightens. These are the same biological processes regardless of whether your brain labels the state as anxiety or excitement. The label you apply changes the psychological experience and changes the performance outcome.\n\nResearch by Harvard psychologist Alison Wood Brooks demonstrated that people who told themselves "I am excited" before a stressful performance consistently outperformed those who told themselves "I am calm" and dramatically outperformed those who focused on reducing their anxiety. Reframing — changing the mental label from "I am nervous" to "I am ready" — is not self-deception. It is using accurate information differently. You are not lying to yourself. The physiological state IS readiness. You are simply describing it correctly.\n\nThe players who consistently perform in big moments have typically developed a relationship with pressure over years of deliberate exposure. They have chosen the harder session when the easier one was available. They have taken the penalty in practice when they could have stepped aside. Repeated exposure desensitises the nervous system and builds the reference points that make pressure feel familiar rather than threatening.',
        key:{ label:'The Gaffer Says', text:'Nerves mean you care. Nerves mean something real is at stake. Nerves mean you are capable enough that your performance matters. These are all good things. The player with no nerves before a big match has either no investment in the outcome or has performed so many times that this feels routine. Either way, the nervous player who performs is called courageous. Courage is the most valuable quality in football.' },
        ex:{ label:'Trent Alexander-Arnold', text:'Before free kicks, Trent goes through the same physical ritual every time. Slow breath, deliberate squaring of the shoulders, a look at the target, step forward with absolute purpose. This physical sequence is his personal mechanism for converting nervous energy into focus. Build yours. Choose one specific physical sequence — a breath, a gesture, a word — that you repeat identically before every high-pressure moment. Over time, the ritual becomes the signal to your nervous system that you are ready.' }},
      { num:'4 of 4', icon:'🔮', title:'Visualisation — Training the Brain Without the Ball',
        body:'Visualisation is one of the most thoroughly researched and consistently validated performance tools in all of sport. The scientific basis is straightforward. When you vividly imagine performing a physical skill — making a tackle, striking a ball, threading a pass, saving a shot — your brain activates the same motor neurons that fire during actual physical execution. The movement is not identical, and visualisation does not replace physical practice. But it genuinely reinforces neural pathways, consolidates technique, and builds the mental image of successful execution.\n\nThe British cycling team, who went from international irrelevance to Olympic dominance in under ten years, incorporated visualisation into every athlete\'s daily routine. Every professional sports franchise in the United States mandates some form of mental rehearsal for athletes. The All Blacks rugby team, widely regarded as the most consistently successful sports team in history, use visualisation as a core preparation tool.\n\nFor visualisation to be effective, several conditions matter. It must be specific — not a vague general sense of playing well, but a specific moment. The free kick from 22 metres. The 1v1 with the goalkeeper. The aerial duel at the back post. It must be sensory — not just visual, but including sound, physical sensation, even the smell of the grass. The more sensory detail, the more effective the neural rehearsal. It must be positive — always see the successful execution, never the mistake. And it must be first-person — you are doing it, not watching yourself from outside.\n\nFive minutes of high-quality visualisation before a training session or match is the equivalent of additional mental repetitions of the skills you are about to perform. Over the course of a season, that is hundreds of additional mental reps. The compound effect is significant.',
        key:{ label:'Key Concept', text:'Visualisation works best when it is specific, sensory and first-person. Do not just see the goal — feel the contact of the boot with the ball, hear the net move, feel what you feel in your chest when it goes in. More sensory detail creates more powerful neural rehearsal. This is not mysticism. It is how the brain works. Use it.' },
        ex:{ label:'Tonight\'s Practice', text:'Tonight, before you sleep, spend five minutes visualising one specific moment from your next match. See it in first person. Include as much sensory detail as you can. Replay the successful execution five times. Do this for one week before every match and training session. Track whether your performance in that specific moment improves. It almost certainly will.' }},
    ]
  },
  position: {
    cat:'YOUR POSITION', title:'Striker Masterclass', icon:'⚡', color:'#c8ff00',
    cards:[
      { num:'1 of 5', icon:'⚡', title:'Movement Is Your Weapon — The Striker Who Never Stops',
        body:'The widespread misconception about the striker position is that finishing is the primary skill. It is not. The elite strikers — Firmino, Benzema, Lewandowski, van Nistelrooy — are primarily movement specialists. Their goals are the product of intelligent movement. The finishing is the final step. The movement is the entire journey.\n\nIntelligent striker movement does two things simultaneously. First, it creates chances directly — runs in behind, blind-side attacks, late arrivals into the box. Second, and less obviously, it creates chances for teammates by constantly occupying and disorganising defenders who cannot leave you unmarked but suffer every time they follow you.\n\nThe specific movements that separate elite strikers from average ones: the curved run — approaching in an arc to arrive at full pace with your body already facing the right direction; the double run — making one run to drag the defender, stopping, then immediately making a second run into the space just vacated; the pull-back — running across the defensive line to create a gap centrally for an arriving midfielder; and the blind-side run — positioning yourself in the defender\'s peripheral vision, arriving from an angle they cannot track without turning away from the ball.\n\nRoberto Firmino at Liverpool built an entire elite career on this principle. His goals-per-game record at Liverpool looks modest until you realise he created more goalscoring opportunities for Mane and Salah — through his movement, his pressing, his hold-up and his link play — than any other player in Klopp\'s system. His movement made the team function. The goals were the byproduct.',
        key:{ label:'The Gaffer Says', text:'You are not just running to get the ball. Every single run you make is doing something — creating space for a teammate, occupying a defender, disorganising the line. A striker who makes five intelligent runs and touches the ball once has done more for the team than one who makes one run and scores. Movement first. Goals follow movement.' },
        ex:{ label:'The Third Man Run', text:'Player A passes to B. The moment A releases the pass, you explode in behind. A\'s run created space, B occupies defenders while holding the ball, your run exploits the gap left by the defender following B. This third-man principle — where the first two players create the space for the third — is how the majority of elite striker chances are created. Practise it specifically in training. Agree the trigger. Move on the pass.' }},
      { num:'2 of 5', icon:'⏰', title:'Timing Your Run — The Art of the Perfectly Legal Goal',
        body:'Offside is the striker\'s constant companion — present in every run, constraining every decision. Understanding it deeply is not just about staying legal. It is about using the law as a weapon.\n\nThe offside rule states: you are in an offside position if any part of your body that can score or assist a goal is nearer to the opponent\'s goal line than both the ball and the second-to-last defender at the moment the pass is played. Not when you receive it. When it is played.\n\nThis creates the striker\'s essential timing challenge. Too early — you push beyond the last defender before the ball is played and get flagged. Too late — you start your run after the ball is already in flight and cannot reach the space in time. The perfect run starts at the precise millisecond the passer\'s boot connects with the ball. Not before. Not after.\n\nThe technical key: watch the passer\'s body, not the ball. The moment weight transfers to the kicking foot — which happens approximately 0.3 seconds before contact — is your trigger to move. By the time you are moving and the pass is played, you are onside and already running into space.\n\nThierry Henry was the absolute master of this. He would jog slowly alongside the last defender — close enough that the defender could monitor him easily, slow enough that the defender relaxed — for sometimes 20-30 seconds. Then, at the precise moment the passer\'s weight shifted, Henry exploded from a standing start. The defender, who had been monitoring a slow jog, was suddenly 3-4 metres behind a full sprint. The gap was created in one movement.',
        key:{ label:'Key Concept', text:'Watch the passer\'s body, not the ball. The weight transfer to the kicking foot is visible 0.3 seconds before contact. That is your trigger. Move on the weight transfer, not when you see the ball leave the foot. This half-second difference is the difference between a perfect run and being a fraction too late.' },
        ex:{ label:'Thierry Henry\'s Secret', text:'Henry\'s movement intelligence was extraordinary. He understood that defenders could track a jogging run without difficulty but could not react quickly enough to a sudden explosive start. So he jogged. He waited. He watched the passer. The instant the weight transferred — he was gone. By the time the defender\'s brain processed that Henry had accelerated, Henry was already receiving the ball in space. Learn this. Practise this in training. It is a skill.' }},
      { num:'3 of 5', icon:'🎯', title:'Finishing Under Pressure',
        body:'Most missed chances happen because strikers try to do too much. They\'re still deciding while the ball arrives.\n\nElite strikers simplify it: see the space, hit the space. One thought. One action.',
        key:{ label:'The Gaffer Says', text:'Pick your spot BEFORE the ball arrives. If you\'re still deciding when it reaches you — you\'ve already taken too long.' },
        ex:{ label:'Low and Across', text:'The most reliable finish: low, across the keeper, far corner. Hardest save, best angle. When in doubt — low and across.' }},
      { num:'4 of 5', icon:'💪', title:'Hold-Up Play',
        body:'When the ball reaches your feet under pressure, your job isn\'t to turn — it\'s to hold until help arrives.\n\nOne player holding up the ball gives four teammates time to run forward. That\'s as important as scoring.',
        key:{ label:'Key Technique', text:'Arms out for balance. Ball on your far foot. Body between them and the ball. Back foot solid, low centre of gravity. Hold.' },
        ex:{ label:'Harry Kane', text:'Kane holds for 2-3 seconds, looks over his shoulder constantly, and the moment a runner appears — first time ball. Simple looking. Incredibly hard to do.' }},
      { num:'5 of 5', icon:'🔥', title:'Pressing From The Front',
        body:'When your team loses the ball, you\'re the first line of defence. Your press doesn\'t just try to win the ball — it forces defenders into bad decisions.\n\nAngle your run to cut off the goalkeeper. Force them to play wide.',
        key:{ label:'The Gaffer Says', text:'You are the spark. When you sprint to press, your team follows. Your energy sets the tone for everyone behind you.' },
        ex:{ label:'Klopp\'s Liverpool', text:'Liverpool won the ball back in under 5 seconds on average. It started with Firmino pressing intelligently from the front — not fast, but clever.' }},
    ]
  },
  firsttouch: {
    cat:'SKILL LAB', title:'First Touch Lab', icon:'🦶', color:'#c8ff00',
    cards:[
      { num:'1 of 3', icon:'🦶', title:'What First Touch Actually Means',
        body:'First touch isn\'t just stopping the ball. It\'s using your first contact to set up the NEXT action — without needing a second touch to adjust.\n\nThe best first touch sends the ball exactly where you need it so the next action can happen immediately.',
        key:{ label:'The Gaffer Says', text:'Every touch should do two things: control the ball AND set you up for what\'s next. If you need a second touch to adjust position, the first wasn\'t good enough.' },
        ex:{ label:'Directional Touch', text:'Instead of stopping the ball at your feet, take it at 45 degrees — away from pressure, into space. One touch, already moving. That\'s a professional first touch.' }},
      { num:'2 of 3', icon:'📐', title:'Body Shape Sets Everything Up',
        body:'Before the ball arrives, position your body so you can see the most dangerous passing option. This is called an "open body position".\n\nFacing the ball directly, you see only the passer. Half-turned, you can see them AND the option ahead.',
        key:{ label:'Key Drill', text:'Every time a ball is played to you in training — ask: "Was I already in the right body shape BEFORE it arrived?" If no, reset and do it again.' },
        ex:{ label:'David Silva', text:'Silva was always "pre-set" — perfect body shape before the ball reached him. His first touch went exactly where he wanted, every single time.' }},
      { num:'3 of 3', icon:'⚡', title:'First Touch Under Pressure',
        body:'Anyone can take a good first touch when free. The real skill is taking a good one with a defender 2 metres away.\n\nThe key: move toward the ball to meet it early, before the defender can close you down.',
        key:{ label:'The Gaffer Says', text:'Meet the ball early, take it away from pressure in one movement. The defender expects you to wait. Moving early takes you away before they arrive.' },
        ex:{ label:'1,000 Touches A Day', text:'Xavi Hernandez did 1,000 ball touches every day from age 11. First touch drills, passing against a wall. His first touch became completely automatic.' }},
    ]
  },
  passing: {
    cat:'SKILL LAB', title:'Passing Masterclass', icon:'🎯', color:'#9b7fff',
    cards:[
      { num:'1 of 3', icon:'🎯', title:'Pass To Where They\'re Going',
        body:'Don\'t pass to where your teammate is standing — pass to where they\'re running to. Think ahead of the ball.\n\nIf your mate is sprinting right, play it into the space in front of them. They run onto it at full pace instead of having to stop.',
        key:{ label:'The Gaffer Says', text:'The best pass puts the receiver in a better position than before they received it. Not just to their feet — into their stride, into space.' },
        ex:{ label:'Kevin De Bruyne', text:'De Bruyne\'s passes seem to find teammates even when they haven\'t started running yet. He reads movement before it happens and delivers ahead of it.' }},
      { num:'2 of 3', icon:'🔒', title:'Lock Your Ankle',
        body:'When you pass, lock your ankle solid and use the inside of your foot. A floppy ankle means a wobbly pass. A locked ankle means a laser pass.\n\nThink of your foot like a cricket bat — flat, firm, and pointing at your target throughout the kick.',
        key:{ label:'Key Technique', text:'Point your toes slightly up to lock the ankle. The flat inside surface should face your target. Contact through the middle of the ball.' },
        ex:{ label:'In Training', text:'Pass against a wall at 5 metres. Locked ankle — clean return. Relaxed ankle — mis-hit. You\'ll feel the difference immediately.' }},
      { num:'3 of 3', icon:'👀', title:'Look Up Before You Pass',
        body:'The best passers scan the pitch BEFORE they receive the ball. By the time it arrives, they already know exactly where it\'s going.\n\nKnowing your next pass before the ball reaches you means you\'re never rushed.',
        key:{ label:'The Gaffer Says', text:'Your eyes are your most important passing tool. Players who scan constantly always have options. Players who watch the ball are always surprised.' },
        ex:{ label:'The Scan Count', text:'Kevin De Bruyne averages 3 looks up per touch. Xavi averaged 5. Set yourself a challenge: scan twice before every touch in training this week.' }},
    ]
  },
  shooting: {
    cat:'SKILL LAB', title:'Shooting Technique', icon:'💥', color:'#ff3366',
    cards:[
      { num:'1 of 3', icon:'💥', title:'Strike Through The Middle',
        body:'To hit a clean, powerful shot — make contact with your laces through the middle of the ball. Hit below the middle and it goes over the bar.\n\nImagine the ball has a bullseye in the centre. That\'s where your laces need to land.',
        key:{ label:'Key Technique', text:'Non-kicking foot beside the ball, pointing at target. Kicking foot locked at ankle, laces strike through the centre. Follow through toward target.' },
        ex:{ label:'Low = Goals', text:'A ball on target at 70% power beats a balloon over the bar every time. Technique first. Power comes with practice.' }},
      { num:'2 of 3', icon:'🎯', title:'Aim For The Corners',
        body:'Goalkeepers are trained to go to the middle first. Aim for the corners — bottom corners are hardest to reach and keep it on target.\n\nA placed shot into the corner at 70% power is much harder to save than a blasted shot down the middle.',
        key:{ label:'The Gaffer Says', text:'"Place, don\'t blast." Every professional striker will tell you the same thing. Placement beats power almost every time.' },
        ex:{ label:'Practice Drill', text:'Set up three cones in each bottom corner. Aim to knock them over. No cone = you\'re aiming too central. Train accuracy before you train power.' }},
      { num:'3 of 3', icon:'🧘', title:'Stay Calm In Front Of Goal',
        body:'Most missed chances happen because players rush. They see the goal and panic — kicking before they\'re ready, losing their technique.\n\nOne extra second of calm = one better decision. The goal isn\'t going anywhere.',
        key:{ label:'The Gaffer Says', text:'Slow your brain down when you\'re 1v1. Take one breath. Pick your spot. Trust your technique. The extra second feels like forever but it\'s nothing.' },
        ex:{ label:'Ronaldo\'s Penalty Routine', text:'Ronaldo takes exactly the same approach every penalty. Same run-up length, same pause, same target. Routine removes panic. Build yours.' }},
    ]
  },
};


// ── EXPANDED LESSON CONTENT ───────────────────────────────────

// Add all new lessons to HUB_LESSONS
var _NEW_LESSONS = {

  midfielder: {
    cat: "YOUR POSITION", title: "Midfielder Masterclass",
    cards: [
      { num: "1 of 5", icon: "🎯", title: "Own Every Zone",
        body: "The midfielder's job is to dominate the space between defence and attack. You must be comfortable receiving under pressure, playing forward quickly, and getting back to defend.\n\nYou are the engine of the team. When you're good, the whole team looks good.",
        key: { label: "The Gaffer Says", text: "A top midfielder must be able to do everything — pass, press, tackle, run, and read the game. Master one thing at a time, but never stop developing all of them." },
        ex: { label: "Kante's Secret", text: "N'Golo Kante averaged 3.5 ball recoveries per game at Leicester's title win. He wasn't the most technical player — but he was always in the right place. Positioning beats pace every time in midfield." }},
      { num: "2 of 5", icon: "👀", title: "Scan Before You Receive",
        body: "The single biggest habit separating good midfielders from great ones is scanning before the ball arrives. Check your shoulders, build a picture, decide before it reaches you.\n\nXavi scanned the pitch 5 times per touch on average. It's why he always had time.",
        key: { label: "Drill This", text: "In your next training session, every time the ball is coming to you, look over both shoulders before it arrives. Just once each side. Do it every single touch. Make it automatic." },
        ex: { label: "The Gerrard Rule", text: "Gerrard said the best advice he got: if you're looking for the ball, you're too late. Look away from it — see where you're going to play next. Find your next pass before you receive." }},
      { num: "3 of 5", icon: "💥", title: "Arriving Late into the Box",
        body: "The most dangerous midfielder is one who times runs into the box from deep. Defenders track forwards. They don't always pick up a midfielder arriving late.\n\nFrank Lampard scored 177 Premier League goals from midfield using exactly this principle.",
        key: { label: "The Gaffer Says", text: "Don't run into the box randomly. Time your run to arrive as the ball is being played in — not before. Arrive early and you get marked. Arrive at the right moment and you're free." },
        ex: { label: "Lampard's Timing", text: "Lampard averaged over 10 goals a season for Chelsea from central midfield. His secret wasn't pace — it was timing. He read where the ball was going and arrived as it got there." }},
      { num: "4 of 5", icon: "🔄", title: "Winning the Ball Back Immediately",
        body: "When you lose the ball in midfield, your first job is to win it back within 3-5 seconds. Don't wait for someone else. Sprint to the ball, press intelligently, cut off the easiest pass.\n\nIf you can't win it back in 5 seconds, drop into your defensive shape.",
        key: { label: "The 5-Second Rule", text: "Press within 5 seconds or drop. Every second after 5 that you press without winning the ball, you're pulling your team out of shape for nothing." },
        ex: { label: "Busquets", text: "Sergio Busquets was never the fastest. But his press recovery rate was extraordinary — he won 60% of contested balls within 5 seconds. His positioning meant the press was never more than 2-3 metres." }},
      { num: "5 of 5", icon: "⚡", title: "Dictating the Tempo",
        body: "A top midfielder doesn't just react to the game — they set the pace. When your team needs to slow down, circulate. When they need to accelerate, play vertical early.\n\nThis requires game awareness that only comes with experience — but you can start developing it now.",
        key: { label: "The Gaffer Says", text: "Look up before you receive. Count the defensive shape. Lots of players in position = circulate. Gaps in behind = play forward immediately. Read it, decide it, execute it." },
        ex: { label: "Pirlo's Gift", text: "Pirlo rarely sprinted. He made the game look slow because he always had two seconds of time — created by his positioning. When he played forward it was devastating because the slow tempo had lulled everyone." }}
    ]
  },

  winger: {
    cat: "YOUR POSITION", title: "Winger Masterclass",
    cards: [
      { num: "1 of 4", icon: "💨", title: "Width is Your Weapon",
        body: "Your job as a winger is to stretch the pitch. Stay wide to pin the full-back, but cut inside the moment a gap opens. If you drift central too early, you remove the width that creates space for others.",
        key: { label: "The Gaffer Says", text: "Pin the full-back wide. The moment their centre-back shifts to cover you, space opens centrally for your striker. Your width isn't just about your own chances — it creates chances for everyone." },
        ex: { label: "Saka at Arsenal", text: "Bukayo Saka averages more touches per game than any other Arsenal player. He stays wide to stretch, but his real danger is cutting inside onto his left foot at the right moment." }},
      { num: "2 of 4", icon: "🎯", title: "The Inverted Cut Inside",
        body: "If you're right-footed on the left wing, you can cut inside onto your stronger foot for a shot or through-ball. This movement, done at the right time, is almost impossible to defend.\n\nThe key: commit to going outside first. Make the defender lean the wrong way. Then cut.",
        key: { label: "Key Technique", text: "Show the defender the outside. Let them commit. The moment their weight shifts — cut inside. The half-second of hesitation as they recover is all you need." },
        ex: { label: "Salah's Move", text: "Salah does this on every single run from the right wing. The full-back knows it's coming. But because Salah is so consistent, by the time they react, he's already past them. Perfect execution beats tactical knowledge." }},
      { num: "3 of 4", icon: "🔄", title: "Tracking Back — The Modern Winger's Duty",
        body: "The days of the winger who only attacks are gone. Top managers expect wingers to be the first line of pressing and to track runs from full-backs when out of possession.\n\nIf you don't track back, you'll be substituted.",
        key: { label: "The Gaffer Says", text: "Pressing from the front as a winger isn't about sprinting after full-backs. It's about cutting off their passing angles. Position so the full-back can't pass inside. Force them backward." },
        ex: { label: "Klopp's Wingers", text: "Mane and Salah under Klopp pressed harder than almost any winger in Premier League history. Their attacking output was enabled by their defensive discipline — Klopp built the system around both." }},
      { num: "4 of 4", icon: "💥", title: "Delivering the Final Ball",
        body: "Everything wide is wasted if the final ball is wrong. The cross, cut-back or through-ball must be perfectly weighted.\n\nThe most underrated cross is the low driven cut-back to the edge of the box — it bypasses the goalkeeper and arrives at pace.",
        key: { label: "Training Focus", text: "Practise crossing from both feet every session. Train the low driven cross to the near post and the cut-back to the top of the box. These create the highest xG of any wide delivery." },
        ex: { label: "Trent Alexander-Arnold", text: "Trent has the most Premier League assists of any defender ever. His crossing is exceptional because he delivers from precisely the right position at precisely the right moment — not just swinging every ball in." }}
    ]
  },

  pressing: {
    cat: "TACTICS", title: "The Art of Pressing",
    cards: [
      { num: "1 of 4", icon: "🏃", title: "What Pressing Actually Is",
        body: "Pressing isn't just running hard at the player with the ball. It's a coordinated team action designed to force a mistake or win the ball in a dangerous area.\n\nBad pressing: chasing the ball and getting out of shape. Good pressing: coordinated traps that force predictable errors.",
        key: { label: "The Gaffer Says", text: "One player pressing alone achieves nothing except getting out of position. Pressing works when ALL players move together. Your press covers the most dangerous pass. Teammates cover the next most dangerous." },
        ex: { label: "Liverpool Under Klopp", text: "Klopp's Liverpool PPDA was regularly under 8 — opponents could only string 7-8 passes before Liverpool made a defensive action. This wasn't individual pressing — it was a system every player understood." }},
      { num: "2 of 4", icon: "🎯", title: "Press Triggers",
        body: "Elite teams don't press all the time — it would be exhausting. Instead they watch for specific 'press triggers' — moments when the opponent is vulnerable.\n\nCommon triggers: goalkeeper in possession, heavy first touch, backward pass under pressure, lateral pass to a player facing their own goal.",
        key: { label: "Key Concept", text: "The moment you see a trigger — go. Every player must recognise it simultaneously. The press only works if it's instant and coordinated. One player going while others don't follow means the press is beaten." },
        ex: { label: "Gegenpressing", text: "Klopp's Gegenpressing triggers on the moment of ball loss. In the 3-5 seconds immediately after losing possession, the opponent hasn't organised. That window is when the Gegenpressing works best." }},
      { num: "3 of 4", icon: "🔄", title: "Pressing Angles",
        body: "The direction of your press matters as much as the intensity. Angle your run to cut off the most dangerous passing option — force them toward the side line, toward their goalkeeper, or into a predictable area.\n\nThe side line is your extra defender.",
        key: { label: "The Gaffer Says", text: "Don't press directly at the ball. Press at an angle that removes the forward pass. If they can only play backwards or sideways, your team stays compact and the press stays organised." },
        ex: { label: "Atletico's Trap", text: "Simeone's press funnels opponents to one side where Atletico have positioned an overload. The opponent thinks they've escaped — but they've been herded into the trap. The escape was the plan." }},
      { num: "4 of 4", icon: "🛡️", title: "When NOT to Press",
        body: "The best pressing teams also know when to hold their shape. Pressing at the wrong time leaves gaps in behind. If you're winning comfortably, pressing intensity should drop.\n\nSmart pressing means choosing your moments.",
        key: { label: "The Gaffer Says", text: "When you're 2-0 up in the 80th minute, don't press from the front. Drop into a mid-block. Let them have the ball in their own half. The risk of giving away a goal through an over-extended press outweighs the benefit." },
        ex: { label: "Guardiola's Management", text: "Manchester City press with extreme intensity for 65-70 minutes, then deliberately shift to a mid-block if winning. This is planned — not fatigue. The tactical discipline to change intensity mid-match is as important as the press itself." }}
    ]
  },

  fitness: {
    cat: "FITNESS", title: "Fitness and Conditioning",
    cards: [
      { num: "1 of 4", icon: "🏃", title: "What Football Fitness Actually Means",
        body: "Football fitness isn't the same as running fitness. You need repeated sprint ability — the capacity to sprint, recover, and sprint again — throughout 90 minutes.\n\nA marathon runner has better endurance than any footballer. But they couldn't last 20 minutes in a Premier League game.",
        key: { label: "The Gaffer Says", text: "Football is about intensity, not volume. 20 sprints of 30 metres with full recovery is more relevant than a 5km run. Train the way the game actually demands — short, explosive, repeated." },
        ex: { label: "The 20-metre Sprint", text: "Research shows elite footballers rarely sprint more than 30 metres in a single run — but they do it 50-80 times per game. Training your ability to recover between short sprints is the most football-specific fitness work you can do." }},
      { num: "2 of 4", icon: "💪", title: "Strength for Footballers",
        body: "You don't need to look like a bodybuilder. You need functional strength — the ability to hold off defenders, win aerial duels, and maintain balance when challenged.\n\nSquats, deadlifts and single-leg exercises build the strength footballers need.",
        key: { label: "Key Exercises", text: "Single-leg squats — builds balance and leg strength for 1v1s. Nordic curls — the most important hamstring injury prevention exercise. Hip thrusts — builds explosive power for sprinting and jumping." },
        ex: { label: "Ronaldo's Approach", text: "Cristiano Ronaldo has the lowest recorded body fat of any elite footballer — consistently 7% or below. His gym work isn't about size — it's about power-to-weight ratio. Every kilo of fat removed makes him faster and more explosive." }},
      { num: "3 of 4", icon: "🔄", title: "Recovery Between Matches",
        body: "Elite players who play Wednesday and Saturday must recover from one match and prepare for the next in 3 days. The recovery process is as important as the training.\n\nActive recovery, nutrition within 30 minutes of the final whistle, sleep, and massage are the four pillars.",
        key: { label: "The Gaffer Says", text: "The 30 minutes after a game are the most important recovery window. Your muscles need carbohydrates and protein. A protein shake and a banana immediately post-match accelerates recovery significantly for the next game." },
        ex: { label: "Congested Fixtures", text: "In the Champions League knockout phase, teams can play 3 matches in 10 days. Elite clubs rotate squad players to ensure everyone in the starting XI has had optimal recovery time. Recovery is strategy." }},
      { num: "4 of 4", icon: "😴", title: "Sleep — The Overlooked Superpower",
        body: "Sleep is the single most powerful performance and recovery tool available to any athlete. It's free, requires no equipment, and the benefits are extraordinary.\n\nOne night of poor sleep reduces reaction time by 20% and sprint speed by 8%.",
        key: { label: "The Gaffer Says", text: "9 hours is your target if you can manage it. Phone away 30 minutes before sleep — the blue light disrupts melatonin. Cool room, dark room, same sleep and wake time every day. These aren't optional extras. They're training." },
        ex: { label: "LeBron's Secret", text: "LeBron James sleeps 12 hours a night and credits it as his most important performance habit. He invests heavily in recovery. Sleep costs nothing. It's the highest-return habit available to any young athlete." }}
    ]
  },

  leadership: {
    cat: "MENTAL GAME", title: "Captain and Leadership",
    cards: [
      { num: "1 of 4", icon: "👑", title: "What Leadership Actually Looks Like",
        body: "Leadership in football isn't shouting at teammates or pointing fingers. The most respected leaders lead by example — their work rate, their attitude after setbacks, and their consistency in pressure moments sets the tone for everyone.\n\nThe armband is the symbol. The actions are the reality.",
        key: { label: "The Gaffer Says", text: "You don't need to be the best player to be the best leader. You need to be the most reliable. The one who never sulks, never switches off, always encourages. That kind of leadership is contagious." },
        ex: { label: "Gerrard's Effect", text: "Gerrard's teammates consistently said his pre-match energy was infectious. When Gerrard was fired up, the dressing room changed. Leaders regulate the emotional temperature of the group." }},
      { num: "2 of 4", icon: "🗣️", title: "Communication on the Pitch",
        body: "Elite defenders talk constantly — calling for the ball, warning teammates of runners, directing the press. Communication reduces mistakes because everyone knows what's happening.\n\nIf you're quiet on a pitch, you're not helping your team at maximum level.",
        key: { label: "What to Say", text: "Call names when you want the ball: John! Turn! or John! Man on! Warn of runners: Away! Away! on a back pass under pressure. Encourage constantly: Good press, keep going. One word is enough." },
        ex: { label: "John Terry", text: "Terry was famous for his constant talking. His teammates said you always knew exactly where he was and what he wanted. His communication meant Chelsea's defensive organisation was maintained even in chaos." }},
      { num: "3 of 4", icon: "💪", title: "Handling Difficult Moments",
        body: "How you respond when things go wrong defines you as a leader. Conceding a goal, making a mistake, being 2-0 down — these are the moments your team watches you.\n\nNever let them see you doubt.",
        key: { label: "The Gaffer Says", text: "After a mistake: reset immediately and visibly. Head up, deep breath, next action. Your teammates copy what they see. If you put your head down, they do too. If you reset and drive forward, they follow." },
        ex: { label: "Istanbul 2005", text: "Gerrard was 3-0 down to Milan at half-time. He went to his teammates and told them it was over only when the whistle blew. His conviction was the only thing between the team and psychological collapse." }},
      { num: "4 of 4", icon: "🏆", title: "Building Team Culture",
        body: "The best teams have a culture that exists regardless of who's playing. Standards, expectations, behaviours — set by leaders and maintained by the group.\n\nStart by setting the standard in the small things: punctuality, effort in training, encouraging the quiet teammate.",
        key: { label: "The Gaffer Says", text: "Culture eats tactics for breakfast. A team with average tactics and exceptional culture beats a team with brilliant tactics and poor culture almost every time. Be the person who builds the culture." },
        ex: { label: "Leicester City 2016", text: "Leicester's title win had a cultural foundation built by players like Huth, Morgan and Mahrez — not the most talented squad in the league. Their culture of belief and collective responsibility made the tactical system work." }}
    ]
  },

  legends: {
    cat: "FOOTBALL WORLD", title: "Legends of the Game",
    cards: [
      { num: "1 of 5", icon: "🐐", title: "What Makes a Legend?",
        body: "True football legends aren't defined only by trophies — though trophies matter. They're defined by moments that live permanently in the sport's memory. Goals, performances, comebacks that people still talk about decades later.\n\nLegends change how we think about what's possible.",
        key: { label: "The Gaffer Says", text: "Every era has its standard-setters — players who redefine what football can look like. After Cruyff, football thought differently. After Messi, football thought differently again. They expanded what the game could be." },
        ex: { label: "The Three Criteria", text: "Sport historians use three criteria for true legends: sustained excellence over many seasons, cultural impact on how the game is played, and moments of genius that existed outside the normal range of human performance." }},
      { num: "2 of 5", icon: "🇧🇷", title: "Pele — The First Global Icon",
        body: "Pele was the first footballer to become a global superstar. He won three World Cups, scored over a thousand career goals, and did it all with a joy and athleticism that captured television audiences worldwide for the first time.",
        key: { label: "Key Fact", text: "Pele is the only player to win three World Cups. He first won it aged 17 in 1958, scoring twice in the final. His ability at that age was simply unprecedented — and has never been matched since." },
        ex: { label: "The Overhead Kick", text: "Pele's bicycle kick in the 1970 World Cup is frequently cited as the greatest goal in history. The athleticism, the timing, the composure at a moment of maximum pressure — the definitive demonstration that football could be art." }},
      { num: "3 of 5", icon: "🇦🇷", title: "Maradona — Flawed Genius",
        body: "Diego Maradona is the most controversial legend in football — simultaneously the player who cheated with the Hand of God and scored the greatest goal in World Cup history in the same match against England in 1986.",
        key: { label: "The 1986 World Cup", text: "Maradona's 1986 World Cup performance is the greatest individual tournament performance in football history. Six goals, five assists, carrying a flawed Argentina squad to the title. He was not just the best player — he was the entire team." },
        ex: { label: "Goal of the Century", text: "Maradona's second goal against England — starting from his own half, beating five defenders and the goalkeeper — was voted the greatest goal in history in a 2002 poll. It simply should not have been possible." }},
      { num: "4 of 5", icon: "⭐", title: "Ronaldo vs Messi",
        body: "The Ronaldo vs Messi debate has defined football for 15 years. Two players of completely different types at the absolute summit simultaneously — which had never happened before and may never happen again.\n\nRonaldo: explosive, powerful, athletic, driven. Messi: fluid, instinctive, creative, natural.",
        key: { label: "The Gaffer Says", text: "The debate is ultimately unanswerable — they played in different systems, different styles. Both have 5-plus Ballon d'Or awards. Both won Champions Leagues. Both are the two greatest players in history. That's enough." },
        ex: { label: "What Makes Them Different", text: "Ronaldo is the supreme example of a player who maximised their natural gifts through relentless work. Messi is the supreme example of a player whose natural gifts were so extraordinary that coaching had to get out of the way." }},
      { num: "5 of 5", icon: "🌍", title: "The Legends Shaping Football Now",
        body: "Every generation produces players who push what's possible — Mbappe's speed and composure, Bellingham's all-round game, Vinicius Jr's dribbling under pressure. The legends of today are being created in matches happening right now.",
        key: { label: "The Gaffer Says", text: "Every time you watch a top player, choose one thing to focus on. Watch Rodri's positioning for 5 minutes. Watch Vinicius's movement before he receives for 10 minutes. Learn one thing per match. Over a season that's 38 deep lessons." },
        ex: { label: "Build Your Analysis Habit", text: "After every match you watch: identify who was the best player and why specifically. Identify one tactical pattern that created a chance. Identify one skill you could copy in training. This habit builds football intelligence faster than anything else." }}
    ]
  },

  analysis: {
    cat: "FOOTBALL WORLD", title: "Modern Football Analytics",
    cards: [
      { num: "1 of 4", icon: "📊", title: "Why Data Changed Football",
        body: "Football analytics went from curiosity to essential in about 10 years. Teams that ignored data fell behind. Teams that embraced it — Brentford, Liverpool, Brighton — punched dramatically above their budget.\n\nData doesn't replace football intelligence. It enhances it.",
        key: { label: "The Gaffer Says", text: "The best clubs use data to answer questions, not to create them. Data told Liverpool that Mane was seriously undervalued at Southampton. But human judgment decided he'd suit their system. Data and scouting together." },
        ex: { label: "Brentford's Model", text: "Brentford spent less on transfers than almost any other Premier League club but consistently recruited players who outperformed their price. Their analytics team identifies undervalued players whose xG numbers are better than their goals totals." }},
      { num: "2 of 4", icon: "⚽", title: "Expected Goals (xG) Explained",
        body: "xG measures the quality of a chance — how likely it is to be scored based on position, angle, assist type — on a scale of 0 to 1. A penalty is around 0.79. A shot from 35 metres is around 0.02.\n\nxG tells you whether a team deserved their result, not just what the result was.",
        key: { label: "Why It Matters", text: "A team that wins 1-0 but had 0.4 xG against their opponent's 2.1 xG didn't outperform the opposition — they outscored them. Over a season, teams revert toward their xG. It predicts future results better than actual results do." },
        ex: { label: "Brighton's xG", text: "Brighton under Graham Potter consistently generated xG numbers that predicted a top-half finish years before they achieved it. Clubs that bought their players cheaply got significant value because they could read Brighton's underlying data." }},
      { num: "3 of 4", icon: "🏃", title: "Pressing Metrics and Physical Data",
        body: "GPS tracking gives clubs extraordinary detail about physical performance. Distance covered, high-speed runs, accelerations — and the metric that's become most important: PPDA (Passes Per Defensive Action).\n\nLower PPDA means more intense pressing.",
        key: { label: "Key Metrics", text: "PPDA under 8: extremely intense press. 8-11: active pressing. 11 or above: passive. Liverpool under Klopp averaged 7.2. GPS data lets coaches see when a player is approaching their fatigue threshold before they break down." },
        ex: { label: "Monitoring Fatigue", text: "GPS data lets coaches make substitutions at 65 minutes based on data rather than 75 minutes based on observation. Identifying fatigue before it causes injury or a tactical collapse may prevent the decisive mistake." }},
      { num: "4 of 4", icon: "🔍", title: "Analytics in Recruitment",
        body: "The most powerful use of analytics in football is transfer recruitment. Statistical models identify undervalued players across hundreds of leagues simultaneously — something no scouting network can physically match.\n\nData identifies candidates. Scouts and coaches decide.",
        key: { label: "The Gaffer Says", text: "The question data asks in recruitment: is this player performing better than their environment suggests? A striker with 8 goals in a poor team might be creating 18 xG — they're a good striker being let down by teammates. Data reveals this." },
        ex: { label: "Van Dijk at Liverpool", text: "Virgil van Dijk was identified through data as an exceptional defensive performer years before Liverpool bought him. His aerial duel win rate, defensive positioning, ability to prevent shots — all elite. Data confirmed what scouts saw. 75 million became arguably the best centre-back of his generation." }}
    ]
  }

};

// Merge new lessons into HUB_LESSONS
Object.keys(_NEW_LESSONS).forEach(function(k) {
  HUB_LESSONS[k] = _NEW_LESSONS[k];
});

var HUB_LABS = [
  { key:'firsttouch', icon:'🦶', name:'First Touch', bg:'linear-gradient(135deg,#0d1a0d,#152a15)', lessons:3, progress:60 },
  { key:'passing',    icon:'🎯', name:'Passing',     bg:'linear-gradient(135deg,#0d0d1a,#151528)', lessons:3, progress:30 },
  { key:'shooting',   icon:'💥', name:'Shooting',    bg:'linear-gradient(135deg,#1a0d0d,#2a1515)', lessons:3, progress:0  },
  { key:'defending',  icon:'🛡️', name:'Defending',   bg:'linear-gradient(135deg,#0d1a1a,#152828)', lessons:3, progress:0  },
  { key:'dribbling',  icon:'💨', name:'Dribbling',   bg:'linear-gradient(135deg,#1a1a0d,#282815)', lessons:3, progress:80 },
  { key:'heading',    icon:'🏹', name:'Heading',     bg:'linear-gradient(135deg,#1a0d1a,#281528)', lessons:3, progress:0  },
];

var HUB_MASTERCLASSES = [
  // ── YOUR POSITION ─────────────────────────────
  { key:'position',   icon:'⚡', name:'Striker Masterclass',       cat:'Your Position',  color:'#c8ff00', bg:'linear-gradient(135deg,#1a2d0a,#0d1a0d)', lessons:8,  done:3 },
  { key:'midfielder', icon:'🎯', name:'Midfielder Masterclass',    cat:'Your Position',  color:'#c8ff00', bg:'linear-gradient(135deg,#1a2d0a,#0d1a0d)', lessons:7,  done:0 },
  { key:'winger',     icon:'💨', name:'Winger Masterclass',        cat:'Your Position',  color:'#c8ff00', bg:'linear-gradient(135deg,#1a2d0a,#0d1a0d)', lessons:7,  done:0 },
  { key:'defender',   icon:'🛡️', name:'Defender Masterclass',      cat:'Your Position',  color:'#c8ff00', bg:'linear-gradient(135deg,#1a2d0a,#0d1a0d)', lessons:7,  done:0 },
  { key:'goalkeeper', icon:'🧤', name:'Goalkeeper Masterclass',    cat:'Your Position',  color:'#c8ff00', bg:'linear-gradient(135deg,#1a2d0a,#0d1a0d)', lessons:6,  done:0 },

  // ── TACTICS ───────────────────────────────────
  { key:'tactics',    icon:'📐', name:'Tactical School',           cat:'Tactics',        color:'#00d4ff', bg:'linear-gradient(135deg,#0a1a2d,#0d0d1a)', lessons:8,  done:1 },
  { key:'pressing',   icon:'🏃', name:'The Art of Pressing',       cat:'Tactics',        color:'#00d4ff', bg:'linear-gradient(135deg,#0a1a2d,#0d0d1a)', lessons:6,  done:0 },
  { key:'possession', icon:'⚽', name:'Possession & Build-Up',     cat:'Tactics',        color:'#00d4ff', bg:'linear-gradient(135deg,#0a1a2d,#0d0d1a)', lessons:6,  done:0 },
  { key:'setpieces',  icon:'📐', name:'Set Piece Masterclass',      cat:'Tactics',        color:'#00d4ff', bg:'linear-gradient(135deg,#0a1a2d,#0d0d1a)', lessons:5,  done:0 },
  { key:'transitions',icon:'⚡', name:'Transitions & Counter',     cat:'Tactics',        color:'#00d4ff', bg:'linear-gradient(135deg,#0a1a2d,#0d0d1a)', lessons:5,  done:0 },

  // ── MENTAL GAME ───────────────────────────────
  { key:'mental',     icon:'🧠', name:'Elite Mindset',             cat:'Mental Game',    color:'#9b7fff', bg:'linear-gradient(135deg,#1a0d2d,#0d0d1a)', lessons:6,  done:0 },
  { key:'pressure',   icon:'💪', name:'Performing Under Pressure',  cat:'Mental Game',    color:'#9b7fff', bg:'linear-gradient(135deg,#1a0d2d,#0d0d1a)', lessons:5,  done:0 },
  { key:'leadership', icon:'👑', name:'Captain & Leadership',       cat:'Mental Game',    color:'#9b7fff', bg:'linear-gradient(135deg,#1a0d2d,#0d0d1a)', lessons:5,  done:0 },
  { key:'recovery',   icon:'🔄', name:'Bouncing Back from Setbacks',cat:'Mental Game',   color:'#9b7fff', bg:'linear-gradient(135deg,#1a0d2d,#0d0d1a)', lessons:4,  done:0 },

  // ── TECHNICAL ─────────────────────────────────
  { key:'firsttouch', icon:'🦶', name:'First Touch Masterclass',   cat:'Technical',      color:'#ff3366', bg:'linear-gradient(135deg,#2a1515,#1a0d0d)', lessons:5,  done:2 },
  { key:'passing',    icon:'🎯', name:'Passing Masterclass',        cat:'Technical',      color:'#ff3366', bg:'linear-gradient(135deg,#2a1515,#1a0d0d)', lessons:5,  done:0 },
  { key:'shooting',   icon:'💥', name:'Shooting & Finishing',       cat:'Technical',      color:'#ff3366', bg:'linear-gradient(135deg,#2a1515,#1a0d0d)', lessons:5,  done:0 },
  { key:'dribbling',  icon:'💨', name:'Dribbling & 1v1',           cat:'Technical',      color:'#ff3366', bg:'linear-gradient(135deg,#2a1515,#1a0d0d)', lessons:5,  done:0 },
  { key:'defending_tech',icon:'🛡️',name:'Defending Technique',    cat:'Technical',      color:'#ff3366', bg:'linear-gradient(135deg,#2a1515,#1a0d0d)', lessons:5,  done:0 },

  // ── FITNESS & SCIENCE ─────────────────────────
  { key:'fitness',    icon:'🏃', name:'Fitness & Conditioning',    cat:'Fitness',        color:'#4ade80', bg:'linear-gradient(135deg,#0d2a0d,#0a1a0a)', lessons:6,  done:0 },
  { key:'nutrition',  icon:'🥗', name:'Nutrition for Footballers', cat:'Fitness',        color:'#4ade80', bg:'linear-gradient(135deg,#0d2a0d,#0a1a0a)', lessons:5,  done:0 },
  { key:'recovery_sci',icon:'😴',name:'Recovery Science',          cat:'Fitness',        color:'#4ade80', bg:'linear-gradient(135deg,#0d2a0d,#0a1a0a)', lessons:4,  done:0 },
  { key:'injury_prev',icon:'🏥', name:'Injury Prevention',         cat:'Fitness',        color:'#4ade80', bg:'linear-gradient(135deg,#0d2a0d,#0a1a0a)', lessons:4,  done:0 },

  // ── THE FOOTBALL WORLD ────────────────────────
  { key:'worldfootball',icon:'🌍',name:'World Football Cultures',  cat:'Football World', color:'#ffaa00', bg:'linear-gradient(135deg,#2d1a0a,#1a0d0d)', lessons:8,  done:0 },
  { key:'business',   icon:'💼', name:'The Football Business',     cat:'Football World', color:'#ffaa00', bg:'linear-gradient(135deg,#2d1a0a,#1a0d0d)', lessons:7,  done:0 },
  { key:'legends',    icon:'🐐', name:'Legends of the Game',       cat:'Football World', color:'#ffaa00', bg:'linear-gradient(135deg,#2d1a0a,#1a0d0d)', lessons:8,  done:0 },
  { key:'history',    icon:'📖', name:"Football's Greatest Moments",cat:'Football World',color:'#ffaa00', bg:'linear-gradient(135deg,#2d1a0a,#1a0d0d)', lessons:7, done:0 },
  { key:'analysis',   icon:'📊', name:'Modern Football Analytics', cat:'Football World', color:'#ffaa00', bg:'linear-gradient(135deg,#2d1a0a,#1a0d0d)', lessons:6,  done:0 },
];

var HUB_FORMATIONS = {
  '4-3-3':   { desc:'The modern pressing formation. Wide strikers pin back full-backs, three central mids control play. High energy required.', players:[{x:50,y:93,l:'GK',t:'a'},{x:17,y:78,l:'LB',t:'a'},{x:37,y:75,l:'CB',t:'a'},{x:63,y:75,l:'CB',t:'a'},{x:83,y:78,l:'RB',t:'a'},{x:25,y:58,l:'CM',t:'a'},{x:50,y:55,l:'CM',t:'a'},{x:75,y:58,l:'CM',t:'a'},{x:18,y:38,l:'LW',t:'a'},{x:50,y:35,l:'ST',t:'a'},{x:82,y:38,l:'RW',t:'a'}]},
  '4-4-2':   { desc:'The classic English formation. Two banks of four give solidity. Two strikers work as a pair to press and combine.', players:[{x:50,y:93,l:'GK',t:'a'},{x:17,y:78,l:'LB',t:'a'},{x:37,y:75,l:'CB',t:'a'},{x:63,y:75,l:'CB',t:'a'},{x:83,y:78,l:'RB',t:'a'},{x:17,y:55,l:'LM',t:'a'},{x:37,y:52,l:'CM',t:'a'},{x:63,y:52,l:'CM',t:'a'},{x:83,y:55,l:'RM',t:'a'},{x:35,y:33,l:'ST',t:'a'},{x:65,y:33,l:'ST',t:'a'}]},
  '3-5-2':   { desc:'Three centre-backs give security, wing-backs provide width and attack, five in midfield dominate the centre.', players:[{x:50,y:93,l:'GK',t:'a'},{x:27,y:76,l:'CB',t:'a'},{x:50,y:73,l:'CB',t:'a'},{x:73,y:76,l:'CB',t:'a'},{x:10,y:58,l:'WB',t:'a'},{x:30,y:54,l:'CM',t:'a'},{x:50,y:51,l:'CM',t:'a'},{x:70,y:54,l:'CM',t:'a'},{x:90,y:58,l:'WB',t:'a'},{x:35,y:33,l:'ST',t:'a'},{x:65,y:33,l:'ST',t:'a'}]},
  '4-2-3-1': { desc:'Two DMs protect the back four, a creative three behind one striker. Built for control, creativity and transitions.', players:[{x:50,y:93,l:'GK',t:'a'},{x:17,y:78,l:'LB',t:'a'},{x:37,y:75,l:'CB',t:'a'},{x:63,y:75,l:'CB',t:'a'},{x:83,y:78,l:'RB',t:'a'},{x:35,y:60,l:'DM',t:'a'},{x:65,y:60,l:'DM',t:'a'},{x:18,y:42,l:'LM',t:'a'},{x:50,y:39,l:'AM',t:'a'},{x:82,y:42,l:'RM',t:'a'},{x:50,y:24,l:'ST',t:'a'}]},
  '5-3-2':   { desc:'Five defenders make it extremely hard to break down. Wing-backs provide width. Good against stronger opposition.', players:[{x:50,y:93,l:'GK',t:'a'},{x:10,y:76,l:'WB',t:'a'},{x:27,y:73,l:'CB',t:'a'},{x:50,y:71,l:'CB',t:'a'},{x:73,y:73,l:'CB',t:'a'},{x:90,y:76,l:'WB',t:'a'},{x:25,y:53,l:'CM',t:'a'},{x:50,y:50,l:'CM',t:'a'},{x:75,y:53,l:'CM',t:'a'},{x:35,y:32,l:'ST',t:'a'},{x:65,y:32,l:'ST',t:'a'}]},
  '4-5-1':   { desc:'Very compact. Five mids make it almost impossible to play through. The lone striker presses hard and holds up play.', players:[{x:50,y:93,l:'GK',t:'a'},{x:17,y:78,l:'LB',t:'a'},{x:37,y:75,l:'CB',t:'a'},{x:63,y:75,l:'CB',t:'a'},{x:83,y:78,l:'RB',t:'a'},{x:10,y:54,l:'LM',t:'a'},{x:28,y:51,l:'CM',t:'a'},{x:50,y:49,l:'CM',t:'a'},{x:72,y:51,l:'CM',t:'a'},{x:90,y:54,l:'RM',t:'a'},{x:50,y:28,l:'ST',t:'a'}]},
};

// ══════════════════════════════════════════════════════════════
//  STATE
// ══════════════════════════════════════════════════════════════

var HUB = {
  currentFormation: '4-3-3',
  arrowMode: false,
  arrows: [],
  drawingArrow: null,
  lessonData: null,
  lessonCard: 0,
};

var GAFFER_TIPS = [
  'Welcome to the Academy. This is where good players become great ones. Pick a masterclass.',
  'Tactics without technique is just a plan. Technique without tactics is just skill. You need both.',
  'The best players in the world still work on basics every single day. Never be too good for fundamentals.',
  'Watch one game a week with the sound off. Watch movement, not the ball. You\'ll see football differently.',
  'Your weakest attribute is your biggest opportunity. Work on it daily and it becomes your weapon.',
  'Great players see the space. Average players see the ball. Train your eyes, not just your feet.',
];
var _hubTipIdx = 0;
var _hubTipInterval = null;

// ══════════════════════════════════════════════════════════════
//  RENDER HUB
// ══════════════════════════════════════════════════════════════

window.renderHub = function() {
  var el = document.getElementById('hub-content');
  if (!el) return;

  // Pro gate check
  if (typeof hasPro === 'function' && !hasPro()) {
    el.innerHTML = renderProGate();
    return;
  }

  el.innerHTML = renderHubContent();
  initHubInteractions();
  startGafferTips();
};

function renderProGate() {
  return '<div style="padding:2rem 1.2rem;text-align:center;">' +
    '<div style="font-size:3.5rem;margin-bottom:12px;">🏟️</div>' +
    '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.8rem;color:#c8ff00;margin-bottom:8px;">Training Academy</div>' +
    '<div style="font-size:.88rem;color:rgba(240,244,255,.5);line-height:1.6;margin-bottom:24px;">Masterclasses, Skill Labs and the Tactical Board are exclusive to Pro players. Upgrade to unlock your personal coaching centre.</div>' +
    '<button onclick="showScreen(\'s-pro\')" style="background:linear-gradient(135deg,#fbbf24,#d97706);color:#000;border:none;border-radius:14px;padding:14px 28px;font-family:\'DM Sans\',sans-serif;font-weight:900;font-size:.95rem;cursor:pointer;">⭐ Go Pro to Unlock</button>' +
  '</div>';
}

function renderHubContent() {
  // Gaffer tip
  var html = '<div style="margin:16px 16px 0;background:#18181f;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:14px;display:flex;align-items:flex-start;gap:12px;">' +
    '<div id="hub-gaffer-av" style="font-size:1.8rem;flex-shrink:0;filter:drop-shadow(0 0 8px rgba(200,255,0,.4));">🧠</div>' +
    '<div>' +
      '<div style="font-size:.58rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#c8ff00;margin-bottom:4px;">The Gaffer</div>' +
      '<div id="hub-gaffer-tip" style="font-size:.82rem;line-height:1.55;color:rgba(245,245,247,.55);">' + GAFFER_TIPS[0] + '</div>' +
    '</div>' +
  '</div>';

  // Masterclasses header
  html += '<div style="display:flex;align-items:flex-end;justify-content:space-between;padding:20px 16px 10px;">' +
    '<div>' +
      '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.55rem;line-height:1;">Masterclasses</div>' +
      '<div style="font-size:.62rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(245,245,247,.3);margin-top:2px;">Deep dive coaching sessions</div>' +
    '</div>' +
  '</div>';

  // Masterclass cards scroll
  html += '<div style="display:flex;gap:12px;padding:0 16px 4px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;">';
  HUB_MASTERCLASSES.forEach(function(mc) {
    html += '<div onclick="' + (mc.locked ? 'showToast(\'Level ' + (mc.lockMsg||'') + ' required! Keep learning.\')' : 'openHubLesson(\'' + mc.key + '\')') + '" ' +
      'style="flex-shrink:0;width:195px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.07);cursor:pointer;scroll-snap-align:start;transition:transform .2s;" ' +
      'onmouseenter="this.style.transform=\'scale(1.02)\'" onmouseleave="this.style.transform=\'scale(1)\'">' +
      // Card top
      '<div style="height:120px;position:relative;overflow:hidden;background:' + mc.bg + ';">' +
        '<div style="position:absolute;inset:0;background-image:repeating-linear-gradient(90deg,transparent,transparent 19px,rgba(255,255,255,.03) 19px,rgba(255,255,255,.03) 20px),repeating-linear-gradient(0deg,transparent,transparent 19px,rgba(255,255,255,.03) 19px,rgba(255,255,255,.03) 20px);"></div>' +
        '<div style="position:absolute;bottom:10px;right:12px;font-size:2.6rem;filter:drop-shadow(0 4px 12px rgba(0,0,0,.5));">' + mc.icon + '</div>' +
        '<div style="position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,' + mc.color + ',transparent);"></div>' +
        (mc.locked ? '<div style="position:absolute;inset:0;background:rgba(6,6,8,.75);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;backdrop-filter:blur(2px);"><div style="font-size:1.4rem;filter:grayscale(1);">🔒</div><div style="font-size:.62rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:rgba(245,245,247,.35);">' + (mc.lockMsg||'Locked') + '</div></div>' : '') +
      '</div>' +
      // Card body
      '<div style="padding:11px 13px 13px;background:#111116;">' +
        '<div style="font-size:.58rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:' + mc.color + ';margin-bottom:4px;">' + mc.cat + '</div>' +
        '<div style="font-family:\'Barlow Condensed\',\'DM Sans\',sans-serif;font-size:1rem;font-weight:800;line-height:1.15;margin-bottom:8px;">' + mc.name + '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;">' +
          '<div style="font-size:.6rem;font-weight:700;color:rgba(245,245,247,.3);letter-spacing:.05em;">' + mc.lessons + ' LESSONS</div>' +
          '<div style="display:flex;gap:3px;">' +
            (function() {
              var dots = '';
              for (var i = 0; i < Math.min(mc.lessons, 5); i++) {
                dots += '<div style="width:12px;height:3px;border-radius:99px;background:' + (i < mc.done ? mc.color : 'rgba(255,255,255,.1)') + ';' + (i < mc.done ? 'box-shadow:0 0 4px ' + mc.color + '55;' : '') + '"></div>';
              }
              return dots;
            })() +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  });
  html += '</div>';

  // Skill Labs header
  html += '<div style="display:flex;align-items:flex-end;justify-content:space-between;padding:20px 16px 10px;">' +
    '<div>' +
      '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.55rem;line-height:1;">Skill Labs</div>' +
      '<div style="font-size:.62rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(245,245,247,.3);margin-top:2px;">Focus on one skill at a time</div>' +
    '</div>' +
  '</div>';

  // Labs grid
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 16px;">';
  HUB_LABS.forEach(function(lab) {
    html += '<div onclick="openHubLesson(\'' + lab.key + '\')" ' +
      'style="border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,.07);background:#111116;cursor:pointer;transition:transform .2s,border-color .2s;" ' +
      'onmouseenter="this.style.transform=\'translateY(-2px)\';this.style.borderColor=\'rgba(255,255,255,.14)\'" ' +
      'onmouseleave="this.style.transform=\'translateY(0)\';this.style.borderColor=\'rgba(255,255,255,.07)\'">' +
      '<div style="height:75px;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;background:' + lab.bg + ';">' +
        '<div style="position:absolute;inset:0;background-image:repeating-linear-gradient(45deg,transparent,transparent 9px,rgba(255,255,255,.025) 9px,rgba(255,255,255,.025) 10px);"></div>' +
        '<div style="font-size:2.2rem;position:relative;z-index:1;">' + lab.icon + '</div>' +
      '</div>' +
      '<div style="padding:9px 11px 11px;">' +
        '<div style="font-weight:800;font-size:.85rem;margin-bottom:3px;">' + lab.name + '</div>' +
        '<div style="font-size:.6rem;font-weight:700;color:rgba(245,245,247,.3);letter-spacing:.05em;">' + lab.lessons + ' LESSONS</div>' +
        '<div style="margin-top:7px;height:2px;border-radius:99px;background:rgba(255,255,255,.07);">' +
          '<div style="height:100%;border-radius:99px;background:#c8ff00;box-shadow:0 0 4px rgba(200,255,0,.4);width:' + lab.progress + '%;transition:width .6s cubic-bezier(.34,1.2,.64,1);"></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  });
  html += '</div>';

  // Tactical Board header
  html += '<div style="display:flex;align-items:flex-end;justify-content:space-between;padding:20px 16px 10px;">' +
    '<div>' +
      '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.55rem;line-height:1;">Tactical Board</div>' +
      '<div style="font-size:.62rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(245,245,247,.3);margin-top:2px;">Build and understand formations</div>' +
    '</div>' +
  '</div>';

  // Tactical board container
  html += '<div style="margin:0 16px 24px;background:#111116;border:1px solid rgba(255,255,255,.07);border-radius:20px;overflow:hidden;">';

  // Formation buttons
  html += '<div id="hub-tac-btns" style="display:flex;gap:7px;padding:11px 12px;border-bottom:1px solid rgba(255,255,255,.07);overflow-x:auto;">';
  Object.keys(HUB_FORMATIONS).forEach(function(name, i) {
    html += '<button onclick="hubSetFormation(\'' + name + '\',this)" ' +
      'style="flex-shrink:0;padding:5px 11px;border-radius:8px;border:1px solid rgba(255,255,255,.14);background:' + (i===0?'#c8ff00':'transparent') + ';color:' + (i===0?'#000':'rgba(245,245,247,.55)') + ';font-size:.78rem;font-weight:700;letter-spacing:.05em;cursor:pointer;white-space:nowrap;transition:all .15s;"' +
      ' id="hub-fmn-' + name.replace(/-/g,'') + '">' + name + '</button>';
  });
  html += '</div>';

  // Tactic controls row
  html += '<div style="display:flex;align-items:center;justify-content:space-between;padding:9px 13px 0;">' +
    '<div><div style="font-size:.6rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(245,245,247,.3);">Mode</div>' +
    '<div id="hub-mode-label" style="font-size:.85rem;font-weight:800;color:#c8ff00;letter-spacing:.04em;">Move Players</div></div>' +
    '<div style="display:flex;gap:6px;">' +
      '<button onclick="hubToggleArrows()" id="hub-arrow-btn" style="padding:5px 10px;border-radius:7px;border:1px solid rgba(255,255,255,.14);background:transparent;color:rgba(245,245,247,.55);font-size:.68rem;font-weight:700;cursor:pointer;font-family:\'DM Sans\',sans-serif;transition:all .15s;">Draw Arrows</button>' +
      '<button onclick="hubClearArrows()" style="padding:5px 10px;border-radius:7px;border:1px solid rgba(255,94,138,.25);background:transparent;color:rgba(255,94,138,.6);font-size:.68rem;font-weight:700;cursor:pointer;font-family:\'DM Sans\',sans-serif;">Clear</button>' +
    '</div>' +
  '</div>';

  // The pitch
  html += '<div style="padding:0 12px 12px;">' +
    '<div id="hub-pitch" style="position:relative;width:100%;padding-bottom:130%;background:#0d1a0d;border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,.07);margin-top:10px;cursor:crosshair;">' +
      // Pitch SVG markings
      '<svg style="position:absolute;inset:0;width:100%;height:100%;" viewBox="0 0 100 130" preserveAspectRatio="none">' +
        '<rect width="100" height="130" fill="#0d1a0d"/>' +
        '<rect x="0" y="0" width="100" height="13" fill="rgba(255,255,255,.014)"/>' +
        '<rect x="0" y="26" width="100" height="13" fill="rgba(255,255,255,.014)"/>' +
        '<rect x="0" y="52" width="100" height="13" fill="rgba(255,255,255,.014)"/>' +
        '<rect x="0" y="78" width="100" height="13" fill="rgba(255,255,255,.014)"/>' +
        '<rect x="0" y="104" width="100" height="13" fill="rgba(255,255,255,.014)"/>' +
        '<rect x="3" y="3" width="94" height="124" fill="none" stroke="rgba(255,255,255,.22)" stroke-width=".5"/>' +
        '<line x1="3" y1="65" x2="97" y2="65" stroke="rgba(255,255,255,.22)" stroke-width=".5"/>' +
        '<circle cx="50" cy="65" r="12" fill="none" stroke="rgba(255,255,255,.18)" stroke-width=".5"/>' +
        '<circle cx="50" cy="65" r=".8" fill="rgba(255,255,255,.35)"/>' +
        '<rect x="20" y="3" width="60" height="22" fill="none" stroke="rgba(255,255,255,.18)" stroke-width=".5"/>' +
        '<rect x="33" y="3" width="34" height="8" fill="none" stroke="rgba(255,255,255,.18)" stroke-width=".5"/>' +
        '<rect x="40" y="1" width="20" height="3" fill="none" stroke="rgba(255,255,255,.3)" stroke-width=".7"/>' +
        '<circle cx="50" cy="18" r=".8" fill="rgba(255,255,255,.35)"/>' +
        '<path d="M 35 25 A 15 15 0 0 1 65 25" fill="none" stroke="rgba(255,255,255,.15)" stroke-width=".5"/>' +
        '<rect x="20" y="105" width="60" height="22" fill="none" stroke="rgba(255,255,255,.18)" stroke-width=".5"/>' +
        '<rect x="33" y="119" width="34" height="8" fill="none" stroke="rgba(255,255,255,.18)" stroke-width=".5"/>' +
        '<rect x="40" y="126" width="20" height="3" fill="none" stroke="rgba(255,255,255,.3)" stroke-width=".7"/>' +
        '<circle cx="50" cy="112" r=".8" fill="rgba(255,255,255,.35)"/>' +
        '<path d="M 35 105 A 15 15 0 0 0 65 105" fill="none" stroke="rgba(255,255,255,.15)" stroke-width=".5"/>' +
      '</svg>' +
      // Arrow SVG layer
      '<svg id="hub-arrow-svg" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;" viewBox="0 0 100 130" preserveAspectRatio="none">' +
        '<defs><marker id="hub-ah" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="rgba(200,255,0,.75)"/></marker></defs>' +
      '</svg>' +
    '</div>' +
  '</div>';

  // Formation description
  html += '<div style="padding:0 13px 13px;">' +
    '<div id="hub-fmn-label" style="font-size:.62rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:rgba(245,245,247,.28);margin-bottom:3px;">4-3-3 FORMATION</div>' +
    '<div id="hub-fmn-desc" style="font-size:.78rem;color:rgba(245,245,247,.42);line-height:1.5;">' + HUB_FORMATIONS['4-3-3'].desc + '</div>' +
  '</div>';

  html += '</div>'; // end tactic-board
  html += '</div>'; // end tactic-section

  return html;
}

// ══════════════════════════════════════════════════════════════
//  INIT INTERACTIONS AFTER RENDER
// ══════════════════════════════════════════════════════════════

function initHubInteractions() {
  hubSetFormation('4-3-3', null);
}

// ══════════════════════════════════════════════════════════════
//  TACTICAL BOARD FUNCTIONS
// ══════════════════════════════════════════════════════════════

window.hubSetFormation = function(name, btn) {
  HUB.currentFormation = name;
  HUB.arrows = [];
  HUB.drawingArrow = null;
  hubRenderArrows();

  // Update button styles
  document.querySelectorAll('[id^="hub-fmn-"]').forEach(function(b) {
    b.style.background = 'transparent';
    b.style.color = 'rgba(245,245,247,.55)';
    b.style.borderColor = 'rgba(255,255,255,.14)';
  });
  if (btn) {
    btn.style.background = '#c8ff00';
    btn.style.color = '#000';
    btn.style.borderColor = '#c8ff00';
  }

  var fmn = HUB_FORMATIONS[name];
  if (!fmn) return;

  var labelEl = document.getElementById('hub-fmn-label');
  var descEl  = document.getElementById('hub-fmn-desc');
  if (labelEl) labelEl.textContent = name + ' FORMATION';
  if (descEl)  descEl.textContent  = fmn.desc;

  hubRenderPlayers(fmn.players);
};

function hubRenderPlayers(players) {
  var pitch = document.getElementById('hub-pitch');
  if (!pitch) return;

  // Remove existing player dots
  pitch.querySelectorAll('.hub-player').forEach(function(el) { el.remove(); });

  // Clone players so we can mutate positions without affecting originals
  var playerData = players.map(function(p) { return {x:p.x, y:p.y, l:p.l, t:p.t}; });

  playerData.forEach(function(p, i) {
    var el = document.createElement('div');
    el.className = 'hub-player';
    el.style.cssText = 'position:absolute;width:30px;height:30px;border-radius:50%;' +
      'display:flex;align-items:center;justify-content:center;' +
      'font-size:.58rem;font-weight:900;cursor:grab;user-select:none;' +
      'transform:translate(-50%,-50%);z-index:10;touch-action:none;' +
      'font-family:\'DM Sans\',sans-serif;transition:box-shadow .15s;' +
      (p.t === 'a'
        ? 'background:#c8ff00;color:#000;box-shadow:0 0 0 2px rgba(200,255,0,.25),0 3px 10px rgba(0,0,0,.5);'
        : 'background:#ff3366;color:#fff;box-shadow:0 0 0 2px rgba(255,51,102,.25),0 3px 10px rgba(0,0,0,.5);');
    el.style.left = p.x + '%';
    el.style.top  = p.y + '%';
    el.textContent = p.l;

    var startX, startY, startL, startT, moved;

    function onDown(e) {
      e.preventDefault();
      var touch = e.touches ? e.touches[0] : e;
      startX = touch.clientX; startY = touch.clientY;
      startL = parseFloat(el.style.left);
      startT = parseFloat(el.style.top);
      moved  = false;
      el.style.boxShadow = '0 0 0 3px #fff,0 0 0 5px rgba(200,255,0,.5),0 4px 14px rgba(0,0,0,.6)';
      document.addEventListener('mousemove', onMove);
      document.addEventListener('touchmove', onMove, {passive:false});
      document.addEventListener('mouseup',   onUp);
      document.addEventListener('touchend',  onUp);
    }

    function onMove(e) {
      e.preventDefault();
      var touch = e.touches ? e.touches[0] : e;
      var dx = touch.clientX - startX;
      var dy = touch.clientY - startY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      if (!moved || HUB.arrowMode) return;
      var rect = pitch.getBoundingClientRect();
      var nl = Math.max(4, Math.min(96, startL + (dx / rect.width  * 100)));
      var nt = Math.max(4, Math.min(96, startT + (dy / rect.height * 100)));
      el.style.left = nl + '%';
      el.style.top  = nt + '%';
      p.x = nl; p.y = nt;
    }

    function onUp(e) {
      el.style.boxShadow = p.t === 'a'
        ? '0 0 0 2px rgba(200,255,0,.25),0 3px 10px rgba(0,0,0,.5)'
        : '0 0 0 2px rgba(255,51,102,.25),0 3px 10px rgba(0,0,0,.5)';
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('mouseup',   onUp);
      document.removeEventListener('touchend',  onUp);

      if (HUB.arrowMode && !moved) {
        var rect2 = pitch.getBoundingClientRect();
        var cx = parseFloat(el.style.left);
        var cy = parseFloat(el.style.top);
        var col = p.t === 'a' ? 'rgba(200,255,0,.75)' : 'rgba(255,51,102,.75)';
        if (!HUB.drawingArrow) {
          HUB.drawingArrow = {x1:cx, y1:cy, color:col};
        } else {
          HUB.arrows.push({x1:HUB.drawingArrow.x1, y1:HUB.drawingArrow.y1, x2:cx, y2:cy, color:HUB.drawingArrow.color});
          HUB.drawingArrow = null;
          hubRenderArrows();
        }
      }
    }

    el.addEventListener('mousedown',  onDown);
    el.addEventListener('touchstart', onDown, {passive:false});
    pitch.appendChild(el);
  });
}

function hubRenderArrows() {
  var svg = document.getElementById('hub-arrow-svg');
  if (!svg) return;
  var defs = svg.querySelector('defs');
  svg.innerHTML = '';
  if (defs) svg.appendChild(defs);
  HUB.arrows.forEach(function(arr) {
    var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', arr.x1); line.setAttribute('y1', arr.y1);
    line.setAttribute('x2', arr.x2); line.setAttribute('y2', arr.y2);
    line.setAttribute('stroke', arr.color);
    line.setAttribute('stroke-width', '1.3');
    line.setAttribute('stroke-dasharray', '3 2');
    line.setAttribute('marker-end', 'url(#hub-ah)');
    svg.appendChild(line);
  });
}

window.hubToggleArrows = function() {
  HUB.arrowMode = !HUB.arrowMode;
  HUB.drawingArrow = null;
  var btn   = document.getElementById('hub-arrow-btn');
  var label = document.getElementById('hub-mode-label');
  if (btn) {
    btn.style.background  = HUB.arrowMode ? '#c8ff00' : 'transparent';
    btn.style.color       = HUB.arrowMode ? '#000' : 'rgba(245,245,247,.55)';
    btn.style.borderColor = HUB.arrowMode ? '#c8ff00' : 'rgba(255,255,255,.14)';
    btn.textContent = HUB.arrowMode ? 'Drawing...' : 'Draw Arrows';
  }
  if (label) {
    label.textContent = HUB.arrowMode ? 'Draw Arrows' : 'Move Players';
  }
};

window.hubClearArrows = function() {
  HUB.arrows = [];
  HUB.drawingArrow = null;
  hubRenderArrows();
};

// ══════════════════════════════════════════════════════════════
//  LESSON OVERLAY
// ══════════════════════════════════════════════════════════════

window.openHubLesson = function(key) {
  var data = HUB_LESSONS[key];
  if (!data) { showToast('Coming soon!', 'More lessons on their way.'); return; }

  HUB.lessonData = data;
  HUB.lessonCard = 0;

  // Build overlay
  var existing = document.getElementById('hub-lesson-overlay');
  if (existing) existing.remove();

  var overlay = document.createElement('div');
  overlay.id = 'hub-lesson-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:300;background:#060608;' +
    'display:flex;flex-direction:column;transform:translateY(100%);transition:transform .4s cubic-bezier(.32,0,.67,0);';

  overlay.innerHTML =
    // Header
    '<div style="display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid rgba(255,255,255,.07);flex-shrink:0;">' +
      '<button onclick="closeHubLesson()" style="width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.14);background:transparent;color:#f5f5f7;font-size:.9rem;cursor:pointer;display:flex;align-items:center;justify-content:center;">✕</button>' +
      '<div style="text-align:center;">' +
        '<div style="font-size:.58rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:rgba(245,245,247,.3);">' + data.cat + '</div>' +
        '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.05rem;line-height:1;">' + data.title + '</div>' +
      '</div>' +
      '<div style="width:34px;"></div>' +
    '</div>' +
    // Cards container
    '<div id="hub-lesson-cards" style="flex:1;overflow:hidden;position:relative;"></div>' +
    // Footer
    '<div style="padding:14px 18px;border-top:1px solid rgba(255,255,255,.07);flex-shrink:0;">' +
      '<div id="hub-lesson-dots" style="display:flex;gap:5px;justify-content:center;margin-bottom:11px;"></div>' +
      '<div style="height:2px;background:rgba(255,255,255,.07);border-radius:99px;margin-bottom:13px;overflow:hidden;">' +
        '<div id="hub-lesson-prog" style="height:100%;border-radius:99px;background:#c8ff00;box-shadow:0 0 8px rgba(200,255,0,.4);transition:width .4s ease;width:0%;"></div>' +
      '</div>' +
      '<div style="display:flex;gap:8px;">' +
        '<button id="hub-lesson-back" onclick="hubLessonNav(-1)" style="flex:1;padding:12px;border-radius:11px;border:1px solid rgba(255,255,255,.14);background:transparent;color:#f5f5f7;font-family:\'DM Sans\',sans-serif;font-weight:700;font-size:.85rem;cursor:pointer;">← Back</button>' +
        '<button id="hub-lesson-next" onclick="hubLessonNav(1)" style="flex:1;padding:12px;border-radius:11px;border:none;background:#c8ff00;color:#000;font-family:\'DM Sans\',sans-serif;font-weight:900;font-size:.88rem;cursor:pointer;">Next →</button>' +
      '</div>' +
    '</div>';

  document.body.appendChild(overlay);
  hubBuildLessonCards();
  hubUpdateLessonNav();

  // Animate in
  requestAnimationFrame(function() {
    overlay.style.transition = 'transform .4s cubic-bezier(.33,1,.68,1)';
    overlay.style.transform  = 'translateY(0)';
  });
};

function hubBuildLessonCards() {
  var container = document.getElementById('hub-lesson-cards');
  var dotsEl    = document.getElementById('hub-lesson-dots');
  if (!container || !HUB.lessonData) return;

  container.innerHTML = HUB.lessonData.cards.map(function(card, i) {
    return '<div id="hub-lc-' + i + '" style="position:absolute;inset:0;padding:22px 20px;overflow-y:auto;opacity:' + (i===0?1:0) + ';transform:translateX(' + (i===0?0:60) + 'px);transition:opacity .32s ease,transform .32s ease;pointer-events:' + (i===0?'all':'none') + ';">' +
      '<div style="font-size:.65rem;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:rgba(245,245,247,.28);margin-bottom:10px;">' + card.num + '</div>' +
      '<div style="font-size:3rem;margin-bottom:14px;line-height:1;">' + card.icon + '</div>' +
      '<div style="font-family:\'Bebas Neue\',sans-serif;font-size:1.85rem;line-height:1;margin-bottom:13px;">' + card.title + '</div>' +
      '<div style="font-size:.92rem;line-height:1.7;color:rgba(245,245,247,.55);margin-bottom:16px;">' + card.body.replace(/\n\n/g,'<br/><br/>') + '</div>' +
      '<div style="background:#18181f;border-left:3px solid #c8ff00;border-radius:0 10px 10px 0;padding:11px 13px;margin-bottom:15px;">' +
        '<div style="font-size:.56rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#c8ff00;margin-bottom:4px;">' + card.key.label + '</div>' +
        '<div style="font-size:.85rem;line-height:1.55;color:rgba(245,245,247,.55);">' + card.key.text + '</div>' +
      '</div>' +
      '<div style="background:rgba(200,255,0,.05);border:1px solid rgba(200,255,0,.14);border-radius:11px;padding:11px 13px;">' +
        '<div style="font-size:.56rem;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#c8ff00;margin-bottom:4px;">' + card.ex.label + '</div>' +
        '<div style="font-size:.82rem;line-height:1.55;color:rgba(200,255,0,.65);">' + card.ex.text + '</div>' +
      '</div>' +
    '</div>';
  }).join('');

  dotsEl.innerHTML = HUB.lessonData.cards.map(function(_, i) {
    return '<div id="hub-dot-' + i + '" style="width:' + (i===0?'18px':'6px') + ';height:6px;border-radius:99px;background:' + (i===0?'#c8ff00':'rgba(255,255,255,.15)') + ';transition:all .3s;"></div>';
  }).join('');
}

window.hubLessonNav = function(dir) {
  if (!HUB.lessonData) return;
  var total = HUB.lessonData.cards.length;
  var prev  = HUB.lessonCard;
  HUB.lessonCard = Math.max(0, Math.min(total - 1, HUB.lessonCard + dir));

  if (HUB.lessonCard === prev) {
    if (dir > 0) closeHubLesson();
    return;
  }

  var prevEl = document.getElementById('hub-lc-' + prev);
  var nextEl = document.getElementById('hub-lc-' + HUB.lessonCard);
  if (prevEl) { prevEl.style.opacity = '0'; prevEl.style.transform = 'translateX(' + (dir > 0 ? -60 : 60) + 'px)'; prevEl.style.pointerEvents = 'none'; }
  if (nextEl) { nextEl.style.opacity = '1'; nextEl.style.transform = 'translateX(0)'; nextEl.style.pointerEvents = 'all'; nextEl.scrollTop = 0; }

  hubUpdateLessonNav();
};

function hubUpdateLessonNav() {
  if (!HUB.lessonData) return;
  var total  = HUB.lessonData.cards.length;
  var pct    = Math.round(((HUB.lessonCard + 1) / total) * 100);
  var isLast = HUB.lessonCard >= total - 1;
  var progEl = document.getElementById('hub-lesson-prog');
  var nextEl = document.getElementById('hub-lesson-next');
  var backEl = document.getElementById('hub-lesson-back');
  if (progEl) progEl.style.width = pct + '%';
  if (nextEl) nextEl.textContent = isLast ? 'Complete ✓' : 'Next →';
  if (backEl) backEl.disabled = HUB.lessonCard === 0;

  for (var i = 0; i < HUB.lessonData.cards.length; i++) {
    var dot = document.getElementById('hub-dot-' + i);
    if (dot) {
      dot.style.width      = i === HUB.lessonCard ? '18px' : '6px';
      dot.style.background = i === HUB.lessonCard ? '#c8ff00' : 'rgba(255,255,255,.15)';
    }
  }
}

window.closeHubLesson = function() {
  var overlay = document.getElementById('hub-lesson-overlay');
  if (!overlay) return;
  overlay.style.transition = 'transform .35s cubic-bezier(.32,0,.67,0)';
  overlay.style.transform  = 'translateY(100%)';
  setTimeout(function() { if (overlay.parentNode) overlay.remove(); }, 380);
  HUB.lessonData = null;
  HUB.lessonCard = 0;
};

// ══════════════════════════════════════════════════════════════
//  GAFFER TIP ROTATION
// ══════════════════════════════════════════════════════════════

function startGafferTips() {
  if (_hubTipInterval) clearInterval(_hubTipInterval);
  _hubTipInterval = setInterval(function() {
    _hubTipIdx = (_hubTipIdx + 1) % GAFFER_TIPS.length;
    var el = document.getElementById('hub-gaffer-tip');
    if (!el) { clearInterval(_hubTipInterval); return; }
    el.style.transition = 'opacity .35s';
    el.style.opacity    = '0';
    setTimeout(function() {
      if (el) { el.textContent = GAFFER_TIPS[_hubTipIdx]; el.style.opacity = '1'; }
    }, 360);
  }, 8000);
}

// Inject Barlow Condensed font if not loaded
(function() {
  if (document.getElementById('hub-fonts')) return;
  var link = document.createElement('link');
  link.id   = 'hub-fonts';
  link.rel  = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&display=swap';
  document.head.appendChild(link);
})();
