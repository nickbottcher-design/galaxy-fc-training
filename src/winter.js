import { drillBody, element } from './drillCard.js';
import { winterWeeks } from './winterPlan.js';

const sessionDays = ['Tuesday', 'Thursday', 'Saturday'];
const labels = [
  ['First drill · 5–13 min', '6 rounds: 45 seconds on, 30 seconds off'],
  ['Second drill · 13–21 min', '6 rounds: 45 seconds on, 30 seconds off'],
  ['Challenge · 21–28 min', 'Short tries, with time to reset']
];

export function mountWinter() {
  document.getElementById('winter-weeks').replaceChildren(...winterWeeks.map(({ title, sessions }, week) => {
    const details = element('details', '', 'winter-week');
    const summary = element('summary', 'Week ' + (week + 1) + ' · ' + title);

    const list = element('div', '', 'winter-sessions');
    sessions.forEach((drills, index) => {
      const session = element('details', '', 'winter-session');
      const heading = element('summary', sessionDays[index]);
      heading.append(element('span', drills.map(drill => drill.name).join(' · '), 'session-drills'));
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
