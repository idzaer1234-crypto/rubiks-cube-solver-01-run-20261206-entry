import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const INPUT = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const NODE_BUDGET = 10_000_000;

initTables();
for (const id of readdirSync(INPUT).filter((x) => /^i\d{3}$/.test(x)).sort()) {
  const facelets = readFileSync(join(INPUT, id, 'cube.txt'), 'utf8').trim();
  const cube = Cube.fromFacelets(facelets);
  if (!cube) throw new Error(`Invalid cube: ${id}`);

  const first = solve(cube, { maxLength: 22, first: true });
  const searched = solve(cube, { maxLength: 22, nodes: NODE_BUDGET, first: false });
  const moves = searched.moves && (!first.moves || searched.moves.length <= first.moves.length)
    ? searched.moves
    : first.moves;
  if (!moves) throw new Error(`No solution found for ${id}`);

  const dir = join(OUTPUT, id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'solution.txt'), `${moves.map(moveName).join(' ')}\n`, 'utf8');
}
