// The eight-week winter plan. Each week has three sessions: first drill, second drill, challenge.
// Drill fields: name, skill (a key in videos.js), setup, steps, look, easier, harder. Challenges use score.
export const winterWeeks = [
  { title: 'Dribble under control', sessions: [
    [
      { name: 'Cone weave', skill: 'dribbling', setup: 'Four cones in a line, about two big steps apart.',
        steps: ['Dribble in and out of the cones using small touches.', 'Go around the last cone and weave back.', 'Use the right foot only, then the left foot only, then both.'],
        look: 'The ball stays within a step of her feet, and her knees stay soft.', easier: 'Spread the cones out and walk it.', harder: 'Move the cones closer together and look up after each one.' },
      { name: 'Stop and go', skill: 'control', setup: 'An open lane about 10 steps long.',
        steps: ['Dribble forward at a jog.', 'Stop the ball dead with the bottom of one foot.', 'Push off again with the other foot and take two quick steps.'],
        look: 'She stops the ball with a light tap on top. Her weight stays on her standing foot.', easier: 'Walk, and stop the ball every three steps.', harder: 'A parent calls “stop” and “go” at random.' },
      { name: 'Gate count', skill: 'dribbling', setup: 'Two gates, each made from two cones about two feet apart. Put them five steps from each other.',
        steps: ['Start the clock for 30 seconds.', 'Dribble through one gate, turn, and go through the other.', 'Rest, then try again.'],
        score: 'Count a gate only if the ball is close enough for another touch. Write down her best number, because she’ll repeat this in Week 8.' }
    ],
    [
      { name: 'Inside and outside', skill: 'dribbling', setup: 'A lane about 10 steps long and two steps wide.',
        steps: ['Touch the ball with the inside of the right foot, then the outside of the same foot.', 'Zigzag down the lane like that.', 'Come back using only the left foot.'],
        look: 'Toe pointed down and slightly in for the outside touch.', easier: 'Stand still and tap the ball inside and outside.', harder: 'Two touches inside, two outside, without slowing down.' },
      { name: 'Change speed', skill: 'dribbling', setup: 'One cone, with about 10 steps of open space behind it.',
        steps: ['Take small, slow touches up to the cone.', 'At the cone, push the ball about two steps into the open space.', 'Sprint onto it, then slow down and bring it back under control.'],
        look: 'You can see two clear speeds: slow, then fast.', easier: 'Jog onto the ball instead of sprinting.', harder: 'Push with the outside of the foot, and switch feet each time.' },
      { name: 'Round the cone and burst', skill: 'dribbling', setup: 'One cone in the middle and a gate off to each side, five steps away.',
        steps: ['Dribble up to the cone and go around it.', 'Pick either gate and burst through it.', 'Go back to the start and pick the other gate next time.'],
        score: 'One point for each gate she gets through with the ball still close.' }
    ],
    [
      { name: 'Both-foot weave', skill: 'dribbling', setup: 'Four cones in a line, about two big steps apart.',
        steps: ['Go past the first cone with the right foot.', 'Switch to the left foot for the next cone.', 'Keep changing feet all the way down and back.'],
        look: 'The foot farthest from the cone does the work, so her body is between the cone and the ball.', easier: 'Use two cones and walk.', harder: 'Time a clean trip down and back, then try to match it.' },
      { name: 'Head-up dribble', skill: 'scanning', setup: 'A small square she can dribble in. A parent stands outside it.',
        steps: ['Dribble anywhere in the square with small touches.', 'The parent holds up fingers and changes the number often.', 'She calls out the number without stopping the ball.'],
        look: 'Quick looks up between touches, and eyes back on the ball for the touch.', easier: 'Look up only after stopping the ball.', harder: 'The parent walks around the square while holding up numbers.' },
      { name: 'Choose a gate', skill: 'dribbling', setup: 'Three or four gates spread around the yard. Shoes work if you’re short on cones.',
        steps: ['Dribble in the middle of the gates.', 'Look up, choose a gate on the move, and go through it.', 'Choose a different gate each time.'],
        score: 'Count gates in 30 seconds. The same gate twice in a row doesn’t count.' }
    ]
  ] },
  { title: 'Turn away from pressure', sessions: [
    [
      { name: 'Pullback', skill: 'pullback', setup: 'Two cones about six steps apart.',
        steps: ['Dribble to a cone.', 'Plant one foot beside the ball and put the bottom of the other foot on top.', 'Roll the ball back, turn with it, and dribble to the other cone.'],
        look: 'She turns her whole body so she can see the ball the entire time.', easier: 'Do it standing still, then walking.', harder: 'Pull back with the left foot every other turn.' },
      { name: 'Inside cut', skill: 'cuts', setup: 'The same two cones, about six steps apart.',
        steps: ['Dribble to the cone.', 'Reach around the ball and cut it back across her body with the inside of the foot.', 'Step into the new direction and take two quick touches.'],
        look: 'She bends her knees and plants firmly before the cut.', easier: 'Stop the ball first, then cut it.', harder: 'Jog in faster and cut with a single touch.' },
      { name: 'Turn and go', skill: 'cuts', setup: 'One cone, with space behind her to escape.',
        steps: ['Dribble at the cone.', 'Pick a pullback or an inside cut.', 'Take two quick steps out of the turn.'],
        score: 'One point for a clean turn, and a second point if the two steps after it are fast.' }
    ],
    [
      { name: 'Outside cut', skill: 'cuts', setup: 'Two cones about six steps apart.',
        steps: ['Dribble to the cone.', 'Step slightly past the ball and hook it away with the outside of the foot.', 'Accelerate back to the start.'],
        look: 'The turn and the first step happen together.', easier: 'Walk through it and use two small touches.', harder: 'Alternate feet every turn.' },
      { name: 'Turn both ways', skill: 'cuts', setup: 'One cone in the middle. Start from a different spot each time.',
        steps: ['Dribble in from the left, the right, or straight on.', 'Turn away to the right on one rep and to the left on the next.', 'Get three steps clear before resetting.'],
        look: 'The turn to her weaker side gets just as many tries.', easier: 'Do three in a row to one side, then switch.', harder: 'A parent calls “left” or “right” as she gets to the cone.' },
      { name: 'Three turns', skill: 'pullback', setup: 'A space about five steps wide.',
        steps: ['Pick three turns: pullback, inside cut, outside cut.', 'Do them one after another in any order.', 'Change the order on the next try.'],
        score: 'Count how many sets of three she finishes with the ball close enough to play after each turn.' }
    ],
    [
      { name: 'Cone defender', skill: 'cuts', setup: 'One cone as the defender, with a gate about three steps to each side of it.',
        steps: ['Dribble straight at the cone.', 'Turn before she gets there, about one big step away.', 'Dribble out through a side gate.'],
        look: 'She turns early. If the ball bumps the cone, she waited too long.', easier: 'Put a second cone down to show where to turn.', harder: 'Approach faster and use a different turn each time.' },
      { name: 'Moving defender', skill: 'cuts', setup: 'Two gates a few steps apart. A parent stands between them.',
        steps: ['She dribbles toward the parent.', 'The parent walks toward one gate.', 'She turns and goes through the other one.'],
        look: 'Her head comes up before the turn, so she’s reading the parent.', easier: 'The parent picks a side early.', harder: 'The parent waits until she’s two steps away.' },
      { name: 'Beat the closing gate', skill: 'pullback', setup: 'Two gates. A parent stands near them, ready to step in.',
        steps: ['She dribbles in the middle.', 'The parent walks over to close one gate.', 'She looks up, turns, and gets out of the open one.'],
        score: 'One point each time she’s out before the parent closes the gate. Play to five.' }
    ]
  ] },
  { title: 'Pass with accuracy', sessions: [
    [
      { name: 'Gate passing', skill: 'passing', setup: 'A gate about two feet wide, 5–7 feet away, with a wall or partner behind it.',
        steps: ['Plant the standing foot beside the ball, toes toward the gate.', 'Lock the ankle and pass with the inside of the foot.', 'Follow through toward the gate.'],
        look: 'The ball rolls flat without bouncing.', easier: 'Move closer or widen the gate.', harder: 'Take a big step back after three clean passes in a row.' },
      { name: 'Switch feet', skill: 'passing', setup: 'The same gate and distance.',
        steps: ['Make three passes with the right foot.', 'Make three with the left.', 'Keep switching, and change the distance if one foot needs it.'],
        look: 'The left foot uses the same plant and locked ankle as the right.', easier: 'Move closer for the weaker foot.', harder: 'Switch feet on every pass.' },
      { name: '10-pass test', skill: 'passing', setup: 'The same gate. Measure the distance in steps.',
        steps: ['Take 10 passes at the gate.', 'Use both feet.', 'Rest and try once more.'],
        score: 'Count how many of the 10 roll cleanly through. Write down the score and the distance for Week 8.' }
    ],
    [
      { name: 'Wall or partner passing', skill: 'wall', setup: 'Stand about five steps from a safe wall or a partner.',
        steps: ['Pass with the inside of the foot.', 'Settle the return so it stops just in front of her.', 'Look up and pass again.'],
        look: 'She’s on her toes and moving her feet to get behind the ball.', easier: 'Stand closer and pass softly.', harder: 'Settle with one foot and pass with the other.' },
      { name: 'Two-touch rhythm', skill: 'wall', setup: 'The same spot.',
        steps: ['First touch: push the ball slightly out in front and to the side.', 'Second touch: pass it back.', 'Keep an even “touch, pass, touch, pass” beat.'],
        look: 'The first touch sets up the pass, so she doesn’t need an extra one.', easier: 'Allow three touches.', harder: 'Right foot sets, left foot passes. Then swap.' },
      { name: 'Rally', skill: 'wall', setup: 'The same spot.',
        steps: ['Start passing and receiving.', 'Keep the rally going for as long as she can control it.', 'Start over when the ball gets away.'],
        score: 'Count the controlled pass-and-receive reps in a row. Try to beat it by one.' }
    ],
    [
      { name: 'Pass and move', skill: 'wall', setup: 'A wall or partner, with room to move side to side.',
        steps: ['Pass the ball.', 'Right away, shuffle a step or two to the side.', 'Receive from the new angle and pass again.'],
        look: 'She moves as soon as the ball leaves her foot.', easier: 'Settle the ball, then move.', harder: 'Move to a different side each time, and call for the ball.' },
      { name: 'Pass on the move', skill: 'passing', setup: 'A wall or partner, with a few steps of space.',
        steps: ['Roll the ball gently across her body with one foot.', 'Step beside it while it’s still moving.', 'Pass with the other foot.'],
        look: 'The plant foot lands beside the moving ball, not behind it.', easier: 'Roll it a very short way.', harder: 'Take two dribbles first, then pass without stopping.' },
      { name: 'Two targets', skill: 'passing', setup: 'Two gates or wall marks about four steps apart.',
        steps: ['Pass to the first target.', 'Move to a new spot.', 'Pass to the second target, and keep switching.'],
        score: 'One point for a hit. Passing from the same spot twice in a row scores zero.' }
    ]
  ] },
  { title: 'Take a first touch into space', sessions: [
    [
      { name: 'Receive to the side', skill: 'touch', setup: 'A gate on her left and a gate on her right, each two steps away. A wall or partner sends the ball.',
        steps: ['Get ready on her toes as the pass comes.', 'Guide the ball toward one gate with the inside or outside of the foot.', 'Follow it through the gate.'],
        look: 'The touch moves the ball to the side instead of stopping it under her.', easier: 'Roll the pass slower.', harder: 'Get through the gate in just two touches.' },
      { name: 'Receive and pass back', skill: 'touch', setup: 'A wall or partner about five steps away.',
        steps: ['Take the first touch sideways.', 'Step to the ball.', 'Pass back from the new angle.'],
        look: 'The first touch lands about one step away, ready to pass.', easier: 'Use three touches.', harder: 'Touch with the left, pass with the left. Then the same on the right.' },
      { name: 'Six clean touches', skill: 'touch', setup: 'The same setup, with a gate on each side.',
        steps: ['Receive and touch to the left.', 'Receive and touch to the right.', 'Keep alternating for six passes.'],
        score: 'Count the clean touches out of six. Clean means she can play it again in one step.' }
    ],
    [
      { name: 'Look before the pass', skill: 'scanning', setup: 'A wall or partner in front and a gate on each side, slightly behind her.',
        steps: ['Before the ball comes, look over a shoulder at a gate.', 'Bring her eyes back to the ball.', 'Receive it and go to the gate she saw.'],
        look: 'The look happens before the ball arrives.', easier: 'Say “look” out loud before each pass.', harder: 'Check both shoulders before every pass.' },
      { name: 'Open up', skill: 'touch', setup: 'A wall or partner in front, with open space behind her.',
        steps: ['Stand slightly side-on, like a door that’s half open.', 'Let the ball come to the foot farther from the passer.', 'Guide it into the space behind with the inside of that foot.'],
        look: 'Her hips are already turned before the ball gets there.', easier: 'Start fully sideways.', harder: 'Start facing the passer and open up while the ball is rolling.' },
      { name: 'Find the exit', skill: 'scanning', setup: 'Two gates and a parent with the ball.',
        steps: ['The parent points to an exit.', 'The parent rolls the pass.', 'She takes her first touch toward that exit.'],
        score: 'One point if the first touch goes toward the right gate. Two if she gets through it in two more touches.' }
    ],
    [
      { name: 'Receive across the body', skill: 'touch', setup: 'A wall or partner about five steps away, with space on both sides.',
        steps: ['Stand side-on to the pass.', 'Let the ball roll across to the far foot.', 'Push it forward with the inside of that foot.'],
        look: 'She’s patient and doesn’t jab at it with the closest foot.', easier: 'Roll the pass slowly and point to the far foot.', harder: 'Receive on the left foot for one full round.' },
      { name: 'Take the next action', skill: 'touch', setup: 'One gate to dribble through and one target to pass to.',
        steps: ['Receive with a touch into space.', 'Dribble through the gate on one rep.', 'Pass to the target on the next.'],
        look: 'There’s no pause between the first touch and what comes next.', easier: 'Tell her which one before the pass.', harder: 'Call “dribble” or “pass” while the ball is rolling.' },
      { name: 'You choose', skill: 'touch', setup: 'The same gate and target.',
        steps: ['Receive the ball.', 'See where the first touch takes her.', 'Dribble or pass, whichever is easier from there.'],
        score: 'One point when the action matches the touch. Ask her why she picked it.' }
    ]
  ] },
  { title: 'Protect the ball and get out', sessions: [
    [
      { name: 'Shield beside a cone', skill: 'shielding', setup: 'One cone as the defender.',
        steps: ['Stand side-on between the cone and the ball.', 'Keep the ball on the foot farther from the cone.', 'Roll it back and forth with the bottom of that foot for five seconds, then switch sides.'],
        look: 'Knees bent, wide stance, and the ball on the far foot.', easier: 'Keep the ball still and just hold the position.', harder: 'Move in a slow circle around the cone while shielding.' },
      { name: 'Shield and turn', skill: 'shielding', setup: 'One cone, with a gate about three steps to each side.',
        steps: ['Shield beside the cone for two seconds.', 'Use a pullback or a cut to turn away.', 'Leave through a side gate.'],
        look: 'Her body stays between the cone and the ball through the whole turn.', easier: 'Pick the gate before she starts.', harder: 'Call the gate while she’s shielding.' },
      { name: 'Two seconds, then out', skill: 'shielding', setup: 'The same cone and gates.',
        steps: ['Protect the ball and count “one, two.”', 'Turn out to either side.', 'Dribble through the gate under control.'],
        score: 'One point for each clean exit. Use a different side each time.' }
    ],
    [
      { name: 'Receive with pressure behind', skill: 'backToGoal', setup: 'A wall sends the ball, or a second person passes. A parent starts one step behind her.',
        steps: ['Take a look over her shoulder.', 'Receive the ball on the far foot as the parent walks up.', 'Get side-on and protect it.'],
        look: 'She looks before the ball comes, then gets her body in the way.', easier: 'The parent stays still.', harder: 'The parent walks up on a different side each time.' },
      { name: 'Feel the space', skill: 'shielding', setup: 'The ball, and a parent standing close behind.',
        steps: ['Shield with soft knees and relaxed arms.', 'The parent rests a hand lightly on her shoulder and shifts from side to side.', 'She moves the ball away from the side the parent is on.'],
        look: 'Arms out for balance. No pushing or holding.', easier: 'The parent moves slowly and says which side.', harder: 'She keeps the ball moving the whole time.' },
      { name: 'Read and exit', skill: 'backToGoal', setup: 'Two gates, with a parent behind her.',
        steps: ['She shields the ball.', 'The parent steps to one side.', 'She turns out the other way and through a gate.'],
        score: 'One point each time she leaves on the open side. Play to five.' }
    ],
    [
      { name: 'Protect or escape', skill: 'shielding', setup: 'Start side-on beside a parent or cone, with the ball on the far foot.',
        steps: ['If the parent is close, shield.', 'If the parent backs off, turn and dribble away.', 'Reset and switch sides.'],
        look: 'She decides by looking, not guessing.', easier: 'The parent says “close” or “off.”', harder: 'The parent changes their mind once per round.' },
      { name: 'Turn and accelerate', skill: 'pullback', setup: 'One cone, with about eight steps of open space.',
        steps: ['Shield beside the cone.', 'Turn out with a pullback or cut.', 'Take one bigger touch into the space and run onto it.'],
        look: 'The first touch out of the turn is long enough to run onto.', easier: 'Jog out of the turn.', harder: 'Race a parent’s slow count of three to the end of the space.' },
      { name: 'Two-gate shield game', skill: 'shielding', setup: 'Two gates, with a parent as a walking defender.',
        steps: ['She starts with the ball, side-on to the parent.', 'She protects it until there’s room.', 'She gets through either gate with control.'],
        score: 'Play 20-second rounds. One point per gate, then rest and go again.' }
    ]
  ] },
  { title: 'Beat a defender', sessions: [
    [
      { name: 'Body fake', skill: 'moves', setup: 'One cone as the defender.',
        steps: ['Dribble at the cone slowly.', 'Step to the left and drop the left shoulder, without touching the ball.', 'Take the ball to the right with the outside of the right foot. Then do it the other way.'],
        look: 'The lean is big enough that you’d believe it.', easier: 'Practice the step and lean without a ball.', harder: 'Do it at a jog, and alternate sides.' },
      { name: 'Fake and burst', skill: 'moves', setup: 'One cone, with open space behind it.',
        steps: ['Do the body fake.', 'Push the ball past the cone.', 'Take two quick steps after it.'],
        look: 'A slow approach and a fast exit.', easier: 'Make the fake, pause, then burst.', harder: 'Burst through a gate set three steps behind the cone.' },
      { name: 'Fake both ways', skill: 'moves', setup: 'One cone, with a gate behind it on each side.',
        steps: ['Fake left and go right through the gate.', 'Fake right and go left through the other one.', 'Keep switching.'],
        score: 'One point for a clean gate. Add a point if she does both sides in a row.' }
    ],
    [
      { name: 'Two-gate decision', skill: 'moves', setup: 'Two gates a few steps apart, with a parent in front of them.',
        steps: ['She dribbles toward the gates.', 'The parent walks to block one.', 'She goes through the other.'],
        look: 'Small touches while she’s deciding, then a bigger one to go.', easier: 'The parent blocks a gate before she starts.', harder: 'She adds a fake before she goes.' },
      { name: 'Change the timing', skill: 'moves', setup: 'The same gates and parent.',
        steps: ['She dribbles in as before.', 'The parent waits longer before choosing a side.', 'She keeps the ball close until one side opens.'],
        look: 'She stays patient and keeps the ball near her feet.', easier: 'The parent moves a little sooner.', harder: 'The parent pretends to go one way first.' },
      { name: 'Through the open gate', skill: 'moves', setup: 'The same gates and parent.',
        steps: ['Attack the gates.', 'Read which one is open.', 'Get through without knocking the ball too far ahead.'],
        score: 'One point if she can stop the ball within two steps of the gate. Play to five.' }
    ],
    [
      { name: 'Set up the move', skill: 'moves', setup: 'A cone or parent about eight steps away.',
        steps: ['Dribble forward at a pace she can control.', 'Take smaller touches as she gets close.', 'Make the move about one big step away.'],
        look: 'She doesn’t run into the defender or start the move too early.', easier: 'Put down a cone where the move should start.', harder: 'Come in from an angle.' },
      { name: 'Attack the opening', skill: 'moves', setup: 'Two gates with a parent between them.',
        steps: ['Look up on the way in.', 'If one side is already open, take it.', 'If both are covered, use a fake or a turn.'],
        look: 'She only uses a move when she needs one.', easier: 'The parent leaves one side wide open.', harder: 'The parent moves at a brisk walk.' },
      { name: '1v1 to two gates', skill: 'moves', setup: 'Two gates and a parent as the defender, at walking pace.',
        steps: ['She starts about eight steps away with the ball.', 'She tries to get through either gate.', 'Reset after every try.'],
        score: 'Play rounds of five tries. Ask which move worked best.' }
    ]
  ] },
  { title: 'Receive and finish', sessions: [
    [
      { name: 'Aim low', skill: 'finishing', setup: 'A mini goal, or a gate against a safe wall, about eight steps away.',
        steps: ['Look at the target, then back at the ball.', 'Plant beside the ball.', 'Pass it firmly into the target with the inside of the foot.'],
        look: 'The ball stays on the ground, and her chest is over it.', easier: 'Move closer.', harder: 'Aim for one corner, then the other.' },
      { name: 'Touch and strike', skill: 'finishing', setup: 'The same target.',
        steps: ['Roll the ball slightly ahead and to the side.', 'Step to it.', 'Strike it low into the target.'],
        look: 'The setup touch gets the ball out from under her feet.', easier: 'Let the ball stop before striking it.', harder: 'Set up with one foot and finish with the other.' },
      { name: 'Two angles', skill: 'finishing', setup: 'The same target, with a start cone on the left and one on the right.',
        steps: ['Take five finishes from the left.', 'Take five from the right.', 'Use the inside of the foot.'],
        score: 'Count the accurate finishes from each side. Her lower number shows which side to practice.' }
    ],
    [
      { name: 'Receive and finish', skill: 'finishing', setup: 'A target, and a partner or wall to send the ball.',
        steps: ['Get on her toes as the pass comes.', 'Take one touch toward the target.', 'Finish low.'],
        look: 'The first touch goes forward and slightly to the side.', easier: 'Settle the ball completely before shooting.', harder: 'Take the pass while moving.' },
      { name: 'Change the angle', skill: 'touch', setup: 'The same setup.',
        steps: ['Take the first touch to the left and finish.', 'Take it to the right on the next one.', 'Try to finish with the foot on that side.'],
        look: 'The touch opens up a clear path to the target.', easier: 'Finish with either foot.', harder: 'Put a cone in front of the target to shoot around.' },
      { name: 'Two-touch finish', skill: 'finishing', setup: 'The same setup, with a cone as a defender in front of the target.',
        steps: ['Receive the pass.', 'Touch the ball into a clear lane.', 'Finish with the second touch when the pass allows it.'],
        score: 'Two points for a two-touch finish, and one point if she needs three.' }
    ],
    [
      { name: 'Dribble, cut, finish', skill: 'cuts', setup: 'A cone about six steps from the target.',
        steps: ['Dribble to the cone.', 'Cut the ball to one side.', 'Finish low.'],
        look: 'She gets her balance back after the cut before she strikes.', easier: 'Take an extra touch after the cut.', harder: 'Use an outside cut, or finish with the weaker foot.' },
      { name: 'Pick a side', skill: 'finishing', setup: 'Two small targets a few steps apart.',
        steps: ['Dribble toward the targets.', 'Look up and choose one.', 'Finish into it.'],
        look: 'Her eyes come up before the strike, then go back to the ball.', easier: 'Choose before she starts.', harder: 'A parent points to a target as she gets close.' },
      { name: 'Mix the finishes', skill: 'finishing', setup: 'One target, and a partner or wall.',
        steps: ['Finish once after a dribble.', 'Finish once after receiving a pass.', 'Keep alternating.'],
        score: 'Take 10 finishes and count how many hit the target.' }
    ]
  ] },
  { title: 'Put it together', sessions: [
    [
      { name: 'Repeat Week 1', skill: 'dribbling', setup: 'The same two gates as Week 1, about two feet wide and five steps apart.',
        steps: ['Warm up with a cone weave.', 'Dribble through as many gates as she can in 30 seconds.', 'Rest and try again.'],
        look: 'Is the ball closer to her feet than it was in Week 1? Compare her score.', easier: 'Slow down and focus on clean touches.', harder: 'Use the weaker foot only.' },
      { name: 'Favorite turn', skill: 'pullback', setup: 'Two cones about six steps apart.',
        steps: ['She picks her favorite turn.', 'Show it turning to the right.', 'Show it turning to the left.'],
        look: 'The turn looks the same on both sides.', easier: 'Walk through the weaker side first.', harder: 'Link two different turns together.' },
      { name: 'Most reliable move', skill: 'moves', setup: 'One cone or a parent as the defender.',
        steps: ['She picks the move she trusts most.', 'Use it at game speed.', 'Burst away after it.'],
        score: 'Five tries. Count how many she’d be happy with in a game.' }
    ],
    [
      { name: 'Repeat Week 3', skill: 'passing', setup: 'The same gate and distance she wrote down in Week 3.',
        steps: ['Take a few warm-up passes.', 'Take the same 10 passes at the gate.', 'Compare the score to Week 3.'],
        look: 'A firm ankle and a flat, rolling ball.', easier: 'Start a step closer, then move back.', harder: 'Take five with each foot.' },
      { name: 'First touch to a gate', skill: 'touch', setup: 'A wall or partner, with a gate on each side.',
        steps: ['Look at the gates before the pass.', 'Receive toward the open side.', 'Pass back.'],
        look: 'She has already decided before the ball arrives.', easier: 'Use one gate.', harder: 'A parent points to the open gate late.' },
      { name: 'Look, receive, play', skill: 'scanning', setup: 'The same setup.',
        steps: ['Look over a shoulder.', 'Receive with a good first touch.', 'Play the next pass.'],
        score: 'Count how many clean rounds she gets in a row.' }
    ],
    [
      { name: 'Player’s choice', skill: 'control', setup: 'Whatever her two drills need.',
        steps: ['She picks one dribbling drill.', 'She picks one passing or finishing drill.', 'Spend about four minutes on each.'],
        look: 'Ask her to explain the drill to you before she starts.', easier: 'Help her pick one she already does well.', harder: 'Use her weaker foot for half of it.' },
      { name: 'Game round', skill: 'moves', setup: 'Two gates, with a parent as the defender.',
        steps: ['Start with a pass to her.', 'The parent walks in to defend, or closes a gate.', 'She takes a touch, reads it, and gets out.'],
        look: 'She uses skills from different weeks without being told.', easier: 'The parent moves slowly.', harder: 'Add a target to finish on after the gate.' },
      { name: 'Show what you know', skill: 'finishing', setup: 'Gates, a target and a parent.',
        steps: ['Play short rounds.', 'Let her choose when to turn, dribble, pass or finish.', 'Ask her to show you one thing she does better now.'],
        score: 'No score today. Take a short video so she can see her progress.' }
    ]
  ] }
];
