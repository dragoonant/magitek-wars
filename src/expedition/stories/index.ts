// The story registry (spec 21 R-E17): one import per hero story file.
import type { HeroStory } from '../story';
import { STORY as coil_aruvi } from './coil-aruvi';
import { STORY as coil_halcy } from './coil-halcy';
import { STORY as ember_crucible } from './ember-crucible';
import { STORY as ember_torva } from './ember-torva';
import { STORY as prism_tamsin } from './prism-tamsin';
import { STORY as prism_ysolde } from './prism-ysolde';
import { STORY as storm_jax } from './storm-jax';
import { STORY as storm_odile } from './storm-odile';
import { STORY as tide_corra } from './tide-corra';
import { STORY as tide_maren } from './tide-maren';
import { STORY as under_penn } from './under-penn';
import { STORY as under_sable } from './under-sable';

export const STORY_LIST: HeroStory[] = [coil_aruvi, coil_halcy, ember_crucible, ember_torva, prism_tamsin, prism_ysolde, storm_jax, storm_odile, tide_corra, tide_maren, under_penn, under_sable];
