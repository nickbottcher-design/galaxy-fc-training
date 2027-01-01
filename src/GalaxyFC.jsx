import React, { useEffect } from 'react';
import { mountGalaxy } from './mountGalaxy.js';
import { news } from './news.js';

function NewsList({ items }) {
  return (
    <div className="news-list">
      {items.map(item => (
        <article className="news-item" key={item.title}>
          {item.image && <img className={item.image.small ? 'news-img-small' : undefined} src={item.image.src} width="1200" height="840" alt={item.image.alt} loading="lazy" />}
          <p className="news-date">{item.date}</p>
          <h3>{item.title}</h3>
          {[].concat(item.text).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {item.link && <a className="text-link" href={item.link.href}>{item.link.label}</a>}
        </article>
      ))}
    </div>
  );
}

export default function GalaxyFC() {
  useEffect(mountGalaxy, []);

  return (
    <>
      <header className="top">
        <div className="shell nav">
          <a className="brand" href="#home"><span className="crest" aria-hidden="true"></span><span>Baltimore Bays<small>GALAXY SOCCER</small></span></a>
          <nav aria-label="Main navigation">
            <a href="#teams">Teams</a><a href="#schedule">Schedule</a><a href="#news">News</a><a href="#parents">Parents</a><a href="#training">Training</a><a href="#about">About</a>
          </nav>
          <a href="#join" className="button small join-link">Join</a>
        </div>
      </header>
      <main>
      <div id="home-view">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="shell hero-copy">
            <p className="eyebrow">9U GIRLS SOCCER · BALTIMORE COUNTY</p>
            <h1 id="hero-title">Baltimore Bays<br /><em>Galaxy</em></h1>
            <p className="hero-lead">Two girls teams, one program. We compete to win, and we put player development first.</p>
            <div className="actions"><a className="button" href="#teams">Meet the teams</a><a className="button quiet" href="#schedule">View schedule</a></div>
          </div>
        </section>
        <section className="next-up" aria-labelledby="next-title">
          <div className="shell next-grid">
            <div><h2 id="next-title">Next Up</h2><p id="next-status" role="status">Loading TeamSnap schedule…</p></div>
            <ul id="next-events" className="event-list next-events" hidden></ul>
            <a className="button quiet" href="#schedule">Full schedule</a>
          </div>
        </section>
        <section className="shell home-section" aria-labelledby="program-title-home">
          <h2 id="program-title-home">About Galaxy</h2>
          <p className="lead">Galaxy is the 9U girls soccer program at the Baltimore Bays in Baltimore County, Maryland, with two teams: Galaxy Blue and Galaxy Grey. Over the season, we want every player to improve, build confidence, and look forward to playing again.</p>
          <a className="text-link" href="#about">Meet the coaches and read our standards</a>
        </section>
        <section className="shell bays-home" aria-labelledby="bays-home-title">
          <div className="bays-home-inner">
            <div>
              <h2 id="bays-home-title">About the Baltimore Bays</h2>
              <p>Founded in 2002, the Bays have won nine US Youth Soccer national championships and were ranked the top boys’ youth soccer club in America for four consecutive years. Galaxy is proud to be part of that tradition.</p>
            </div>
            <a className="button quiet" href="#about-bays">Explore our club history</a>
          </div>
        </section>
        <section className="shell home-teams" id="teams">
          <h2>Our Teams</h2>
          <div className="team-grid">
            <article className="team-card">
              <img src="galaxy-blue.jpg" width="2048" height="1392" alt="Galaxy Blue team photo on the soccer field" loading="lazy" />
              <div className="team-body"><h3>Galaxy Blue</h3><details><summary>View roster</summary><div data-nosnippet=""><ul id="roster-blue" className="roster"></ul></div></details></div>
            </article>
            <article className="team-card grey">
              <img src="galaxy-grey.jpg" width="2048" height="1358" alt="Galaxy Grey team photo in front of the goal" loading="lazy" />
              <div className="team-body"><h3>Galaxy Grey</h3><details><summary>View roster</summary><div data-nosnippet=""><ul id="roster-grey" className="roster"></ul></div></details></div>
            </article>
          </div>
        </section>
        <section className="shell home-section" aria-labelledby="home-news-title">
          <h2 id="home-news-title">Galaxy News</h2>
          <NewsList items={news.slice(0, 3)} />
          <a className="text-link" href="#news">All news</a>
        </section>
        <section className="join-band" aria-labelledby="join-band-title">
          <div className="shell join-band-inner">
            <div><h2 id="join-band-title">Want to play for Galaxy?</h2><p>See how to get in touch with our coaches.</p></div>
            <a className="button" href="#join">Join the Bays</a>
          </div>
        </section>
      </div>
      <div className="shell subpage" id="news-view" hidden>
        <section className="panel" id="news"><h1>Galaxy News</h1><NewsList items={news} />
        <a className="button quiet" href="https://www.facebook.com/profile.php?id=61577072935090">More on Facebook</a></section>
      </div>
      <div className="shell subpage" id="parents-view" hidden>
        <section className="panel" id="parents"><h1>Parent Info</h1>
        <p>The basics for Galaxy families, all in one place.</p>
        <div className="info-grid">
          <section><h2>Practices and games</h2><p>TeamSnap has the current practice times, game times, fields and any changes. Please mark whether your player can make it.</p><div className="info-links"><a className="text-link" href="https://go.teamsnap.com/">Open TeamSnap</a><a className="text-link" href="#schedule">Upcoming schedule</a></div></section>
          <section><h2>What to bring</h2><ul><li>Soccer ball</li><li>Cleats and shin guards</li><li>Water bottle</li><li>Full uniform on game days</li><li>Layers when it’s cold</li></ul></section>
          <section><h2>Who to ask</h2><p>Start with your team manager: <strong>Shannon Nicklas</strong> for Galaxy Blue, or <strong>Leeanna Loewe</strong> for Galaxy Grey. Talk to a coach privately about playing time or development.</p></section>
          <section><h2>On the sideline</h2><p>Cheer for the whole team and let the players make their own decisions. Give referees and opponents the same respect you’d want for our girls.</p><a className="text-link" href="#standards">Read our standards</a></section>
          <section><h2>Practice at home</h2><p>Short sessions she can do in a driveway, garage or yard.</p><a className="text-link" href="#training">At-home training</a></section>
        </div></section>
      </div>
      <div className="shell subpage" id="join-view" hidden>
        <section className="panel" id="join"><p className="eyebrow">9U GIRLS SOCCER</p><h1>Join the Bays</h1>
        <p>Is your daughter interested in playing for Galaxy? We’d love to hear from you.</p>
        {/* Interest form goes here. Replace the notice below when it's ready. */}
        <div className="notice"><h2>Interest form coming soon</h2><p>Until then, send us a message on Facebook. Tell us your daughter’s age group and where she has played before, if anywhere.</p><a className="button" href="https://www.facebook.com/profile.php?id=61577072935090">Message us on Facebook</a></div>
        <h2>Get to know us first</h2>
        <div className="info-links"><a className="text-link" href="#about">Coaches and standards</a><a className="text-link" href="#teams">Our teams</a><a className="text-link" href="#schedule">Upcoming games</a></div></section>
      </div>
      <div className="shell subpage" id="schedule-view" hidden>
        <section className="panel" id="schedule"><p className="eyebrow">TEAMSNAP · EASTERN TIME</p><h1>Team Schedule</h1>
        <p id="schedule-status" role="status">Loading TeamSnap schedule…</p><ul id="schedule-events" className="event-list" hidden></ul>
        <a className="button" href="https://go.teamsnap.com/">Open TeamSnap</a></section>
      </div>
      <div className="shell subpage" id="training-view" hidden>
      <section className="panel" id="training">
      <h1>At-Home Training</h1>
      <p>Every drill has a setup, steps, what to look for, and ways to make it easier or harder. Tap a video to see how it’s done.</p>
      <p><strong>Pick one program for home days.</strong> They aren’t meant to be stacked. Skip home workouts on practice and game days, and take at least one full day off each week.</p>
      <div className="program-list">
        <a href="#winter"><strong>8-Week Winter Program</strong><span>Ball skills for every player. 30 minutes, three days a week.</span></a>
        <a href="#two-day"><strong>2-Day Workout with the Ball</strong><span>Speed, strength and ball work. About 40 minutes, twice a week.</span></a>
        <a href="#goalkeeper"><strong>Goalkeeper Program</strong><span>Hands, feet, throws and decisions. 15–20 minutes at home, two days a week.</span></a>
        <a href="#position-training"><strong>30-Day Position Program</strong><span>Short daily drills for center mids, strikers, wingers, defenders and goalkeepers.</span></a>
        <a href="#watch"><strong>Watch the Pros</strong><span>Elite players and legends for every position, and what to look for.</span></a>
        <a href="#videos"><strong>Skill Videos</strong><span>Every video, sorted by skill.</span></a>
      </div>
      <h2 className="block-title">Study the game</h2>
      <div className="program-list">
        <a href="#tactics"><strong>How Galaxy Plays</strong><span>Positions and jobs, team words, how we move together, and a quick quiz.</span></a>
      </div>
      </section>
      <section className="panel training" id="position-training"><p className="eyebrow">AT-HOME TRAINING</p><h1>30-Day Training Program</h1><p>One short session a day that a parent can run. You don’t need to know soccer: each day tells you what to set up, what to do and what to say.</p>
      <ol className="plain-list how-to">
        <li><strong>Pick her position.</strong> Not sure? Ask her coach, or let her choose.</li>
        <li><strong>Open the day marked “Up next.”</strong> Read it through and watch a video together.</li>
        <li><strong>Warm up, do the drill, finish.</strong> Plan on 15–20 minutes. Stop sooner if she’s tired or anything hurts.</li>
        <li><strong>Mark it complete.</strong> Progress saves in this browser.</li>
      </ol>
      <p><strong>What you need:</strong> a ball, four cones or shoes, and a safe open space. A wall can pass the ball back for most drills if you’re short a partner. Goalkeepers also need gloves.</p>
      <p><strong>Missed a day?</strong> Just pick up where you left off. Team practices and games count as training, so skip the home session on those days.</p>
      <div id="positions" className="positions" aria-label="Choose a position"></div>
      <div id="program" hidden><div className="progress-line"><h3 id="program-title"></h3><span id="progress-label"></span></div><progress id="progress" aria-label="Training days completed" max="30" value="0"></progress>
      <div id="program-note"></div>
      <div id="weeks" className="switch" aria-label="Choose a training week"></div>
      <div id="days" className="days"></div></div></section>
      <section className="panel challenge"><p className="eyebrow">WEEKLY CHALLENGE</p><h2>Scan before you receive</h2><p>Look over your shoulder before the ball gets to you. Spot the space, then take your first touch toward it.</p><div id="challenge-videos"></div></section>
      <section className="panel" id="videos"><h2>Skill Videos</h2><p>Pick a skill and choose a video. Coaches teach these a little differently, so use the one that makes sense to her.</p><div id="video-library"></div></section>
      </div>
      <div className="shell subpage" id="tactics-view" hidden>
      <section className="panel" id="tactics">
        <p className="eyebrow">STUDY THE GAME</p>
        <h1>How Galaxy Plays</h1>
        <p className="big-idea">Get wide when we have the ball.<br />Get compact when we lose it.</p>
        <p>That’s the whole idea. Everything on this page helps her do those two things. We play 7v7, and every player learns every position.</p>
        <div className="info-links"><a className="text-link" href="#positions-jobs">Positions and jobs</a><a className="text-link" href="#team-words">Team words</a><a className="text-link" href="#field-thirds">Field thirds</a><a className="text-link" href="#lose-the-ball">When we lose it</a><a className="text-link" href="#game-situations">What would you do?</a><a className="text-link" href="#tactics-quiz">Quiz</a><a className="text-link" href="#parent-guide">For parents</a></div>
        <div className="actions"><a className="button" href="/galaxy-player-cards.pdf" target="_blank" rel="noopener">Print the player cards (PDF)</a><a href="#training" className="button quiet">All training</a></div>
      </section>
      <section className="panel" id="positions-jobs">
        <h2>Positions and Jobs</h2>
        <p>Tap a player to see her job. Then change who has the ball and watch the team move. We attack toward the top.</p>
        <div id="tactics-moments" className="switch" role="group" aria-label="Who has the ball"></div>
        <div id="tactics-sides" className="switch" role="group" aria-label="Where the ball is"></div>
        <p id="tactics-moment-text" className="moment-text" aria-live="polite"></p>
        <div className="tactics-grid">
          <div id="tactics-board" className="tactics-board" role="group" aria-label="Choose a position"></div>
          <div id="tactics-role" className="tactics-role" aria-live="polite"></div>
        </div>
        <p className="after-list">This shows the idea, not an exact spot to stand on.</p>
      </section>
      <section className="panel" id="team-words">
        <h2>Team Words</h2>
        <p>These are the eight words she’ll hear most. Say your teammate’s name first, and talk before the ball arrives.</p>
        <div className="word-columns"><div id="words-have"></div><div id="words-they"></div></div>
        <p className="moment-text">Slide means the players move. Switch means the ball moves.</p>
        <div id="words-more" className="days"></div>
      </section>
      <section className="panel" id="field-thirds">
        <h2>Field Thirds</h2>
        <p>What’s smart depends on where you are. Know where you are, scan, then decide.</p>
        <div id="thirds-list" className="thirds"></div>
      </section>
      <section className="panel" id="lose-the-ball">
        <h2>When We Lose the Ball</h2>
        <p>The next three seconds matter most: react, talk and stay connected. Then ask one question.</p>
        <p className="big-idea">Can we press together?</p>
        <div className="choices">
          <section><h3>Yes: press</h3><p>The closest player goes to the ball. Teammates move up with her, and we try to win it back early.</p></section>
          <section><h3>No: recover</h3><p>Get goal-side and back into our shape. Slow them down, protect the middle and push them wide.</p></section>
        </div>
        <p className="after-list"><strong>Near our own goal:</strong> tuck in, block shots and clear the ball out of danger.</p>
      </section>
      <section className="panel" id="game-situations">
        <h2>What Would You Do?</h2>
        <p>Look at the picture, say your answer, then check. Solid arrows are passes, dashed arrows are runs, and a red X is an opponent.</p>
        <div id="situation-list"></div>
      </section>
      <section className="panel" id="tactics-quiz">
        <h2>Quiz</h2>
        <p>Say your answer out loud, then tap the question to check.</p>
        <div id="quiz-list" className="days"></div>
      </section>
      <section className="panel" aria-labelledby="tactics-videos-title">
        <h2 id="tactics-videos-title">Videos</h2>
        <p>Watch five to ten minutes together. Each video starts at the part to watch first.</p>
        <div id="tactics-videos"></div>
        <p className="after-list">These are optional and aren’t official Bays coaching. Words may differ from ours, so please preview them first.</p>
      </section>
      <section className="panel" id="parent-guide">
        <h2>For Parents</h2>
        <p>You don’t need to know soccer to help. Pick one section, spend five minutes, and let her explain it to you.</p>
        <div className="info-grid">
          <section><h3>Good questions to ask</h3><ul><li>What did you notice?</li><li>Where could you move to help?</li><li>What would you try next time?</li></ul></section>
          <section><h3>On game day</h3><ul><li>Cheer for effort, good ideas and helping teammates.</li><li>Leave the tactics to the coaches, so she hears one voice.</li><li>Mistakes are part of it. Win or learn.</li></ul></section>
          <section><h3>7v7 rules worth knowing</h3><ul><li><strong>Build-out line:</strong> on goal kicks, and when the goalkeeper picks up the ball, the other team backs up behind this line. It gives us room to pass out.</li><li><strong>No punting:</strong> goalkeepers pass, throw or roll the ball.</li><li><strong>No heading</strong> at this age.</li></ul></section>
          <section><h3>Why she changes positions</h3><p>Playing different spots helps her understand what her teammates need. It’s part of learning at this age.</p></section>
        </div>
        <p>Rules can vary a little by league and tournament.</p>
      </section>
      </div>
      <div className="shell subpage" id="winter-view" hidden>
      <section className="panel winter-intro" id="winter">
        <p className="eyebrow">U9 GIRLS · START ANY WEEK</p>
        <h1>At-Home Winter Soccer Program</h1>
        <p><strong>8 weeks · 3 days a week · 30 minutes per session</strong></p>
        <p>If the girls are still practicing with the Bays on Monday and Wednesday, use <strong>Tuesday, Thursday, and Saturday</strong> for home training. Tuesday is mostly ball work at an easy pace. If Saturday is a game day, move the session to Sunday if she’s fresh.</p>
        <p><strong>Equipment.</strong> A soccer ball, four cones or shoes, and a safe wall or a partner who can roll and pass the ball. Most of the work fits in a driveway, garage, or small patch of yard. Start with gates about two feet wide and widen them if the ball keeps getting away.</p>
        <a href="#training" className="button quiet">All training programs</a>
      </section>
      <section className="panel" aria-labelledby="session-format-title">
        <h2 id="session-format-title">How to run each session</h2>
        <dl className="winter-timing">
          <dt>0–5 min</dt><dd>Warm up with easy dribbling. Mix in stops, turns, and a few short bursts once she’s moving comfortably.</dd>
          <dt>5–13 min</dt><dd>Do the first drill: 45 seconds of work, 30 seconds of rest, six times. Start at a pace where she can control the ball.</dd>
          <dt>13–21 min</dt><dd>Do the second drill with the same 45 seconds on and 30 seconds off. Watch a video together during a rest if she’s unsure.</dd>
          <dt>21–28 min</dt><dd>Play the challenge. Give her several short tries with time to reset.</dd>
          <dt>28–30 min</dt><dd>Walk, get water, and ask which move or touch she’d try in a game.</dd>
        </dl>
      </section>
      <section className="panel" aria-labelledby="winter-plan-title">
        <h2 id="winter-plan-title">The Eight-Week Plan</h2>
        <p>Open a week, then a day. Each drill has steps, tips and videos.</p>
        <div id="winter-weeks"></div>
      </section>
      <section className="panel" aria-labelledby="winter-parents-title">
        <h2 id="winter-parents-title">What Parents Should Watch For</h2>
        <div className="winter-tips">
          <section><h3>Dribbling</h3><p>Ball within a step near a defender. In open space, take a bigger touch and run onto it. Keep knees soft and arms relaxed, and look up between touches.</p><p><strong>“Small touches here. Go when it opens.”</strong></p></section>
          <section><h3>Passing</h3><p>Plant beside the ball. Keep the ankle firm and use the inside of the foot so the pass rolls with enough pace to reach the target.</p><p><strong>“Plant beside it. Pass through the gate.”</strong></p></section>
          <section><h3>First Touch</h3><p>Look before the ball arrives, get slightly side-on, and watch the ball into the foot. Guide it somewhere she can play it again.</p><p><strong>“Look early. Touch where you want to go.”</strong></p></section>
          <section><h3>Shielding</h3><p>Keep the body between the defender and the ball, with the ball on the far foot. Bend the knees, relax the arms, and turn out when space opens.</p><p><strong>“Keep it on your far foot. Now turn out.”</strong></p></section>
          <section><h3>Finishing</h3><p>Look at the target before striking, get the ball out from under the feet, and stay balanced over it. At home, a controlled inside-foot finish is enough.</p><p><strong>“Pick your spot. Keep it low.”</strong></p></section>
        </div>
        <p>For solo sessions, use the wall as the passer and a cone as the defender. On decision drills, approach from different angles and pick the gate with the cleanest exit. When a parent joins, walking pressure is enough to make her look up and choose.</p>
        <p>Give <strong>one correction at a time</strong>, then let her try it a few times. If she’s struggling, roll the pass slower, widen the gate, or give her more room. The goal is for her to recognize the same situation in a game and know what to try.</p>
      </section>
      </div>
      <div className="shell subpage" id="goalkeeper-view" hidden>
      <section className="panel" id="goalkeeper">
        <p className="eyebrow">U9–U10 · HOME AND TEAM PRACTICE</p>
        <h1>Goalkeeper Program</h1>
        <p><strong>8 weeks · core routine plus one skill block</strong></p>
        <p>Build the habits that become second nature in games: ready position, clean hands, quick feet, good decisions and accurate distribution.</p>
        <p><strong>Equipment.</strong> A soccer ball, gloves, four cones, a wall or parent, level grass and clear space. A smaller soft ball helps with the coordination drills.</p>
        <div className="actions"><a className="button" href="/galaxy-goalkeeper-program.pdf" target="_blank" rel="noopener">Print the program (PDF)</a><a href="#training" className="button quiet">All training programs</a></div>
      </section>
      <section className="panel" aria-labelledby="gk-week-title">
        <h2 id="gk-week-title">The Week</h2>
        <dl className="winter-timing">
          <dt>Monday</dt><dd>Team practice: core, handling and positioning. 25–30 min.</dd>
          <dt>Tuesday</dt><dd>Home: core and Block A, hands and movement. 15–20 min.</dd>
          <dt>Wednesday</dt><dd>Team practice: core and game situations. 25–30 min.</dd>
          <dt>Thursday</dt><dd>Home: core and Block B, passing and distribution. 15–20 min.</dd>
          <dt>Friday</dt><dd>Rest or normal free play.</dd>
          <dt>Saturday</dt><dd>Game. If there’s no game, an optional short core routine, 10–15 min.</dd>
          <dt>Sunday</dt><dd>Rest or normal free play.</dd>
        </dl>
        <p className="after-list">A game or full team session counts as a training day, so no extra workout is needed. Adjust around basketball, indoor soccer and tournaments. Keep at least two days free from structured sports when possible, and never make up missed work.</p>
      </section>
      <section className="panel" aria-labelledby="gk-safety-title">
        <div className="notice safety"><h2 id="gk-safety-title">Before she starts</h2>
        <ul>
          <li><strong>No diving at home until a coach has taught the technique.</strong> Never dive on hard surfaces.</li>
          <li>Use soft service and clear space. No hard shots at close range.</li>
          <li>Stop for pain, dizziness, or fatigue that changes her form. Stop throwing if her shoulder or elbow hurts.</li>
          <li>Skip anything painful or not yet taught.</li>
        </ul></div>
        <h2>Core Routine</h2>
        <p>10–15 minutes. Do this on every goalkeeper training day. Good technique matters more than speed or a perfect score.</p>
        <div id="gk-core"></div>
        <p className="after-list">Finish with one positive thought: “What did I improve today?”</p>
      </section>
      <section className="panel" aria-labelledby="gk-blocks-title">
        <h2 id="gk-blocks-title">Home Skill Blocks</h2>
        <p>Choose one block, not both. Do fewer reps, or skip the block, if practice, games or other sports have been tiring.</p>
        <h3 className="block-title">Block A: hands, balance and recovery</h3><div id="gk-block-a"></div>
        <h3 className="block-title">Block B: feet and distribution</h3><div id="gk-block-b"></div>
      </section>
      <section className="panel" aria-labelledby="gk-focus-title">
        <h2 id="gk-focus-title">Eight-Week Focus</h2>
        <ol id="gk-focus" className="focus-list"></ol>
        <h2>Workout Tracker</h2>
        <p>Check off training days, including games. Friday and Sunday are rest days. Progress saves in this browser. The Week 1 and Week 8 skill checks are in the printable program.</p>
        <div id="gk-tracker"></div>
      </section>
      <section className="panel" aria-labelledby="gk-practice-title">
        <h2 id="gk-practice-title">At Team Practice</h2>
        <p>For coaches. Monday is fundamentals and positioning, and Wednesday is game decisions. After the core routine, pick two or three drills.</p>
        <p><strong>With three goalkeepers:</strong> one works, one serves, and one retrieves from a safe position. Rotate keeper, collector, server every 5–8 good reps, or about 90 seconds. The coach controls harder serves.</p>
        <div id="gk-practice"></div>
        <h3 className="block-title">Talk to your team</h3>
        <dl className="winter-timing calls">
          <dt>Keeper!</dt><dd>My ball</dd><dt>Away!</dt><dd>Clear it</dd><dt>Step!</dt><dd>Move up</dd><dt>Drop!</dt><dd>Move back</dd><dt>Left! Right!</dt><dd>Which way to go</dd><dt>Time!</dt><dd>You have space</dd><dt>Pressure!</dt><dd>Someone’s closing</dd>
        </dl>
        <p className="after-list"><strong>Ask after each game-like drill:</strong> Where is the ball? Where is the goal? Which teammate is open? Should I catch, hold, come out, pass or reset?</p>
        <p><strong>After a mistake:</strong> breathe, get set, and focus on the next play.</p>
      </section>
      </div>
      <div className="shell subpage" id="two-day-view" hidden>
      <section className="panel" id="two-day">
        <p className="eyebrow">AT-HOME TRAINING</p>
        <h1>2-Day Workout with the Ball</h1>
        <p><strong>2 days a week · about 40 minutes each</strong></p>
        <p>Do Part 1, take a water break, then do Part 2. Leave at least one rest day between Day 1 and Day 2.</p>
        <p><strong>Equipment.</strong> A ball, a wall and five cones or shoes. No wall? Pass with a parent.</p>
        <div className="actions"><a className="button" href="/galaxy-2-day-workout.pdf" target="_blank" rel="noopener">Print the workout (PDF)</a><a href="#training" className="button quiet">All training programs</a></div>
      </section>
      <section className="panel" aria-labelledby="good-to-know-title">
        <h2 id="good-to-know-title">Good to Know</h2>
        <ul className="plain-list">
          <li>Stop for pain or dizziness. If she has an injury or health condition, ask her doctor first.</li>
          <li>Skip home workouts on practice and game days. Take at least one full day off each week.</li>
          <li>On sprints, go fast, then rest. Take extra breaks any time.</li>
          <li>Short on time? Do just one part. Cool down either way.</li>
          <li>Getting easy after Week 4? Add 2 reps to each strength exercise.</li>
        </ul>
      </section>
      <section className="panel" aria-labelledby="day-1-title">
        <h2 id="day-1-title">Day 1: Speed, Fast Feet and Dribbling</h2>
        <h3 className="block-title">Part 1: speed and fast feet · about 25 min</h3><div id="two-day-1-part-1"></div>
        <h3 className="block-title">Part 2: ball work, weaker foot first · about 15 min</h3><div id="two-day-1-part-2"></div>
      </section>
      <section className="panel" aria-labelledby="day-2-title">
        <h2 id="day-2-title">Day 2: Agility, Strength and First Touch</h2>
        <h3 className="block-title">Part 1: agility, reactions and strength · about 25 min</h3><div id="two-day-2-part-1"></div>
        <h3 className="block-title">Part 2: ball work, weaker foot first · about 15 min</h3><div id="two-day-2-part-2"></div>
        <h3 className="block-title">Juggling record</h3>
        <p>Enter her best score each week. Scores save in this browser.</p>
        <div id="juggling-record"></div>
      </section>
      </div>
      <div className="shell subpage" id="watch-view" hidden>
      <section className="panel" id="watch">
        <p className="eyebrow">AT-HOME TRAINING</p>
        <h1>Watch the Pros</h1>
        <p>Pick one player. Watch for 5 to 10 minutes, then find one thing to try at practice.</p>
        <p><strong>Parents:</strong> please watch with her. The videos play from YouTube. If one won’t play here, use the “Open on YouTube” link under it. Our girls shouldn’t practice headers they see in these videos.</p>
        <a href="#training" className="button quiet">All training programs</a>
        <div id="player-videos"></div>
      </section>
      </div>
      <div className="shell subpage" id="about-view" hidden>
      <section className="panel" id="coaches"><p className="eyebrow">BALTIMORE BAYS GALAXY</p><h1 id="about">About Galaxy</h1><h2>Coaching Staff</h2><div className="staff">
      <div><strong>Justin Nicklas</strong><p>Coach</p></div><div><strong>Nick Bottcher</strong><p>Coach</p></div><div><strong>Shannon Nicklas</strong><p>Galaxy Blue team manager</p></div>
      <div><strong>Leeanna Loewe</strong><p>Galaxy Grey team manager</p></div>
      </div></section>
      <section className="panel bays-history" id="about-bays" aria-labelledby="bays-history-title">
        <header className="bays-history-intro">
          <p className="eyebrow">ESTABLISHED 2002</p>
          <h2 id="bays-history-title">About the Baltimore Bays</h2>
          <h3>A Tradition of Soccer Excellence</h3>
          <p>The Baltimore Bays Soccer Club was established in 2002, when the Soccer Club of Baltimore and the Baltimore Football Club came together to develop competitive players and teach the values of hard work, character, passion, and integrity.</p>
          <p>Within a decade, the Bays had become one of the most accomplished youth soccer clubs in the United States while remaining rooted in the Baltimore community.</p>
        </header>
        <div className="bays-history-section">
          <h3>Club History &amp; Highlights</h3>
          <ul className="bays-highlights">
            <li><strong className="bays-stat">#1</strong><span>U14 girls team in the country: Bays Crush Premier 2012 finished 2025 on top of the GotSport national rankings and won the Maryland State Cup</span></li>
            <li><strong className="bays-stat">9</strong><span>US Youth Soccer national championships between 2003 and 2011</span></li>
            <li><strong className="bays-stat">2008</strong><span>U.S. Soccer Development Academy national champions (U‑17/18)</span></li>
            <li><strong className="bays-stat">#1</strong><span>Boys’ youth soccer club in America, ranked by Soccer America for four consecutive years, 2008–2011</span></li>
            <li><strong className="bays-stat">2015</strong><span>Founding partner of Baltimore Armour, one of four area clubs that created the program</span></li>
            <li><strong className="bays-highlight-title">Player Development</strong><span>Former players have advanced to collegiate, professional, and U.S. national team soccer</span></li>
          </ul>
        </div>
        <div className="bays-generation">
          <h3>The Next Generation</h3>
          <p>Baltimore Bays Galaxy is proud to carry this tradition forward. Our goal is to develop confident, creative, and competitive soccer players while teaching lessons that extend beyond the field.</p>
          <p>Every time our players put on the Baltimore Bays uniform, they represent their teammates, coaches, club, community, and family name. We are proud of the history that came before us and excited for the history our girls will make.</p>
          <p className="bays-motto">Win or Learn. Together We Grow.</p>
        </div>
        <div className="bays-history-links">
          <a className="button" href="#join">Join Galaxy</a>
          <a className="text-link" href="https://www.baltimorebays.net/">Official Baltimore Bays website</a>
          <div className="bays-history-sources">
            <span>Historical records:</span>
            <a className="text-link" href="https://www.msysa.org/maryland-national-champions/">MSYSA</a>
            <a className="text-link" href="https://old.socceramerica.com/publications/article/44995/2011-soccer-americas-best-boys-clubs.html">Soccer America</a>
            <a className="text-link" href="https://home.gotsport.com/ria-champions-awards-rankings-champions-2025/">GotSport</a>
          </div>
        </div>
      </section>
      <section className="panel" id="standards" aria-labelledby="standards-title">
        <h2 id="standards-title">Player, Parent &amp; Coach Standards</h2>
        <p><strong>Development before results</strong></p>
        <p>We compete to win. Over the season, we want every player to improve, build confidence, and look forward to playing again. Players, parents, and coaches each have a part in that.</p>
        <div className="standards-grid">
          <section aria-labelledby="standards-players">
            <h3 id="standards-players">Players</h3>
            <ul>
              <li><strong>Be ready to work.</strong> Bring your gear, listen when someone is speaking, and stay involved.</li>
              <li><strong>Be willing to learn.</strong> Ask questions and try the feedback on your next rep.</li>
              <li><strong>Play with courage.</strong> Ask for the ball and try the moves you’ve practiced. After a mistake, take a breath and get back into the play.</li>
              <li><strong>Be a good teammate.</strong> Help each other and encourage the player who just made a mistake.</li>
              <li><strong>Play fair and show respect.</strong> Treat teammates, opponents, coaches, and referees well, even when you’re frustrated.</li>
            </ul>
          </section>
          <section aria-labelledby="standards-parents">
            <h3 id="standards-parents">Parents</h3>
            <ul>
              <li><strong>Encourage from the sideline.</strong> Cheer for the whole team and give players room to make their own decisions.</li>
              <li><strong>Notice what they can control.</strong> Praise effort, teamwork, and the courage to try something they’ve practiced.</li>
              <li><strong>Give them space after the game.</strong> Let them talk when they’re ready. A simple “I loved watching you play” goes a long way.</li>
              <li><strong>Keep the sideline respectful.</strong> Give referees, opponents, and other families the same respect you expect for our players. Bring concerns to a coach privately.</li>
            </ul>
          </section>
          <section aria-labelledby="standards-coaches">
            <h3 id="standards-coaches">Coaches</h3>
            <ul>
              <li><strong>Teach the game.</strong> Explain what you want players to see and do, then give them plenty of chances to practice it.</li>
              <li><strong>Develop every player.</strong> Over the season, give each player meaningful opportunities to play, learn different roles, and improve.</li>
              <li><strong>Make room for mistakes.</strong> Keep feedback specific and calm. Give players a chance to try again.</li>
              <li><strong>Hold players accountable with respect.</strong> Address repeated issues directly and give the player a clear next step.</li>
              <li><strong>Set the example.</strong> Stay composed when the game gets tense and treat players, families, opponents, and referees with respect.</li>
            </ul>
          </section>
        </div>
      </section>
      </div>
      </main>
      <footer className="site-footer" id="social"><div className="shell footer">
        <a className="brand" href="#home"><span className="crest" aria-hidden="true"></span><span>Baltimore Bays<small>GALAXY SOCCER</small></span></a>
        <a href="https://www.facebook.com/profile.php?id=61577072935090">Follow Galaxy on Facebook</a>
      </div></footer>
    </>
  );
}
