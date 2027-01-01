// 2-Day Workout with the Ball. The printable version is public/galaxy-2-day-workout.pdf.
const warmup = { name: 'Warm-up', reps: '4 min', steps: ['Jog.', 'Jumping jacks.', 'High knees and butt kicks.', 'Side shuffles.'] };
const cooldown = { name: 'Cooldown', reps: '2 min', steps: ['Walk slowly and relax.'] };

export const twoDayPlan = [
  { id: 'two-day-1', parts: [
    [warmup,
      { name: 'Quick feet', reps: '2 × 15 sec', skill: 'speed', steps: ['Take tiny, fast steps in place.'], look: 'Light on the balls of her feet.' },
      { name: 'Line hops', reps: '2 × 10 sec each', skill: 'speed', setup: 'Any line on the ground.', steps: ['Hop forward and back over the line.', 'Then hop side to side.'], look: 'Small, quiet hops.' },
      { name: 'Jump rope', reps: '2 × 20 sec', skill: 'speed', steps: ['Use a real rope or a pretend one.'] },
      { name: '5-yard sprints', reps: '3', skill: 'speed', steps: ['Sprint 5 yards at full speed.', 'Walk back.', 'Rest 30–45 seconds.'], look: 'Go fast, then really rest.' },
      { name: '10-yard sprints', reps: '3', skill: 'speed', steps: ['Sprint 10 yards at full speed.', 'Walk back.', 'Rest 1 minute.'] },
      { name: 'Broad jumps', reps: '5', skill: 'speed', steps: ['Jump forward off two feet.', 'Land softly on two feet.'], look: 'Knees bend on the landing. She sticks it before the next one.' },
      { name: 'Skater hops', reps: '5 each side', skill: 'speed', steps: ['Hop sideways onto one foot.', 'Pause and balance.', 'Hop back the other way.'] },
      { name: 'Endurance', reps: '5 rounds', steps: ['Easy jog for 30 seconds.', 'Walk for 30 seconds.'] }],
    [{ name: 'Toe taps', reps: '2 × 30 sec', skill: 'control', steps: ['Tap the top of the ball, switching feet.'], look: 'The ball barely moves.' },
      { name: 'Side to side', reps: '2 × 30 sec', skill: 'control', steps: ['Tap the ball between the insides of both feet.'] },
      { name: 'Sole rolls', reps: '30 sec each foot', skill: 'control', steps: ['Roll the ball across with the bottom of one foot.', 'Stop it with the other.'] },
      { name: 'Cone weave', reps: '2 each foot, 2 both', skill: 'dribbling', setup: 'Five cones, one big step apart.', steps: ['Weave through with small touches.', 'Do two trips with each foot, then two using both.'] },
      { name: 'Pull-back turn', reps: '3 each foot', skill: 'pullback', steps: ['Dribble 5 yards.', 'Pull the ball back with the bottom of the foot.', 'Burst away.'] },
      { name: 'Inside cut', reps: '3 each foot', skill: 'cuts', steps: ['Dribble 5 yards.', 'Cut the ball with the inside of the foot.', 'Burst away.'] },
      { name: 'Outside cut', reps: '3 each foot', skill: 'cuts', steps: ['Dribble 5 yards.', 'Cut the ball with the outside of the foot.', 'Burst away.'] },
      cooldown]
  ] },
  { id: 'two-day-2', parts: [
    [warmup,
      { name: 'Clap and go', reps: '4', skill: 'speed', steps: ['A parent claps.', 'Sprint 5 yards.', 'Rest 30 seconds.'] },
      { name: 'Point and go', reps: '4', skill: 'speed', steps: ['A parent points left or right.', 'Sprint 5 yards that way.', 'Rest 30 seconds.'] },
      { name: 'Stop and turn', reps: '2 each way', skill: 'speed', steps: ['Sprint 5 yards and stop low.', 'Turn and sprint back.', 'Rest 45 seconds.'], look: 'She sinks her hips to stop.' },
      { name: 'Squats', reps: '10', skill: 'strength', steps: ['Sit the hips back.', 'Stand tall.'], look: 'Heels stay on the ground.' },
      { name: 'Push-ups', reps: '5', skill: 'strength', steps: ['Keep the body straight.', 'Lower, then push up.'], easier: 'Hands on a wall is fine.' },
      { name: 'Reverse lunges', reps: '5 each leg', skill: 'strength', steps: ['Step back.', 'Bend both knees.', 'Stand up.'], easier: 'Hold a wall or a parent’s hand for balance.' },
      { name: 'Glute bridges', reps: '10', skill: 'strength', steps: ['Lie on her back with knees bent.', 'Lift the hips, then lower.'] },
      { name: 'Calf raises', reps: '15', steps: ['Rise onto the toes.', 'Lower slowly.'] },
      { name: 'Bird dogs', reps: '6 each side', skill: 'strength', steps: ['Start on hands and knees.', 'Reach the opposite arm and leg.', 'Come back and switch.'], look: 'Her back stays flat.' },
      { name: 'Plank', reps: '20 sec', skill: 'strength', steps: ['Keep the body straight.', 'Keep breathing.'], easier: 'Drop the knees to the ground.' },
      { name: 'Single-leg balance', reps: '20 sec each leg', steps: ['Stand on one foot with a soft knee.'] }],
    [{ name: 'Two-touch passes', reps: '20 each foot', skill: 'wall', steps: ['Pass to the wall.', 'Stop it, then pass again.'] },
      { name: 'One-touch passes', reps: '10 each foot', skill: 'wall', steps: ['Stand closer.', 'Pass it right back.'] },
      { name: 'Touch to the side', reps: '10 each way', skill: 'touch', steps: ['Take the first touch left or right.', 'Then pass.'] },
      { name: 'Toss and trap', reps: '5 each foot', skill: 'touch', steps: ['Toss the ball up.', 'Bring it down softly with the foot.'], look: 'Her foot gives a little as the ball lands.' },
      { name: 'Juggling', reps: '3 min', skill: 'juggling', steps: ['Use both feet.', 'Write down her best score each week.'], easier: 'A bounce between touches is fine.' },
      cooldown]
  ] }
];
