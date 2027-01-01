import React, { useState } from 'react';
import { coachBoards, formation, language, movement, roles, spots, thirds } from './tactics.js';

const order = ['ST', 'LM', 'CM', 'RM', 'LB', 'RB', 'GK'];
const flip = ([x, y]) => [300 - x, y];
const swapSide = code => code.replace(/^[LR]/, side => (side === 'L' ? 'R' : 'L'));

function mirror(players) {
  return Object.fromEntries(Object.entries(players).map(([code, move]) => [swapSide(code), {
    ...move, from: flip(move.from), to: move.to && flip(move.to), label: move.label && flip(move.label)
  }]));
}

function Field({ label, children }) {
  return (
    <svg className="field" viewBox="0 0 300 400" role="img" aria-label={label}>
      <rect className="third-attacking" width="300" height="140" />
      <rect className="third-middle" y="140" width="300" height="120" />
      <rect className="third-defensive" y="260" width="300" height="140" />
      <g className="field-lines">
        <rect x="10" y="12" width="280" height="376" />
        <path d="M10 200H290M85 12V60H215V12M118 12V30H182V12M85 388V340H215V388M118 388V370H182V388" />
        <circle cx="150" cy="200" r="36" />
      </g>
      {children}
    </svg>
  );
}

function Player({ code, at: [x, y] }) {
  return <g className={code === 'GK' ? 'player keeper' : 'player'}><circle cx={x} cy={y} r="15" /><text x={x} y={y + 4}>{code}</text></g>;
}

function Arrow({ from, to }) {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const back = spread => [to[0] - 10 * Math.cos(angle + spread), to[1] - 10 * Math.sin(angle + spread)].join(' ');
  const end = [to[0] - 7 * Math.cos(angle), to[1] - 7 * Math.sin(angle)].join(' ');
  return <g className="move"><path d={`M${from.join(' ')}L${end}`} /><polygon points={`${to.join(' ')} ${back(0.5)} ${back(-0.5)}`} /></g>;
}

function Word({ at: [x, y], children }) {
  const width = children.length * 6 + 10;
  const left = Math.min(Math.max(x - width / 2, 2), 298 - width);
  return <g className="move-word"><rect x={left} y={y - 8} width={width} height="16" rx="2" /><text x={left + width / 2} y={y + 4}>{children}</text></g>;
}

function Choice({ legend, options, value, onChange }) {
  return (
    <div className="switch" role="group" aria-label={legend}>
      {options.map(([key, text]) => <button type="button" key={key} aria-pressed={value === key} onClick={() => onChange(key)}>{text}</button>)}
    </div>
  );
}

function MovementBoard() {
  const [phase, setPhase] = useState('attack');
  const [side, setSide] = useState('left');
  const plan = movement[phase];
  const players = side === 'left' ? plan.players : mirror(plan.players);
  const [ballX, ballY] = side === 'left' ? plan.ball : flip(plan.ball);
  const movers = order.filter(code => players[code].to);

  return (
    <>
      <div className="board-controls">
        <Choice legend="Who has the ball" value={phase} onChange={setPhase} options={[['attack', 'We have the ball'], ['defend', 'They have the ball']]} />
        <Choice legend="Side of the field" value={side} onChange={setSide} options={[['left', 'Ball left'], ['right', 'Ball right']]} />
      </div>
      <div className="board">
        <Field label={`${plan.title} Player movement with the ball on the ${side}. The list beside the field describes each move.`}>
          {movers.map(code => <Arrow key={code} {...players[code]} />)}
          <g className="ball"><circle cx={ballX} cy={ballY} r="7" /><circle cx={ballX} cy={ballY} r="2.5" /></g>
          {order.map(code => <Player key={code} code={code} at={players[code].from} />)}
          {movers.map(code => <Word key={code} at={players[code].label}>{players[code].word}</Word>)}
        </Field>
        <div aria-live="polite">
          <h3>{plan.title}</h3>
          <ul className="board-summary">{plan.summary.map(([who, what]) => <li key={who}><strong>{who}:</strong> {what}</li>)}</ul>
          <dl className="calls-list">
            {movers.map(code => <div key={code}><dt>{code}</dt><dd><strong>{players[code].word}:</strong> {players[code].note}.</dd></div>)}
          </dl>
        </div>
      </div>
    </>
  );
}

const Terms = ({ items }) => <dl className="calls-list terms">{items.map(([word, meaning]) => <div key={word}><dt>{word}</dt><dd>{meaning}</dd></div>)}</dl>;
const Bullets = ({ items }) => <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>;

export default function Tactics() {
  return (
    <>
      <section className="panel" id="tactics">
        <p className="eyebrow">9U · 7v7</p>
        <h1>How We Play</h1>
        <p className="big-idea"><strong>Get wide when we have the ball.</strong> <strong>Get compact when we lose it.</strong></p>
        <p>These are the jobs, movements and words we use at practice and in games. Go over one section at a time with your player.</p>
        <div className="info-links"><a className="text-link" href="#roles">Positions</a><a className="text-link" href="#movement">Movement</a><a className="text-link" href="#thirds">Field thirds</a><a className="text-link" href="#language">Team language</a><a className="text-link" href="#coach-boards">For coaches</a></div>
        <div className="actions board-print"><a className="button" href="/galaxy-tactics-boards.pdf" target="_blank" rel="noopener">Print the team boards (PDF)</a></div>
      </section>
      <section className="panel" id="roles" aria-labelledby="roles-title">
        <h2 id="roles-title">Positions and Jobs</h2>
        <p>We line up in a {formation}: two backs, three midfielders and one striker in front of the goalkeeper.</p>
        <div className="board">
          <Field label={`Our ${formation} formation: goalkeeper, left and right back, left, center and right mid, and striker.`}>
            {order.map(code => <Player key={code} code={code} at={spots[code]} />)}
          </Field>
          <div className="roles">
            {roles.map(role => (
              <article key={role.code}>
                <h3><span>{role.code}</span> {role.name}</h3>
                <p className="role-job">{role.job}</p>
                <dl><dt>With the ball</dt><dd>{role.attack}</dd><dt>Without the ball</dt><dd>{role.defend}</dd></dl>
              </article>
            ))}
          </div>
        </div>
        <p className="after-list"><strong>Know your job. Help your teammates. Move together.</strong></p>
        <a className="text-link" href="#position-training">Practice your position at home</a>
      </section>
      <section className="panel" id="movement" aria-labelledby="movement-title">
        <h2 id="movement-title">How We Move</h2>
        <p>Choose who has the ball and which side it’s on. Gold arrows show where each player goes. Use them as a guide, not a fixed pattern.</p>
        <MovementBoard />
      </section>
      <section className="panel" id="thirds" aria-labelledby="thirds-title">
        <h2 id="thirds-title">Field Thirds</h2>
        <p>Know where you are. Scan. Make the right decision.</p>
        <div className="thirds">
          {thirds.map(third => (
            <section className={`third-${third.key}`} key={third.key}>
              <h3>{third.name}</h3>
              <div><div><h4>With the ball</h4><Bullets items={third.attack} /></div><div><h4>Without the ball</h4><Bullets items={third.defend} /></div></div>
            </section>
          ))}
        </div>
      </section>
      <section className="panel" id="language" aria-labelledby="language-title">
        <h2 id="language-title">Team Language</h2>
        <p>Eight words every player should know. Say your teammate’s name first, and talk before the ball arrives.</p>
        <div className="language">
          <section><h3>With the ball</h3><Terms items={language.attack} /></section>
          <section><h3>Without the ball</h3><Terms items={language.defend} /></section>
        </div>
      </section>
      <section className="panel" id="coach-boards" aria-labelledby="coach-boards-title">
        <h2 id="coach-boards-title">For Coaches</h2>
        <p>More detail for planning practice and game days. Players don’t need to memorize this.</p>
        {coachBoards.map(board => (
          <details className="skill-videos" key={board.title}>
            <summary>{board.title}</summary>
            <p>{board.intro}</p>
            <div className="coach-groups">{board.groups.map(([name, items]) => <section key={name}><h3>{name}</h3><Terms items={items} /></section>)}</div>
          </details>
        ))}
        <div className="actions board-print"><a className="button quiet" href="/galaxy-coach-boards.pdf" target="_blank" rel="noopener">Print the coach boards (PDF)</a></div>
      </section>
    </>
  );
}
