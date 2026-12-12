// AMAL — Lumen. Each module initialises only when its section exists on the page.
import { initUI } from './ui.js';
import { initLumen } from './lumen.js';
import { initWork } from './work.js';
import { initSkillsMap } from './skills-map.js';

const run = (name, fn) => { try { fn(); } catch (err) { console.error(`[${name}]`, err); } };
run('ui', initUI);
run('lumen', initLumen);
run('work', initWork);
run('skills', initSkillsMap);
