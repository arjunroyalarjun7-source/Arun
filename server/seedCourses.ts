import type { Course } from '../shared/types.ts';
import { BIPC_COURSES } from './data/bipcCourses.ts';
import { MPC_COURSES } from './data/mpcCourses.ts';
import { POLYTECHNIC_COURSES } from './data/polytechnicCourses.ts';
import { HEC_COURSES } from './data/hecCourses.ts';
import { MEC_COURSES } from './data/mecCourses.ts';
import { CEC_COURSES } from './data/cecCourses.ts';

export const SEED_COURSES: Course[] = [
  ...BIPC_COURSES,
  ...MPC_COURSES,
  ...POLYTECHNIC_COURSES,
  ...HEC_COURSES,
  ...MEC_COURSES,
  ...CEC_COURSES,
];
