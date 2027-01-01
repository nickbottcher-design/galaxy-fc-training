import { drillBody, element } from './drillCard.js';
import { plans, weeks } from './positionPlans.js';
import { rosters } from './rosters.js';

export function mountTraining() {
  const byId = id => document.getElementById(id);
  let completion = {};
  try {
    const saved = JSON.parse(localStorage.getItem('galaxy-training-v1') || '{}');
    if (saved && typeof saved === 'object') completion = saved;
  } catch {
    // The program still works if storage is unavailable.
  }

  for (const [team, players] of Object.entries(rosters)) {
    const items = players.map(([number, name]) => {
      const row = document.createElement('li');
      const jersey = document.createElement('b');
      jersey.textContent = number ? '#' + number : '—';
      row.append(jersey, name);
      return row;
    });
    byId('roster-' + team).replaceChildren(...items);
  }

  let position = 0;
  let weekIndex = 0;
  const positionButtons = plans.map((plan, index) => {
    const button = document.createElement('button');
    const title = document.createElement('strong');
    const focus = document.createElement('span');
    button.type = 'button';
    button.className = 'position';
    button.setAttribute('aria-pressed', 'false');
    title.textContent = plan.name;
    focus.textContent = plan.focus;
    button.append(title, focus);
    button.addEventListener('click', () => {
      position = index;
      const done = checkedDays();
      weekIndex = Math.max(0, weeks.findIndex(week => Array.from({ length: week.end - week.start + 1 }, (_, day) => week.start + day).some(day => !done.has(day))));
      byId('program').hidden = false;
      renderProgram();
    });
    return button;
  });
  byId('positions').replaceChildren(...positionButtons);

  const weekButtons = weeks.map((week, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Days ' + week.start + '–' + week.end + ': ' + week.name;
    button.addEventListener('click', () => {
      weekIndex = index;
      renderProgram();
    });
    return button;
  });
  byId('weeks').replaceChildren(...weekButtons);

  function programLink({ href, label }) {
    const link = element('a', label, 'text-link');
    link.href = href;
    return link;
  }

  function checkedDays() {
    return new Set(Array.isArray(completion[position]) ? completion[position] : []);
  }

  function updateProgress() {
    const count = checkedDays().size;
    byId('progress').value = count;
    byId('progress-label').textContent = count + ' / 30 days complete';
  }

  function sessionFor(day, plan) {
    const index = (day - 1) % 7;
    if (day === 29) return { name: 'Repeat your toughest drill', steps: ['Pick one drill from this month that still feels hard.', 'Do two sets of five controlled reps.', 'Notice what changes when you slow down.'] };
    if (day === 30) return { name: 'Game-day review', steps: ['Repeat a favorite drill.', 'Repeat one that challenged you.', 'Pick one thing you want to try the next time you play.'] };
    if (index === 5) return { name: 'Light activity', skill: 'control', steps: ['Take an easy walk, or spend a few minutes getting comfortable touches on the ball.'] };
    if (index === 6) return { name: 'Rest', steps: ['Take the day off from training.'] };
    return plan.drills[index];
  }

  function dayDetails(day, plan, week, nextDay) {
    const drill = sessionFor(day, plan);
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    const section = document.createElement('div');
    const button = document.createElement('button');

    function updateLabel() {
      const complete = checkedDays().has(day);
      summary.textContent = 'Day ' + day + ' · ' + drill.name + (complete ? ' · Complete' : day === nextDay ? ' · Up next' : '');
      button.textContent = complete ? 'Undo completion' : 'Mark as complete';
    }

    details.dataset.day = day;
    section.className = 'session';
    button.type = 'button';
    button.className = 'complete';
    button.addEventListener('click', () => {
      const days = checkedDays();
      if (days.has(day)) days.delete(day);
      else days.add(day);
      completion[position] = [...days];
      try {
        localStorage.setItem('galaxy-training-v1', JSON.stringify(completion));
      } catch {
        byId('progress-label').title = 'Progress is available for this visit only.';
      }
      renderProgram();
      const target = days.has(day) ? byId('days').querySelector('details[open]') : byId('days').querySelector('[data-day="' + day + '"]');
      const heading = target?.querySelector('summary');
      if (heading) {
        target.open = true;
        heading.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'nearest' });
      } else {
        byId('program-title').scrollIntoView({ block: 'nearest' });
      }
    });
    updateLabel();
    details.open = day === nextDay;
    if (plan.drills.includes(drill)) {
      const dayPlan = element('dl', '', 'drill-notes day-plan');
      dayPlan.append(
        element('dt', 'Warm up'), element('dd', plan.warmup || 'About 3 minutes of light dribbling and easy changes of direction.'),
        element('dt', 'How much'), element('dd', drill.amount || week.amount),
        element('dt', 'This week'), element('dd', week.cue),
        element('dt', 'Finish'), element('dd', 'Get some water and ask what felt better today.')
      );
      section.append(dayPlan);
    }
    section.append(drillBody(drill), button);
    details.append(summary, section);
    return details;
  }

  function renderProgram() {
    const plan = plans[position];
    const week = weeks[weekIndex];
    byId('program-title').textContent = plan.name + ' · ' + week.name;
    updateProgress();
    positionButtons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === position)));
    weekButtons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === weekIndex)));
    byId('program-note').replaceChildren(...[plan.note && element('p', plan.note), plan.link && programLink(plan.link)].filter(Boolean));
    const done = checkedDays();
    let nextDay = 1;
    while (done.has(nextDay)) nextDay += 1;
    const days = Array.from({ length: week.end - week.start + 1 }, (_, index) =>
      dayDetails(index + week.start, plan, week, nextDay)
    );
    byId('days').replaceChildren(...days);
  }
}
