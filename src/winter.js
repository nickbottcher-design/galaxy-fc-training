import { drillBody, element } from './drillCard.js';
import { winterWeeks } from './winterPlan.js';

const programStart = new Date(2026, 10, 30);
const sessionDays = [['Tuesday', 1], ['Thursday', 3], ['Saturday', 5]];
const labels = [
  ['First drill · 5–13 min', '6 rounds: 45 seconds on, 30 seconds off'],
  ['Second drill · 13–21 min', '6 rounds: 45 seconds on, 30 seconds off'],
  ['Challenge · 21–28 min', 'Short tries, with time to reset']
];

const dateFor = offset => new Date(programStart.getFullYear(), programStart.getMonth(), programStart.getDate() + offset);
const formatDate = date => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

export function mountWinter() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  document.getElementById('winter-weeks').replaceChildren(...winterWeeks.map(({ title, sessions }, week) => {
    const first = week * 7;
    const isCurrent = today >= dateFor(first).getTime() && today < dateFor(first + 7).getTime();
    const details = element('details', '', 'winter-week');
    const summary = element('summary', 'Week ' + (week + 1) + ' · ' + title);
    if (isCurrent) summary.append(element('span', 'This week', 'this-week'));
    summary.append(element('span', formatDate(dateFor(first)) + '–' + formatDate(dateFor(first + 6)), 'winter-dates'));
    details.open = isCurrent;

    const list = element('div', '', 'winter-sessions');
    sessions.forEach((drills, index) => {
      const [dayName, offset] = sessionDays[index];
      const date = dateFor(first + offset);
      const session = element('details', '', 'winter-session');
      const heading = element('summary', dayName + ', ' + formatDate(date));
      heading.append(element('span', drills.map(drill => drill.name).join(' · '), 'session-drills'));
      session.open = date.getTime() === today;
      session.append(heading, ...drills.map((drill, step) => {
        const card = element('section', '', 'drill');
        card.append(element('p', labels[step][0], 'drill-time'), element('h3', drill.name), element('p', labels[step][1], 'drill-reps'), drillBody(drill));
        return card;
      }));
      list.append(session);
    });
    details.append(summary, list);
    return details;
  }));
}
