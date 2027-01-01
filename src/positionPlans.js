// Drills for the 30-day position program. Fields match winterPlan.js.
export const plans = [
  { name: 'Center Mid', focus: 'Scanning and passing', drills: [
    { name: 'Scan and receive', skill: 'scanning', setup: 'Stand about five steps from a wall or partner.',
      steps: ['Pass to the wall or partner.', 'Before the return arrives, glance over a shoulder.', 'Take your first touch across your body, then pass back.'],
      look: 'Look while the ball is traveling away from you. Your eyes are back on it before it arrives.', easier: 'Say “look” out loud as you pass.', harder: 'Have someone behind you hold up fingers, and call the number.' },
    { name: 'Pass through a gate', skill: 'passing', setup: 'Two cones about two feet apart, 7–10 feet away.',
      steps: ['Take one touch to set yourself.', 'Plant beside the ball and pass through the gate.', 'Switch feet every few passes.'],
      look: 'Firm ankle, and a ball that rolls flat.', easier: 'Widen the gate.', harder: 'Step back after three clean passes in a row.' },
    { name: 'Turn into space', skill: 'touch', setup: 'A partner with the ball, and open space on both sides of you.',
      steps: ['Your partner points left or right as they pass.', 'Check over your shoulder.', 'Turn toward the open side if you have room.'],
      look: 'Stand side-on, so the turn is already half done.', easier: 'Your partner points before passing.', harder: 'Your partner walks in behind you. Turn if there’s room, and pass back if there isn’t.' },
    { name: 'Switch the play', skill: 'passing', setup: 'A gate on each side of you, about six steps away. A partner passes from one side.',
      steps: ['Receive from your partner.', 'Open your hips so you can see the far side.', 'Pass through the opposite gate.'],
      look: 'The first touch goes across your body toward the far gate.', easier: 'Use an extra touch to get set.', harder: 'Do it in two touches.' },
    { name: 'Pass and move', skill: 'wall', setup: 'A wall or partner, with room to move.',
      steps: ['Pass the ball.', 'Move two steps to a new angle.', 'Show where you want it, and ask for it again.'],
      look: 'Stay in the middle of your space. Two steps is enough to get open.', easier: 'Stop the ball between passes.', harder: 'Look over your shoulder each time you move.' }
  ] },
  { name: 'Striker', focus: 'Movement and finishing', drills: [
    { name: 'Finish after one setup touch', skill: 'finishing', setup: 'A goal, or a gate on a safe wall, about eight steps away.',
      steps: ['Roll the ball forward and take a small setup touch.', 'Plant beside the ball.', 'Aim a controlled shot at a corner.'],
      look: 'Chest over the ball keeps the shot low.', easier: 'Move closer.', harder: 'Call the corner before you shoot.' },
    { name: 'Check away, then come back', skill: 'backToGoal', setup: 'A cone as the defender, and a partner with the ball.',
      steps: ['Start near the cone.', 'Take two steps away, then check back quickly to meet the pass.', 'Turn and finish.'],
      look: 'Go slow on the way out and fast on the way back.', easier: 'Settle the ball before you turn.', harder: 'Change the direction you check away each time.' },
    { name: 'Turn to goal', skill: 'backToGoal', setup: 'Stand with your back to the goal. A partner or wall sends the ball.',
      steps: ['Look over your shoulder before the ball comes.', 'Take your first touch to the open side.', 'Shoot low.'],
      look: 'One touch should get you turned.', easier: 'Use two touches to turn.', harder: 'A parent stands behind you and blocks one side.' },
    { name: 'Time your run', skill: 'finishing', setup: 'A cone as the defender, a partner with the ball, and a target.',
      steps: ['Start beside the cone.', 'Wait until your partner looks up to pass.', 'Run into the space and finish from the pass.'],
      look: 'Your run starts when your partner’s head comes up.', easier: 'Your partner says “go.”', harder: 'Bend your run around the cone.' },
    { name: 'Hold and lay off', skill: 'backToGoal', setup: 'A cone behind you as the defender, and a partner in front.',
      steps: ['Receive sideways, with the ball on the foot farthest from the cone.', 'Hold it for a second.', 'Lay it off to your partner and move for the return.'],
      look: 'Knees bent, and your body between the cone and the ball.', easier: 'Stop the ball before the layoff.', harder: 'Lay it off with one touch and spin into space.' }
  ] },
  { name: 'Winger', focus: '1v1 moves and cutbacks', drills: [
    { name: 'Change speed past a cone', skill: 'moves', setup: 'One cone, with open space behind it.',
      steps: ['Dribble toward the cone with small touches.', 'Drop your shoulder and take a touch past the cone.', 'Accelerate for three steps.'],
      look: 'Slow in, fast out.', easier: 'Walk in, then jog out.', harder: 'Go past the other side on the next rep.' },
    { name: 'Take the outside lane', skill: 'dribbling', setup: 'A cone near a sideline, or a line of shoes.',
      steps: ['Dribble at the cone.', 'Push the ball down the line with the outside of your foot.', 'Sprint onto it and keep it in bounds.'],
      look: 'The push is about two steps long. You should be the first one to it.', easier: 'Make the lane wider.', harder: 'Work on the left side with your left foot.' },
    { name: 'Cut inside', skill: 'cuts', setup: 'A cone as the defender, close to a sideline.',
      steps: ['Dribble down the line.', 'Use the inside of your foot to cut across the cone.', 'Look up before your next touch.'],
      look: 'Plant hard, and cut before you reach the cone.', easier: 'Slow down before the cut.', harder: 'Finish with a shot or pass after the cut.' },
    { name: 'Play a low cutback', skill: 'cutbacks', setup: 'An end line marked with cones, and a gate behind you toward the middle.',
      steps: ['Carry the ball to the end line.', 'Look up to find the gate.', 'Pass back along the ground through it.'],
      look: 'Get your hips around so the pass goes backward, not straight across.', easier: 'Stop the ball before you pass.', harder: 'Do it at speed, or have a partner run onto the pass.' },
    { name: 'Pick your move', skill: 'moves', setup: 'A cone near a sideline. A partner stands behind it.',
      steps: ['Dribble at the cone.', 'Your partner points to the open side as you get there.', 'Go down the line or cut inside, then accelerate.'],
      look: 'Your head is up on the way in, so you see the signal.', easier: 'Your partner points early.', harder: 'Your partner defends at a walk instead of pointing.' }
  ] },
  { name: 'Defender', focus: '1v1 defending and build-out', drills: [
    { name: 'Close down under control', skill: 'defending', setup: 'A cone as the attacker, about eight steps away.',
      steps: ['Jog toward the cone.', 'Slow down with short steps before you get there.', 'Bend your knees and turn slightly sideways, about an arm’s length away.'],
      look: 'You could change direction at any moment.', easier: 'Walk it, and freeze in your stance.', harder: 'A partner dribbles left or right as you arrive.' },
    { name: 'Show the attacker wide', skill: 'defending', setup: 'A cone goal behind you, and a partner with the ball.',
      steps: ['Your partner dribbles slowly toward the goal.', 'Stay between the ball and the goal.', 'Move sideways to guide them toward the touchline.'],
      look: 'Side-on, moving your feet, and not diving in.', easier: 'Your partner walks with the ball.', harder: 'Your partner tries to cut back inside.' },
    { name: 'Receive from the keeper', skill: 'buildOut', setup: 'A partner as the keeper, with you wide to one side.',
      steps: ['Open your body so you can see the field.', 'Receive on the foot farthest from the keeper.', 'Take your first touch forward toward a safe passing lane.'],
      look: 'Look upfield before the ball gets to you.', easier: 'Stop the ball, then look.', harder: 'Do it on both sides, then dribble out and pass left or right.' },
    { name: 'Recover toward goal', skill: 'defending', setup: 'A cone as the attacker, and a goal behind you.',
      steps: ['Start beside the cone.', 'Run back toward your own goal first.', 'Turn to face the ball and close the space under control.'],
      look: 'Get goal-side before you think about the ball.', easier: 'Jog the recovery.', harder: 'A partner dribbles toward the goal as you recover.' },
    { name: 'Choose a safe outlet', skill: 'buildOut', setup: 'Two passing gates. A partner passes to you, then stands in one lane.',
      steps: ['Receive the ball with your head up.', 'See which gate your partner blocks.', 'Pass through the open one.'],
      look: 'A calm first touch away from pressure.', easier: 'Your partner picks a lane before passing.', harder: 'Your partner moves late, or blocks both so you have to dribble out.' }
  ] }
];

export const weeks = [
  { start: 1, end: 7, name: 'Foundation', cue: 'Work slowly through two sets of five reps. Reset after each rep.' },
  { start: 8, end: 14, name: 'Build intensity', cue: 'Do two sets of six reps. Make the next action quicker once the first touch is under control.' },
  { start: 15, end: 21, name: 'Add pressure', cue: 'Do three sets of five reps. Ask a partner to add light pressure or give you a late visual cue.' },
  { start: 22, end: 30, name: 'Apply and refine', cue: 'Do two sets of six reps. Alternate feet and choose the direction based on the space you see.' }
];
