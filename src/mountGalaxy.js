import { mountVideoCleanup, mountVideoLibrary } from './drillCard.js';
import { mountPrograms } from './programs.js';
import { mountTraining } from './training.js';
import { mountWinter } from './winter.js';
import { mountSchedule } from './schedule.js';
import { mountNavigation } from './navigation.js';

export function mountGalaxy() {
  mountTraining();
  mountWinter();
  mountPrograms();
  mountVideoLibrary();
  const stopVideos = mountVideoCleanup();
  const stopSchedule = mountSchedule();
  const stopNavigation = mountNavigation();

  return () => {
    stopVideos();
    stopSchedule();
    stopNavigation();
  };
}
