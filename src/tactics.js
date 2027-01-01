import { element, videoPicker } from './drillCard.js';
import { phases, questions, roles, situations, words } from './tacticsPlan.js';

const fill = (id, ...nodes) => document.getElementById(id).replaceChildren(...nodes);

function svg(tag, attributes, text) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  if (text) node.textContent = text;
  return node;
}

function fieldLines(width, height) {
  const box = width * .44;
  const depth = height * .13;
  return [
    svg('rect', { x: 6, y: 6, width: width - 12, height: height - 12 }),
    svg('path', { d: `M6 ${height / 2}H${width - 6}M${(width - box) / 2} 6v${depth}h${box}v-${depth}M${(width - box) / 2} ${height - 6}v-${depth}h${box}v${depth}` }),
    svg('circle', { cx: width / 2, cy: height / 2, r: width * .1 })
  ].map(line => {
    line.setAttribute('class', 'field-line');
    return line;
  });
}

function mountBoard() {
  let phase = phases[0];
  let role = 'CM';
  const board = document.getElementById('tactics-board');
  const lines = svg('svg', { viewBox: '0 0 300 360', 'aria-hidden': 'true' });
  lines.append(...fieldLines(300, 360));
  const ball = element('span', '', 'board-ball');
  const opponent = element('span', 'X', 'board-opponent');
  ball.setAttribute('aria-hidden', 'true');
  opponent.setAttribute('aria-hidden', 'true');

  const players = Object.entries(roles).map(([key, { name }]) => {
    const button = element('button', key, key === 'GK' ? 'board-player keeper' : 'board-player');
    button.type = 'button';
    button.setAttribute('aria-label', name);
    button.addEventListener('click', () => {
      role = key;
      render();
    });
    return [key, button];
  });
  board.replaceChildren(lines, opponent, ...players.map(([, button]) => button), ball);

  const phaseButtons = phases.map(item => {
    const button = element('button', item.name);
    button.type = 'button';
    button.addEventListener('click', () => {
      phase = item;
      render();
    });
    return button;
  });
  fill('tactics-phases', ...phaseButtons);

  function place(node, spot) {
    node.hidden = !spot;
    if (!spot) return;
    node.style.left = spot[0] + '%';
    node.style.top = spot[1] + '%';
  }

  function render() {
    for (const [key, button] of players) {
      place(button, phase.spots[key]);
      button.setAttribute('aria-pressed', String(key === role));
    }
    place(ball, phase.ball);
    place(opponent, phase.opponent);
    phaseButtons.forEach((button, index) => button.setAttribute('aria-pressed', String(phases[index] === phase)));
    document.getElementById('tactics-phase-text').textContent = phase.text;

    const details = roles[role];
    const jobs = element('dl', '', 'role-jobs');
    for (const { key, name } of phases.slice(1)) {
      const row = element('div', '', key === phase.key ? 'current' : '');
      row.append(element('dt', name), element('dd', details[key]));
      jobs.append(row);
    }
    const remember = element('p', '', 'role-remember');
    remember.append(element('strong', 'Remember: '), details.remember);
    const [href, label] = details.practice || ['#position-training', '30-day position program'];
    const link = element('a', 'Practice at home: ' + label, 'text-link');
    link.href = href;
    fill('tactics-role', element('h3', details.name), jobs, remember, link);
  }
  render();
}

function diagram({ alt, spots, opponents, ball, arrows }, index) {
  const marker = 'arrowhead-' + index;
  const picture = svg('svg', { viewBox: '0 0 300 198', role: 'img', 'aria-label': alt, class: 'situation-field' });
  const defs = svg('defs', {});
  const head = svg('marker', { id: marker, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto' });
  head.append(svg('path', { d: 'M0 0 10 5 0 10z', class: 'arrowhead' }));
  defs.append(head);
  const token = (label, [x, y], className) => {
    const group = svg('g', { class: className });
    group.append(svg('circle', { cx: x, cy: y, r: 13 }), svg('text', { x, y: y + 3.2 }, label));
    return group;
  };
  picture.append(
    defs, ...fieldLines(300, 198),
    ...opponents.map(spot => token('X', spot, 'token opponent')),
    ...Object.entries(spots).map(([key, spot]) => token(key, spot, key === 'GK' ? 'token keeper' : 'token')),
    ...arrows.map(([from, to, kind]) => svg('path', { d: `M${from}L${to}`, class: 'arrow ' + kind, 'marker-end': `url(#${marker})` })),
    svg('circle', { cx: ball[0], cy: ball[1], r: 4.5, class: 'token-ball' })
  );
  return picture;
}

export function mountTactics() {
  mountBoard();
  fill('tactics-situations', ...situations.map((situation, index) => {
    const card = element('section', '', 'situation');
    const text = element('div');
    const think = element('p');
    think.append(element('strong', 'Think: '), situation.think);
    text.append(element('h3', situation.name), element('p', situation.text), think);
    card.append(diagram(situation, index), text);
    return card;
  }));
  fill('tactics-quiz', ...questions.map(([question, answer]) => {
    const details = element('details');
    details.append(element('summary', question), element('p', answer, 'session'));
    return details;
  }));
  fill('tactics-words', ...words.flatMap(([word, meaning]) => [element('dt', word), element('dd', meaning)]));
  fill('tactics-videos', videoPicker('tactics'));
}
