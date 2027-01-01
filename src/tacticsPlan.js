// Tactics page: the 2-3-1. The printable version is public/galaxy-2-3-1-guide.pdf.
// Board spots are [across, down] in percent. We attack toward the top.
export const phases = [
  { key: 'start', name: 'Starting shape', text: 'Two backs, three midfielders, one striker. This is where we begin. Nobody is tied to one spot.',
    spots: { ST: [50, 18], LM: [15, 43], CM: [50, 43], RM: [85, 43], LCB: [33, 68], RCB: [67, 68], GK: [50, 88] } },
  { key: 'have', name: 'We have the ball', text: 'Get wide and make space. Offer passing angles, and move after you pass.',
    spots: { ST: [50, 14], LM: [10, 34], CM: [50, 44], RM: [90, 34], LCB: [24, 66], RCB: [76, 66], GK: [50, 88] }, ball: [35, 62] },
  { key: 'they', name: 'They have the ball', text: 'Get connected and close space. Shift toward the ball together, and protect the middle first.',
    spots: { ST: [40, 27], LM: [20, 46], CM: [43, 47], RM: [66, 46], LCB: [32, 68], RCB: [57, 69], GK: [47, 88] }, opponent: [13, 22], ball: [20, 30] },
  { key: 'win', name: 'We win it', text: 'Look forward. Attack open space if it’s there, or keep the ball and reset.',
    spots: { ST: [54, 17], LM: [12, 38], CM: [45, 51], RM: [84, 36], LCB: [28, 69], RCB: [66, 69], GK: [49, 88] }, ball: [55, 47] },
  { key: 'lose', name: 'We lose it', text: 'React in the next three seconds. The nearest player pressures if it’s safe. Everyone else recovers and covers.',
    spots: { ST: [45, 27], LM: [25, 46], CM: [45, 52], RM: [67, 51], LCB: [33, 71], RCB: [57, 71], GK: [48, 89] }, opponent: [20, 26], ball: [27, 34] }
];

export const roles = {
  GK: { name: 'Goalkeeper', remember: 'Be an extra teammate with your feet.', practice: ['#goalkeeper', 'Goalkeeper program'],
    have: 'Offer a safe pass. Look left, right and ahead before you play the ball.',
    they: 'Stay lined up between the ball and the goal. Talk to your team and get ready to save.',
    win: 'Scan quickly. Start a safe attack if a teammate is open.',
    lose: 'Get set, fix your position and alert your defenders.' },
  LCB: { name: 'Left Center Back', remember: 'One steps, one covers.',
    have: 'Open up to the left and receive side-on. Pass or dribble into open space.',
    they: 'Protect the middle. Step to the ball if you’re closest. If your partner steps, cover behind her.',
    win: 'Look forward first. Use the keeper or your partner if that’s blocked.',
    lose: 'Recover inside and get goal-side of the attacker.' },
  RCB: { name: 'Right Center Back', remember: 'Never both chase the same player.',
    have: 'Open up to the right. Support the keeper and give the team an easy pass.',
    they: 'Stay connected to your partner. Step to the ball if you’re closest. If she steps, cover behind her.',
    win: 'Find an open midfielder, or carry the ball forward when it’s safe.',
    lose: 'Protect the middle of the field in front of our goal, and talk.' },
  LM: { name: 'Left Midfielder', remember: 'Make the field wider, then attack space.',
    have: 'Start wide on the left. Move inside or forward when space opens.',
    they: 'Recover on the left, close passing lanes and help the back.',
    win: 'Spread out and offer a forward pass.',
    lose: 'Pressure if you’re closest. If not, recover toward the middle.' },
  CM: { name: 'Central Midfielder', remember: 'Look before the ball arrives.',
    have: 'Scan before you receive. Open up and connect both sides of the field.',
    they: 'Protect the middle and help the two backs stay connected.',
    win: 'Choose: turn, pass forward, switch sides or keep the ball.',
    lose: 'Close the middle and support the nearest teammate.' },
  RM: { name: 'Right Midfielder', remember: 'Move to help, even when you don’t have the ball.',
    have: 'Start wide on the right. Combine, dribble or run behind.',
    they: 'Recover on the right. Tuck toward the middle when the ball is far away.',
    win: 'Get wide, or move into the space behind their defenders.',
    lose: 'Pressure if you’re closest. If not, recover and protect space.' },
  ST: { name: 'Striker', remember: 'The first attacker is also our first defender.',
    have: 'Stay high to stretch their defense. Check toward the ball or run behind.',
    they: 'Start the press. Use an angled run to push the play toward one side.',
    win: 'Find a forward passing lane and make a run with a purpose.',
    lose: 'Press if you’re close and have support. If not, help block forward passes.' }
};

// Diagram points are [x, y] on a 300 by 198 field. Arrows: [from, to, 'pass' or 'run'].
export const situations = [
  { name: 'Build out under pressure', think: 'Where is the open teammate?',
    text: 'The keeper finds an open back, and the back looks for the midfielder. If the forward pass is blocked, go back through the keeper or switch sides. Never force a pass just because it was the plan.',
    alt: 'The keeper passes to the left center back, who passes to the central midfielder while two opponents press.',
    spots: { ST: [150, 36], LM: [45, 86], CM: [150, 82], RM: [255, 86], LCB: [92, 134], RCB: [208, 134], GK: [150, 170] },
    opponents: [[212, 66], [163, 122]], ball: [166, 156], arrows: [[[135, 161], [108, 144], 'pass'], [[104, 123], [136, 95], 'pass']] },
  { name: 'Create a two-versus-one', think: 'When should you dribble instead of pass?',
    text: 'The wide midfielder can pass inside and run past the defender, or dribble if the defender leaves space. The central midfielder supports the next pass. Another player covers the space left open.',
    alt: 'The left midfielder passes inside to the central midfielder and runs forward past one opponent.',
    spots: { ST: [160, 36], LM: [56, 92], CM: [134, 92], RM: [245, 88], LCB: [98, 138], RCB: [202, 138], GK: [150, 170] },
    opponents: [[84, 56]], ball: [70, 106], arrows: [[[74, 92], [117, 92], 'pass'], [[51, 75], [42, 34], 'run']] },
  { name: 'Press together', think: 'Who covers if your teammate presses?',
    text: 'The striker angles her run to push the ball wide. The nearest midfielder blocks the next pass, the other midfielders come in, and the backs cover behind. If they get past the press, recover. Don’t chase alone.',
    alt: 'The striker runs toward an opponent with the ball near the left sideline while the midfielders and backs shift across behind her.',
    spots: { ST: [128, 58], LM: [54, 98], CM: [112, 102], RM: [172, 98], LCB: [90, 140], RCB: [152, 140], GK: [146, 171] },
    opponents: [[36, 32], [162, 28], [82, 72]], ball: [52, 42], arrows: [[[111, 54], [66, 44], 'run']] }
];

export const questions = [
  ['One center back steps to the ball. Where does the other one go?', 'Behind her, to cover the middle. One steps, one covers. The keeper helps by talking.'],
  ['The ball is on the left and we’re defending. Should the right midfielder stay on her sideline?', 'No. She tucks in toward the middle so we stay connected. She gets wide again when we win the ball.'],
  ['You lose the ball and you’re the closest player. What now?', 'React within three seconds and pressure if it’s safe. Your teammates recover and cover behind you.'],
  ['We’re building from the back and the forward pass is blocked. What can you do?', 'Go back to the keeper or switch to the other side. Don’t force it.'],
  ['You’re out wide with the ball. When should you dribble instead of pass?', 'Dribble when the defender leaves you space. If she steps to you, pass inside and run past her.'],
  ['Who starts our press?', 'The striker. She angles her run to push the ball to one side, and everyone moves with her.']
];

export const words = [
  ['Scan', 'Look around before the ball gets to you.'],
  ['Side-on', 'Standing half-turned, so you can see the ball and the field ahead.'],
  ['Goal-side', 'Between the player you’re defending and our goal.'],
  ['Cover', 'Get behind a teammate who steps to the ball, in case she’s beaten.'],
  ['Press', 'Close down the player with the ball, together.'],
  ['Switch', 'Move the ball to the other side of the field.'],
  ['Tuck in', 'Move from the sideline toward the middle.'],
  ['Check to the ball', 'Move toward a teammate to get a pass.'],
  ['Run behind', 'Run into the space past their last defender.']
];
