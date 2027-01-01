import { players } from './players.js';
import { skills } from './videos.js';

export function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

// Only one video plays at a time.
function stopVideo() {
  document.querySelectorAll('.video-player').forEach(player => player.replaceChildren());
  document.querySelectorAll('.video-option[aria-pressed="true"]').forEach(option => option.setAttribute('aria-pressed', 'false'));
}

export function mountVideoCleanup() {
  const onToggle = event => {
    if (!event.target.open && event.target.querySelector?.('.video-player iframe')) stopVideo();
  };
  window.addEventListener('hashchange', stopVideo);
  document.addEventListener('toggle', onToggle, true);
  return () => {
    window.removeEventListener('hashchange', stopVideo);
    document.removeEventListener('toggle', onToggle, true);
  };
}

export function videoPicker(videos) {
  const box = element('div', '', 'videos');
  const options = element('div', '', 'video-options');
  const player = element('div', '', 'video-player');

  for (const [id, label, channel, start, tip] of videos) {
    const option = element('button', '', 'video-option');
    const image = element('img');
    const text = element('span', '', 'video-text');
    option.type = 'button';
    option.setAttribute('aria-pressed', 'false');
    image.loading = 'lazy';
    image.alt = '';
    image.width = 320;
    image.height = 180;
    image.src = 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg';
    text.append(element('strong', label), element('small', channel));
    if (tip) text.append(element('span', tip, 'video-tip'));
    option.append(image, text);
    option.addEventListener('click', () => {
      const wasPlaying = option.getAttribute('aria-pressed') === 'true';
      stopVideo();
      if (wasPlaying) return;
      const frame = element('iframe');
      frame.title = tip ? label + ' video' : label + ' by ' + channel;
      frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1' + (start ? '&start=' + start : '');
      const link = element('a', 'Open on YouTube', 'text-link');
      link.href = 'https://www.youtube.com/watch?v=' + id + (start ? '&t=' + start + 's' : '');
      link.target = '_blank';
      link.rel = 'noopener';
      player.replaceChildren(frame, link);
      option.setAttribute('aria-pressed', 'true');
      player.scrollIntoView({ block: 'nearest' });
    });
    options.append(option);
  }
  box.append(options, player);
  return box;
}

// drill: { name, skill, why, setup, steps, parent, say, look, easier, harder, score }
export function drillBody(drill) {
  const body = element('div', '', 'drill-body');
  const notes = element('dl', '', 'drill-notes');
  const note = (label, text) => {
    if (text) notes.append(element('dt', label), element('dd', text));
  };
  if (drill.why) body.append(element('p', drill.why));
  if (drill.setup) {
    const setup = element('p', '', 'drill-setup');
    setup.append(element('strong', 'Set up: '), drill.setup);
    body.append(setup);
  }
  const steps = element('ol', '', 'drill-steps');
  steps.append(...drill.steps.map(step => element('li', step)));
  note('Your job', drill.parent);
  note('Say', drill.say && '“' + drill.say + '”');
  note('Look for', drill.look);
  note('Keep score', drill.score);
  note('Too hard?', drill.easier);
  note('Too easy?', drill.harder);
  body.append(steps, notes);
  if (drill.skill) {
    body.append(element('p', 'Watch how: ' + skills[drill.skill].name, 'video-heading'), videoPicker(skills[drill.skill].videos));
  }
  return body;
}

export function mountVideoLibrary() {
  document.getElementById('video-library').replaceChildren(...Object.entries(skills).map(([key, skill]) => {
    const details = element('details', '', 'skill-videos');
    const summary = element('summary', skill.name);
    summary.append(element('span', skill.videos.length + ' videos', 'skill-count'));
    details.append(summary, videoPicker(skill.videos));
    return details;
  }));
  document.getElementById('challenge-videos').replaceChildren(videoPicker(skills.scanning.videos));
}

export function mountPlayers() {
  document.getElementById('player-videos').replaceChildren(...players.map(({ position, note, videos }) => {
    const section = element('section', '', 'player-group');
    section.append(element('h2', position));
    if (note) section.append(element('p', note));
    section.append(videoPicker(videos));
    return section;
  }));
}
