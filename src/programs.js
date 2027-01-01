import { drillBody, element } from './drillCard.js';
import { blockA, blockB, core, focus, practice } from './goalkeeperPlan.js';
import { twoDayPlan } from './twoDayPlan.js';

function exerciseList(exercises) {
  const list = element('div', '', 'days exercises');
  list.append(...exercises.map(exercise => {
    const details = element('details');
    const summary = element('summary');
    const session = element('div', '', 'session');
    summary.append(element('span', exercise.name, 'exercise-name'), element('span', exercise.reps, 'exercise-reps'));
    session.append(drillBody(exercise));
    details.append(summary, session);
    return details;
  }));
  return list;
}

function load(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The tracker still works for this visit.
  }
}

const fill = (id, ...nodes) => document.getElementById(id).replaceChildren(...nodes);

function goalkeeperTracker() {
  const key = 'galaxy-goalkeeper-v1';
  const done = load(key);
  const table = element('table', '', 'tracker');
  const head = element('tr');
  head.append(...['Week', 'Mon', 'Tue', 'Wed', 'Thu', 'Sat'].map(label => {
    const cell = element('th', label);
    cell.scope = 'col';
    return cell;
  }));
  const thead = element('thead');
  const tbody = element('tbody');
  thead.append(head);
  for (let week = 1; week <= 8; week += 1) {
    const row = element('tr');
    const label = element('th', String(week));
    label.scope = 'row';
    row.append(label, ...['Mon', 'Tue', 'Wed', 'Thu', 'Sat'].map(day => {
      const cell = element('td');
      const wrap = element('label');
      const box = element('input');
      const id = week + day;
      box.type = 'checkbox';
      box.checked = Boolean(done[id]);
      box.setAttribute('aria-label', 'Week ' + week + ' ' + day);
      box.addEventListener('change', () => {
        if (box.checked) done[id] = true;
        else delete done[id];
        save(key, done);
      });
      wrap.append(box);
      cell.append(wrap);
      return cell;
    }));
    tbody.append(row);
  }
  table.append(thead, tbody);
  return table;
}

function jugglingRecord() {
  const key = 'galaxy-juggling-v1';
  const scores = load(key);
  const grid = element('div', '', 'juggling');
  for (let week = 1; week <= 8; week += 1) {
    const label = element('label', 'Week ' + week);
    const input = element('input');
    input.type = 'number';
    input.min = '0';
    input.inputMode = 'numeric';
    input.value = scores[week] ?? '';
    input.addEventListener('input', () => {
      if (input.value === '') delete scores[week];
      else scores[week] = input.value;
      save(key, scores);
    });
    label.append(input);
    grid.append(label);
  }
  return grid;
}

export function mountPrograms() {
  fill('gk-core', exerciseList(core));
  fill('gk-block-a', exerciseList(blockA));
  fill('gk-block-b', exerciseList(blockB));
  fill('gk-practice', exerciseList(practice));
  fill('gk-focus', ...focus.map(([title, text]) => {
    const item = element('li');
    item.append(element('strong', title), element('span', text));
    return item;
  }));
  fill('gk-tracker', goalkeeperTracker());
  twoDayPlan.forEach(({ id, parts }) => parts.forEach((exercises, index) => fill(id + '-part-' + (index + 1), exerciseList(exercises))));
  fill('juggling-record', jugglingRecord());
}
