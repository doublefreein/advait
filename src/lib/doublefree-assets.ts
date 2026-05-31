/**
 * Preview images hosted on doublefree.in — for local/staging visualization only.
 * Replace with GitHub-hosted WebP paths (or your own URLs) when you add real site photos.
 * @see content/templates/HOSTING.md
 */
export const doublefreeAssets = {
  /** Main project render / site photo */
  projectHero: 'https://doublefree.in/assets/images/advait/LROA.JPG',

  mud: {
    auroville: 'https://doublefree.in/assets/images/mud/auroville.jpg',
    hunnarshala: 'https://doublefree.in/assets/images/mud/hunnarshala.jpg',
    cob: 'https://doublefree.in/assets/images/mud/cob.png',
    rammed: 'https://doublefree.in/assets/images/mud/rammed.png',
    rammedAlt: 'https://doublefree.in/assets/images/mud/rammed1.png',
    adobe: 'https://doublefree.in/assets/images/mud/adobe.png',
    wattleDaub: 'https://doublefree.in/assets/images/mud/wattleDaub.png',
  },

  plans: {
    sitePlan: 'https://doublefree.in/assets/images/advait/sitePlanWM.pdf',
    groundFloor: 'https://doublefree.in/assets/images/advait/groundFloor.pdf',
    firstFloor: 'https://doublefree.in/assets/images/advait/firstFloor.pdf',
  },
} as const;

export const df = doublefreeAssets;
