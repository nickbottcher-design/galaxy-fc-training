// Everything on the Tactics page. Edit the words here; src/Tactics.jsx lays them out.
// Field positions use a 300 x 400 drawing with our goal at the bottom and the goal we attack at the top.

export const formation = '2-3-1';

export const spots = { ST: [150, 92], LM: [55, 200], CM: [150, 200], RM: [245, 200], LB: [80, 296], RB: [220, 296], GK: [150, 362] };

export const roles = [
  { code: 'ST', name: 'Striker', job: 'Stretch the defense, finish, and press first.',
    attack: 'Move toward the ball side to support. Look for the chance to finish.',
    defend: 'Start the press, then slide with the ball.' },
  { code: 'LM / RM', name: 'Wide mids', job: 'Get wide, attack space, and track back.',
    attack: 'Ball on your side: attack the space ahead. Ball on the far side: stay wide and move up.',
    defend: 'Ball on your side: press. Ball on the far side: tuck in.' },
  { code: 'CM', name: 'Center mid', job: 'Link play, support both sides, and win the ball.',
    attack: 'Move toward the ball so the wide mid has someone to pass to.',
    defend: 'Slide with the ball and keep the middle closed.' },
  { code: 'LB / RB', name: 'Backs', job: 'Mark, cover, and pass out from the back.',
    attack: 'Ball on your side: support behind it. Ball on the far side: tuck in.',
    defend: 'Ball on your side: cover behind the wide mid. Ball on the far side: tuck in.' },
  { code: 'GK', name: 'Goalkeeper', job: 'Protect the goal, call “Keeper!”, and start play.',
    attack: 'Start play, and stay ready if we lose the ball.',
    defend: 'Slide across the goal with the ball.' }
];

// Drawn with the ball on the left. Tactics.jsx mirrors it for the right.
// from and to are where the arrow starts and ends; label is the center of the word.
export const movement = {
  attack: {
    title: 'Get wide when we have the ball.',
    summary: [['Ball side', 'Support.'], ['Far side', 'Get wide.'], ['Backs', 'Stay connected.']],
    ball: [27, 212],
    players: {
      ST: { from: [150, 92], to: [108, 72], label: [110, 56], word: 'Support', note: 'moves toward the ball side' },
      LM: { from: [50, 200], to: [66, 104], label: [62, 90], word: 'Attack space', note: 'drives into the space ahead' },
      CM: { from: [150, 205], to: [108, 172], label: [112, 156], word: 'Support', note: 'moves over so the wide mid can pass to her' },
      RM: { from: [245, 200], to: [258, 132], label: [256, 118], word: 'Get wide', note: 'holds the width and moves up' },
      LB: { from: [88, 300], to: [56, 258], label: [60, 244], word: 'Support', note: 'is the safe pass behind the ball' },
      RB: { from: [212, 300], to: [170, 268], label: [176, 253], word: 'Tuck in', note: 'moves toward the middle' },
      GK: { from: [150, 362] }
    }
  },
  defend: {
    title: 'Get compact when we lose it.',
    summary: [['Ball side', 'Press and cover.'], ['Far side', 'Tuck in.'], ['Team', 'Slide together.']],
    ball: [24, 200],
    players: {
      ST: { from: [150, 92], to: [98, 100], label: [98, 118], word: 'Slide', note: 'moves across with the ball' },
      LM: { from: [88, 200], to: [40, 200], label: [60, 178], word: 'Press', note: 'closes down the ball' },
      CM: { from: [172, 200], to: [122, 200], label: [140, 178], word: 'Slide', note: 'moves across with the ball' },
      RM: { from: [256, 200], to: [206, 200], label: [220, 178], word: 'Tuck in', note: 'closes the gap to the middle' },
      LB: { from: [84, 296], to: [48, 244], label: [48, 230], word: 'Cover', note: 'gets behind the player pressing' },
      RB: { from: [226, 296], to: [172, 296], label: [188, 274], word: 'Tuck in', note: 'protects the middle' },
      GK: { from: [150, 362], to: [110, 362], label: [112, 384], word: 'Slide', note: 'moves across the goal' }
    }
  }
};

export const thirds = [
  { key: 'attacking', name: 'Attacking Third', attack: ['Create chances', 'Take players on', 'Finish'], defend: ['Press together', 'Win the ball early'] },
  { key: 'middle', name: 'Middle Third', attack: ['Build the attack', 'Support', 'Switch the ball'], defend: ['Close passing lanes', 'Slide together'] },
  { key: 'defensive', name: 'Defensive Third', attack: ['Keep it simple', 'Protect the ball', 'Find support'], defend: ['Tuck in', 'Protect the middle', 'Block shots'] }
];

export const language = {
  attack: [
    ['Time', 'You have space. Take a touch and look up.'],
    ['Man on', 'A defender is close. Play quickly or protect it.'],
    ['Support', 'Move to help the player with the ball.'],
    ['Switch', 'Move the ball to the other side.']
  ],
  defend: [
    ['Press', 'Close down the player with the ball.'],
    ['Cover', 'Get behind your teammate to help defend.'],
    ['Tuck in', 'Move toward the middle and close the gap.'],
    ['Slide', 'The team moves toward the ball together.']
  ]
};

export const coachBoards = [
  { title: 'When we lose the ball', intro: 'Can we press together? If yes, press. If not, recover. For the next three seconds: react, communicate, stay connected.', groups: [
    ['Attacking third', [['High press', 'Press together and win it early.'], ['Counterpress', 'React immediately if teammates can help.']]],
    ['Middle third', [['Recover into shape', 'Get goal-side and rebuild our 2-3-1.'], ['Delay and force wide', 'Slow the attack and close the middle.']]],
    ['Defensive third', [['Compact team shape', 'Tuck in, cover, and close the gaps.'], ['Protect the goal', 'Block shots and clear danger.']]]
  ] },
  { title: 'Defending principles', intro: 'Press together and protect the middle. Adjust for pressure, cover and what the other team is doing.', groups: [
    ['High block', [['Everywhere', 'Start the press and win it early. Only press with support.']]],
    ['Mid block', [['Center', 'Cut forward passing lanes.'], ['Wide', 'Force them backward and stay connected.']]],
    ['Near our goal', [['Center', 'Force them wide and protect the middle.'], ['Wide', 'Deny the cross. Press and cover.'], ['In the box', 'Block shots and protect the goal.']]]
  ] },
  { title: 'Attacking options', intro: 'Teach players to scan before receiving. These are options, not fixed rules.', groups: [
    ['Near their goal', [['Center', 'Finish.'], ['Half-space', 'Cut it back to a trailing runner, or pass across the face of goal.'], ['Wide', 'Look up, then cross.']]],
    ['Approaching the final third', [['Center', 'Through ball or shot.'], ['Half-space', 'Drive, combine or shoot.'], ['Wide', 'Cross early or drive.']]],
    ['Just past the halfway line', [['Everywhere', 'Keep the ball. Support, switch and build again.']]]
  ] },
  { title: 'More coaching words', intro: 'Use these after the eight team words are solid. Slide means players move. Switch means the ball moves.', groups: [
    ['With the ball', [['Turn', 'Space to turn and go.'], ['Get wide', 'Create width.'], ['Get open', 'Find space for a pass.'], ['Back', 'Safe pass behind.'], ['Through', 'Pass into space behind defenders.'], ['Hold', 'Protect the ball and wait for help.'], ['Drive', 'Dribble into open space.'], ['Overlap', 'Run outside your teammate.']]],
    ['Without the ball', [['Mine', 'I am going for it.'], ['Away', 'Clear danger.'], ['Drop', 'Recover toward our goal.'], ['Step up', 'Advance to close space.']]],
    ['Goalkeeper and restarts', [['Keeper', 'Keeper claims the ball; everyone else leaves it.'], ['Shot', 'Prepare and follow rebounds.'], ['Stay', 'Hold your position.'], ['Set', 'Get ready for a restart.'], ['Wall', 'Line up as the keeper directs.']]]
  ] }
];
