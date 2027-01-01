// Tactics page: the 2-3-1, in Galaxy team language. Printable cards are in public/galaxy-player-cards.pdf.
// Board spots are [across, down] in percent, then the team word for that player's move. We attack toward the top.
// Movement is written with the ball on our left. The page mirrors it for the right.
export const shapes = {
  start: { text: 'Our starting shape: two backs, three midfielders, one striker. Players move from here as the ball moves.',
    spots: { ST: [50, 17], LM: [16, 42], CM: [50, 42], RM: [84, 42], LB: [28, 67], RB: [72, 67], GK: [50, 87] } },
  have: { text: 'Get wide. Ball side: support. Far side: get wide. Backs: stay connected.', ball: [23, 28],
    spots: { ST: [41, 14, 'Support'], LM: [15, 34, 'Attack space'], CM: [39, 41, 'Support'], RM: [87, 30, 'Get wide'], LB: [22, 61, 'Support'], RB: [60, 64, 'Tuck in'], GK: [50, 87] } },
  they: { text: 'Get compact. Ball side: press and cover. Far side: tuck in. Team: slide together.', ball: [13, 36], opponent: [8, 29],
    spots: { ST: [35, 21, 'Slide'], LM: [21, 45, 'Press'], CM: [41, 47, 'Slide'], RM: [62, 47, 'Tuck in'], LB: [20, 65, 'Cover'], RB: [48, 68, 'Tuck in'], GK: [44, 87, 'Slide'] } }
};

export const moves = {
  'Attack space': 'Dribble or run into the open field ahead.',
  Support: 'Move to help the player with the ball. Give her an easy pass.',
  'Get wide': 'Move toward your sideline and make the field bigger.',
  'Tuck in': 'Move toward the middle and close the gap.',
  Press: 'Close down the player with the ball.',
  Cover: 'Get behind your teammate to help defend.',
  Slide: 'Move toward the ball with the whole team.'
};

export const roles = {
  ST: { name: 'Striker', job: 'Stretch the defense, finish, press first.', remember: 'Our first attacker is also our first defender.',
    have: 'Stay high. Come back for a pass, or run behind the defense.',
    they: 'Start the press. Angle your run to push the ball toward one side.' },
  LM: { name: 'Left Midfielder', job: 'Get wide, attack space, track back.', remember: 'Make the field wide, then attack the space.',
    have: 'Start wide. Dribble, pass inside or run forward when space opens.',
    they: 'Press if the ball is on your side. Tuck in if it’s on the far side.' },
  CM: { name: 'Center Midfielder', job: 'Link play, support both sides, win the ball.', remember: 'Look before the ball arrives.',
    have: 'Scan, get open and connect both sides of the field.',
    they: 'Protect the middle and slide toward the ball.' },
  RM: { name: 'Right Midfielder', job: 'Get wide, attack space, track back.', remember: 'Make the field wide, then attack the space.',
    have: 'Start wide. Dribble, pass inside or run forward when space opens.',
    they: 'Press if the ball is on your side. Tuck in if it’s on the far side.' },
  LB: { name: 'Left Back', job: 'Mark, cover, pass out from the back.', remember: 'One steps, one covers.',
    have: 'Open up toward your sideline. Pass, or dribble into open space.',
    they: 'Step to the ball if you’re closest. If a teammate steps, cover behind her.' },
  RB: { name: 'Right Back', job: 'Mark, cover, pass out from the back.', remember: 'One steps, one covers.',
    have: 'Open up toward your sideline. Pass, or dribble into open space.',
    they: 'Step to the ball if you’re closest. If a teammate steps, cover behind her.' },
  GK: { name: 'Goalkeeper', job: 'Protect the goal, call “Keeper!”, start play.', remember: 'You’re an extra teammate with your feet.', practice: ['#goalkeeper', 'Goalkeeper program'],
    have: 'Be a safe pass. Look left, right and ahead before you play it.',
    they: 'Stay between the ball and the goal. Talk to your team and get set.' }
};

// Field thirds, from their goal to ours.
export const thirds = [
  { key: 'attacking', name: 'Attacking Third', where: 'Near their goal', have: ['Create chances', 'Take players on', 'Finish'], they: ['Press together', 'Win the ball early'] },
  { key: 'middle', name: 'Middle Third', where: 'Middle of the field', have: ['Build the attack', 'Support', 'Switch the ball'], they: ['Close passing lanes', 'Slide together'] },
  { key: 'defensive', name: 'Defensive Third', where: 'Near our goal', have: ['Keep it simple', 'Protect the ball', 'Find support'], they: ['Tuck in', 'Protect the middle', 'Block shots'] }
];

export const teamWords = {
  have: [
    ['Time', 'You have space. Take a touch and look up.'],
    ['Man on', 'A defender is close. Play quickly or protect it.'],
    ['Support', 'Move to help the player with the ball.'],
    ['Switch', 'Move the ball to the other side.']
  ],
  they: [
    ['Press', 'Close down the player with the ball.'],
    ['Cover', 'Get behind your teammate to help defend.'],
    ['Tuck in', 'Move toward the middle and close the gap.'],
    ['Slide', 'The team moves toward the ball together.']
  ]
};

export const moreWords = [
  ['With the ball', [
    ['Turn', 'You have room to turn and go.'],
    ['Get wide', 'Move toward the sideline.'],
    ['Get open', 'Find space for a pass.'],
    ['Back', 'There’s a safe pass behind you.'],
    ['Through', 'Pass into the space behind their defenders.'],
    ['Hold', 'Protect the ball and wait for help.'],
    ['Drive', 'Dribble into open space.'],
    ['Overlap', 'Run around the outside of your teammate.']
  ]],
  ['Without the ball', [
    ['Mine', 'I’m going for it.'],
    ['Away', 'Clear the ball out of danger.'],
    ['Drop', 'Get back toward our goal.'],
    ['Step up', 'Move forward to close the space.'],
    ['Goal-side', 'Stand between the player you’re marking and our goal.']
  ]],
  ['Goalkeeper, free kicks and corners', [
    ['Keeper', 'The goalkeeper has it. Everyone else leaves it.'],
    ['Shot', 'A shot is coming. Be ready for the rebound.'],
    ['Stay', 'Hold your position.'],
    ['Set', 'Get ready for the kick.'],
    ['Wall', 'Line up where the goalkeeper tells you.']
  ]]
];

// Diagram points are [x, y] on a 300 by 198 field. Arrows: [from, to, 'pass' or 'run'].
export const situations = [
  { name: 'We’re building from the back', question: 'Where is the open teammate?',
    text: 'The keeper passes to an open back, and the back looks for the center midfielder. If that pass is blocked, go back to the keeper or switch sides. Don’t force it.',
    alt: 'The keeper passes to the left back, who passes to the center midfielder while two opponents press.',
    spots: { ST: [150, 36], LM: [45, 86], CM: [150, 82], RM: [255, 86], LB: [92, 134], RB: [208, 134], GK: [150, 170] },
    opponents: [[212, 66], [163, 122]], ball: [166, 156], arrows: [[[135, 161], [108, 144], 'pass'], [[104, 123], [136, 95], 'pass']] },
  { name: 'It’s two against one on the wing', question: 'Should you dribble or pass?',
    text: 'If the defender gives you space, dribble. If she steps to you, pass inside and run past her to get the ball back.',
    alt: 'The left midfielder passes inside to the center midfielder and runs forward past one opponent.',
    spots: { ST: [160, 36], LM: [56, 92], CM: [134, 92], RM: [245, 88], LB: [98, 138], RB: [202, 138], GK: [150, 170] },
    opponents: [[84, 56]], ball: [70, 106], arrows: [[[74, 92], [117, 92], 'pass'], [[51, 75], [42, 34], 'run']] },
  { name: 'They have it near their goal', question: 'Who presses, and who covers?',
    text: 'The striker angles her run to push the ball wide. The nearest midfielder blocks the next pass, and everyone else slides over behind them. If they get past us, recover. Don’t chase alone.',
    alt: 'The striker runs toward an opponent with the ball near the left sideline while her teammates slide across behind her.',
    spots: { ST: [128, 58], LM: [54, 98], CM: [112, 102], RM: [172, 98], LB: [90, 140], RB: [152, 140], GK: [146, 171] },
    opponents: [[36, 32], [162, 28], [82, 72]], ball: [52, 42], arrows: [[[111, 54], [66, 44], 'run']] }
];

export const questions = [
  ['We have the ball. Do we get wide or get compact?', 'Get wide. We make the field big when we have it, and get compact when we lose it.'],
  ['They have the ball on our left. What does the right midfielder do?', 'Tuck in. She moves toward the middle and closes the gap.'],
  ['What’s the difference between “slide” and “switch”?', 'Slide means the players move. Switch means the ball moves.'],
  ['A teammate yells “Man on!” What does it mean?', 'A defender is close. Play quickly or protect the ball.'],
  ['One back steps to the ball. What does the other back do?', 'She covers. One steps, one covers.'],
  ['We just lost the ball. What’s the first question to ask?', 'Can we press together? If yes, press. If not, recover.'],
  ['We have the ball near our own goal. What’s the smart play?', 'Keep it simple. Protect the ball and find support.']
];
