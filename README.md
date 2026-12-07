# Rubik's Cube Solver

A dependency-free Node.js 22 solver for Make.fun's 3x3x3 half-turn-metric task.

## Approach

- Converts the Kociemba facelet string into cubie coordinates.
- Uses a two-phase search with precomputed move and pruning tables.
- First obtains a guaranteed valid solution of at most 22 moves.
- Runs a deterministic 10,000,000-node search for a shorter solution and keeps it only when it improves the first result.
- Uses a fixed node budget rather than a wall-clock cutoff, so repeated executions produce byte-identical answers.
- Writes one `solution.txt` for each input cube.

The two-phase implementation is based on the MIT-licensed cubejs 1.3.2 implementation; see `NOTICE` and `LICENSE`.

## Run

```sh
node main.ts
```

For local practice data:

```sh
MAKEFUN_INPUT_DIR=path/to/practice/input \
MAKEFUN_OUTPUT_DIR=./out \
node main.ts
```

No network access, external packages, API keys, or environment secrets are used.

## Local validation

The practice set contains ten cubes. The current build solved all ten and scored **649,939 / 1,000,000** with the kit's sealed practice scorer, versus **564,967** for the kit's house two-phase baseline. Two consecutive runs produced byte-identical output. Practice results are a development check, not a prediction of the hidden final set.
