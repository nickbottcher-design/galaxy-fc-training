export function mountNavigation() {
  const viewForHash = {
    home: 'home', teams: 'home', schedule: 'schedule', news: 'news', parents: 'parents', join: 'join', training: 'training',
    'position-training': 'training', videos: 'training', winter: 'winter', goalkeeper: 'goalkeeper', 'two-day': 'two-day', tactics: 'tactics', watch: 'watch',
    'positions-jobs': 'tactics', 'team-words': 'tactics', 'field-thirds': 'tactics', 'lose-the-ball': 'tactics', 'game-situations': 'tactics', 'tactics-quiz': 'tactics', 'parent-guide': 'tactics',
    about: 'about', 'about-bays': 'about', coaches: 'about', standards: 'about'
  };

  function showView() {
    const route = location.hash.slice(1) || 'home';
    const view = Object.hasOwn(viewForHash, route) ? viewForHash[route] : 'home';
    for (const name of ['home', 'schedule', 'news', 'parents', 'join', 'training', 'winter', 'goalkeeper', 'two-day', 'tactics', 'watch', 'about']) {
      document.getElementById(name + '-view').hidden = name !== view;
    }
    document.querySelectorAll('.top nav a, .join-link').forEach(link => {
      const anchor = link.hash.slice(1);
      if (anchor === route || (anchor === 'about' && view === 'about')
        || (anchor === 'training' && ['training', 'winter', 'goalkeeper', 'two-day', 'tactics', 'watch'].includes(view))) {
        link.setAttribute('aria-current', anchor === 'teams' ? 'location' : 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
    if (['teams', 'position-training', 'videos', 'about-bays', 'coaches', 'standards', 'social',
      'positions-jobs', 'team-words', 'field-thirds', 'lose-the-ball', 'game-situations', 'tactics-quiz', 'parent-guide'].includes(route)) {
      document.getElementById(route).scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }

  window.addEventListener('hashchange', showView);
  showView();
  return () => window.removeEventListener('hashchange', showView);
}
