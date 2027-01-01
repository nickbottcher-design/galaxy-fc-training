// Galaxy Goalkeeper Daily Development Program. The printable version is public/galaxy-goalkeeper-program.pdf.
// Fields: name, reps, skill (a key in videos.js), setup, steps, look, easier, harder.
export const core = [
  { name: 'Warm up', reps: '2 min', steps: ['Easy jog.', 'Side steps.', 'Arm circles.', 'Ankle movement.'] },
  { name: 'Ready position', reps: '5', skill: 'gkCatching', steps: ['Feet under shoulders, with soft knees.', 'Hands forward.', 'Hold it for a moment, relax, and reset.'], look: 'Her weight is forward, so she could move either way.' },
  { name: 'Balance', reps: '15 sec each foot + 4 hops', skill: 'gkFootwork', steps: ['Stand on one foot, then switch.', 'Do four small two-foot hops and land softly.'], look: 'Quiet landings with bent knees.' },
  { name: 'Shuffle and set', reps: '5 each way', skill: 'gkFootwork', setup: 'Two cones, about 2 yards to each side of her.', steps: ['Shuffle 2 yards to one side.', 'Freeze in the set position.', 'Catch a soft toss, then go the other way.'], look: 'Her feet stop before the catch. They don’t cross or click together.', easier: 'Leave out the catch.' },
  { name: 'Forward and back', reps: '5 cycles', skill: 'gkFootwork', steps: ['Take 2 quick steps forward.', 'Take 2 quick steps back.', 'Set.'], look: 'Small steps, with her hands ready the whole time.' },
  { name: 'Toss and catch', reps: '10', skill: 'gkHome', setup: 'Use a smaller soft ball if you have one.', steps: ['Toss the ball up to herself.', 'Catch it with two hands.'], look: 'She watches the ball all the way into her hands.', harder: 'Clap once before the catch if she’s comfortable.' },
  { name: 'Around the waist', reps: '5 each way', skill: 'gkHome', steps: ['Move the ball around her waist from hand to hand.', 'Switch directions.'], look: 'Head up, if she can do it without looking.' },
  { name: 'Ground balls', reps: '5', skill: 'gkCatching', setup: 'A parent rolls the ball gently, or use a wall.', steps: ['Get behind the roll.', 'Scoop it up with both hands.', 'Secure it to her body.'], look: 'Her body is behind the ball in case it slips through her hands.' },
  { name: 'Waist and chest catches', reps: '5 each', skill: 'gkCatching', setup: 'A soft toss from a parent, or a wall rebound.', steps: ['Get set.', 'Put her hands behind the ball.', 'Catch it and bring it in.'], look: 'Clean, quiet hands.' },
  { name: 'High catches', reps: '5', skill: 'gkCatching', steps: ['Toss the ball gently above her head.', 'Catch it with two hands, keeping her feet on the ground.'], look: 'She catches it out in front where she can see it.' },
  { name: 'Ball at feet', reps: '10 each foot', skill: 'passing', setup: 'A wall or a parent.', steps: ['Make a controlled pass.', 'Get back into a balanced stance before the return.'], look: 'Both feet get the same number of passes.' },
  { name: 'Scan and call', reps: '5', skill: 'scanning', setup: 'Two targets, one to each side.', steps: ['Look left and right before receiving.', 'Call the open target out loud.'], look: 'The look comes before the ball does.' }
];

export const blockA = [
  { name: 'Reaction catch', reps: '5 each way', skill: 'gkHome', setup: 'A wall for gentle rebounds, or a parent to toss left and right.', steps: ['Start set.', 'React to the ball and catch it.', 'Reset before the next one.'], look: 'She tracks the rebound and gets set again.' },
  { name: 'Bounce catch', reps: '5', skill: 'gkCatching', steps: ['Let the ball bounce in front of her.', 'Read the bounce.', 'Secure the ball.'], look: 'She moves to the ball instead of waiting for it.' },
  { name: 'Collect and reset', reps: '5', skill: 'gkCatching', steps: ['Collect a ground roll.', 'Stand up.', 'Get set for the next gentle ball.'], look: 'She’s set before the second ball comes.' },
  { name: 'Low collapse save (coach approval first)', reps: '3 each side', skill: 'gkDiving', setup: 'Safe, soft grass. Only do this one after a coach has taught it and approved it for home.', steps: ['Start low.', 'Land softly on her side, not on her elbow or stomach.', 'Secure the ball.'], look: 'Skip this drill if a coach hasn’t approved it yet.' }
];

export const blockB = [
  { name: 'Receive a back pass', reps: '5 each way', skill: 'touch', setup: 'Two gates, one to each side. A parent or wall sends the ball.', steps: ['Scan before the ball comes.', 'Take her first touch through either open gate.', 'Pass.'], look: 'The first touch goes away from pressure.' },
  { name: 'Goal kick to a target', reps: '5 each foot', skill: 'gkKicks', setup: 'A still ball and a cone gate a short distance away.', steps: ['Plant beside the ball.', 'Make a short, accurate pass through the gate.', 'Switch feet.'], look: 'Accuracy first. Distance comes later.' },
  { name: 'Underarm bowling throw', reps: '4', skill: 'gkThrowing', setup: 'A wide cone gate 5 yards away. Keep the throwing area clear. This is the default for short passes.', steps: ['Hold the ball low in the right hand.', 'Step forward with the left foot and bend slightly at the knees and hips.', 'Swing the right arm forward and release close to the ground, so the ball rolls through the gate.'], look: 'Step, low release, point to the target.', harder: 'Move toward 10 yards once she’s accurate.' },
  { name: 'Overarm throw', reps: '4', skill: 'gkThrowing', setup: 'A partner or safe target 5–8 yards away. This one is for a teammate farther away.', steps: ['Start side-on with the ball in the right hand.', 'Step with the left foot and rotate the hips and shoulders.', 'Bring the arm smoothly forward, release above shoulder level, and finish toward the target.'], look: 'Step, rotate, release, follow through. Smooth, not maximum effort.', harder: 'Add distance only as accuracy and comfort improve. Have a coach review her technique before longer throws.' },
  { name: 'Sidearm throw (optional, coach taught)', reps: 'Replaces some overarm throws', skill: 'gkThrowing', setup: 'Use this only after she has shown the technique to a coach. It replaces some overarm throws. Don’t add extra.', steps: ['Support the ball securely and step toward the target with the left foot.', 'Turn the hips and shoulders.', 'Sweep the right arm smoothly forward from a comfortable side position and release toward the target.'], look: 'Smooth turn, controlled release. Never force the arm straight or whip it.' }
];

export const practice = [
  { name: 'Angles and depth', reps: '5 each side', skill: 'gkAngles', steps: ['The server changes position across the goal.', 'The keeper adjusts to cover both posts.', 'She sets before the shot. The coach adjusts her depth.'] },
  { name: 'Near post and far post', reps: '5 each side', skill: 'gkAngles', steps: ['Serve soft shots to both sides.', 'The keeper moves early, sets and protects the goal.'], look: 'No guessing.' },
  { name: 'Low collapse saves', reps: '3 each side', skill: 'gkDiving', setup: 'Soft ground, with the coach controlling the service.', steps: ['Teach the side landing.', 'Secure the ball.'] },
  { name: 'Parry and redirect', reps: '5', skill: 'gkDiving', setup: 'Soft, coach-controlled service. Use this when a catch isn’t possible.', steps: ['Open the hands.', 'Guide the ball away from the center of the goal.'] },
  { name: 'Second save', reps: '5 sequences', skill: 'gkHome', steps: ['Make a soft first save.', 'Recover to her feet.', 'Get set before the second ball is served.'] },
  { name: 'High balls and crosses', reps: '5', skill: 'gkCatching', setup: 'Gentle tosses from different angles, with nobody challenging for the ball.', steps: ['Call “Keeper!”', 'Track the ball.', 'Secure it.'], look: 'The coach teaches takeoff and landing before any jumping catches.' },
  { name: '1v1 decisions', reps: '5', skill: 'gkAngles', setup: 'The attacker dribbles slowly. No contact.', steps: ['The keeper closes the space under control, or holds her position.', 'She collects only loose balls.'] },
  { name: 'Back pass under pressure', reps: '5 each way', skill: 'touch', steps: ['The server passes and follows slowly.', 'The keeper scans.', 'She plays to the open gate with either foot, or safely resets.'] },
  { name: 'Sweeper keeper', reps: '5', skill: 'gkAngles', steps: ['The coach rolls a loose ball behind the defenders.', 'The keeper reads it.', 'She comes forward and passes, or holds her position.'] },
  { name: 'Goal kicks and build-out', reps: '5 each side', skill: 'buildOut', steps: ['Play short ground passes to the left or right back.', 'Choose the open player, or reset.', 'Work both feet.'] },
  { name: 'Throws and quick restarts', reps: '4 each', skill: 'gkThrowing', steps: ['Scan and call the target.', 'Use a bowling throw or a comfortable overarm throw.'], look: 'Coach-taught sidearm throws can replace some of the overarm throws.' }
];

export const focus = [
  ['Ready position, hands, balance', 'Slow service and predictable directions.'],
  ['Quick feet and ground saves', 'Set before the ball arrives, in both directions.'],
  ['Low saves and recovery', 'A coach approves diving before she practices it at home.'],
  ['Reactions and high catches', 'Different service directions. No contested balls in the air.'],
  ['Angles and 1v1 decisions', 'The coach adds positioning, and when to hold or close.'],
  ['Passing and goal kicks', 'Both feet. Accurate short passes before longer ones.'],
  ['Throws and pressure', 'Read the open target. Count smooth, accurate throws.'],
  ['Review and confidence', 'Repeat the Week 1 skills and compare control and decisions.']
];
