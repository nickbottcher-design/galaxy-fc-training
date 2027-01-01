import { element, videoPicker } from './drillCard.js';
import { moreWords, moves, questions, roles, shapes, situations, teamWords, thirds } from './tacticsPlan.js';
import { skills } from './videos.js';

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

const mirrorKey = key => ({ LM: 'RM', RM: 'LM', LB: 'RB', RB: 'LB' })[key] || key;
const mirrorSpot = ([x, ...rest]) => [100 - x, ...rest];

function toggles(id, options, onPick) {
  const buttons = options.map(([value, label]) => {
    const button = element('button', label);
    button.type = 'button';
    button.addEventListener('click', () => onPick(value));
    return button;
  });
  fill(id, ...buttons);
  return current => buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(options[index][0] === current)));
}

function mountBoard() {
  let moment = 'start';
  let side = 'left';
  let role = 'CM';
  const board = document.getElementById('tactics-board');
  const lines = svg('svg', { viewBox: '0 0 300 360', 'aria-hidden': 'true' });
  lines.append(...fieldLines(300, 360));
  const ball = element('span', '', 'board-ball');
  const opponent = element('span', 'X', 'board-opponent');
  ball.setAttribute('aria-hidden', 'true');
  opponent.setAttribute('aria-hidden', 'true');

  const players = Object.entries(roles).map(([key, { name }]) => {
    const button = element('button', '', key === 'GK' ? 'board-player keeper' : 'board-player');
    const move = element('small');
    button.type = 'button';
    button.append(element('span', key), move);
    button.addEventListener('click', () => {
      role = key;
      render();
    });
    return { key, name, button, move };
  });
  board.replaceChildren(lines, opponent, ball, ...players.map(({ button }) => button));

  const showMoment = toggles('tactics-moments', [['start', 'Starting shape'], ['have', 'We have the ball'], ['they', 'They have the ball']], value => {
    moment = value;
    render();
  });
  const showSide = toggles('tactics-sides', [['left', 'Ball on the left'], ['right', 'Ball on the right']], value => {
    side = value;
    render();
  });

  function place(node, spot) {
    node.hidden = !spot;
    if (!spot) return;
    node.style.left = spot[0] + '%';
    node.style.top = spot[1] + '%';
  }

  function render() {
    const shape = shapes[moment];
    const mirrored = moment !== 'start' && side === 'right';
    const spotFor = key => (mirrored ? mirrorSpot(shape.spots[mirrorKey(key)]) : shape.spots[key]);
    for (const { key, name, button, move } of players) {
      const spot = spotFor(key);
      place(button, spot);
      move.textContent = spot[2] || '';
      move.hidden = !spot[2];
      button.setAttribute('aria-label', name + (spot[2] ? ': ' + spot[2] : ''));
      button.setAttribute('aria-pressed', String(key === role));
    }
    for (const [node, spot] of [[ball, shape.ball], [opponent, shape.opponent]]) place(node, spot && (mirrored ? mirrorSpot(spot) : spot));
    showMoment(moment);
    showSide(side);
    document.getElementById('tactics-sides').hidden = moment === 'start';
    document.getElementById('tactics-moment-text').textContent = shape.text;

    const details = roles[role];
    const word = spotFor(role)[2];
    const now = element('p', '', 'role-now');
    if (word) now.append(element('strong', word + ': '), moves[word]);
    const jobs = element('dl', '', 'role-jobs');
    for (const [key, label] of [['have', 'When we have the ball'], ['they', 'When they have the ball']]) {
      const row = element('div', '', key === moment ? 'current' : '');
      row.append(element('dt', label), element('dd', details[key]));
      jobs.append(row);
    }
    const remember = element('p', '', 'role-remember');
    remember.append(element('strong', 'Remember: '), details.remember);
    const [href, label] = details.practice || ['#position-training', '30-day position program'];
    const link = element('a', 'Practice at home: ' + label, 'text-link');
    link.href = href;
    fill('tactics-role', element('h3', details.name), element('p', details.job, 'role-job'), ...(word ? [now] : []), jobs, remember, link);
  }
  render();
}

function wordList(words) {
  const list = element('dl', '', 'word-list');
  list.append(...words.map(([word, meaning]) => {
    const row = element('div');
    row.append(element('dt', word), element('dd', meaning));
    return row;
  }));
  return list;
}

function thirdCard({ key, name, where, have, they }) {
  const card = element('section', '', 'third ' + key);
  const heading = element('h3', name);
  heading.append(element('small', where));
  const column = (label, items) => {
    const box = element('div');
    const list = element('ul');
    list.append(...items.map(item => element('li', item)));
    box.append(element('h4', label), list);
    return box;
  };
  card.append(heading, column('With the ball', have), column('Without the ball', they));
  return card;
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
  fill('thirds-list', ...thirds.map(thirdCard));
  for (const [id, label, words] of [['words-have', 'With the ball', teamWords.have], ['words-they', 'Without the ball', teamWords.they]]) {
    fill(id, element('h3', label), wordList(words));
  }
  fill('words-more', ...moreWords.map(([label, words]) => {
    const details = element('details');
    const body = element('div', '', 'session');
    body.append(wordList(words));
    details.append(element('summary', 'More words: ' + label.toLowerCase()), body);
    return details;
  }));
  fill('situation-list', ...situations.map((situation, index) => {
    const card = element('section', '', 'situation');
    const text = element('div');
    const answer = element('details', '', 'answer');
    answer.append(element('summary', 'Show the answer'), element('p', situation.text));
    text.append(element('h3', situation.name), element('p', situation.question, 'situation-question'), answer);
    card.append(diagram(situation, index), text);
    return card;
  }));
  fill('quiz-list', ...questions.map(([question, answer]) => {
    const details = element('details');
    details.append(element('summary', question), element('p', answer, 'session'));
    return details;
  }));
  fill('tactics-videos', videoPicker(skills.tactics.videos));
}
