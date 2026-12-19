---
title: "Python: Simple Sudoku solver"
pubDate: 2020-01-01
description: Try Arto Inkala’s 21-clue puzzle by hand, and see how a Python generator solves it by backtracking.
---

Solving Sudokus with Python is surprisingly easy: One can simply start with an empty square and guess a number that doesn't appear in the corresponding row, column and square and then recursively do this again for the next empty square until either there is no square left or one hits a square with no possible candidates. In the latter case one of the previous guesses must have been wrong and the recursion should go back one step and try the next valid number for that square.


So a simple Python implementation could look like this:

```python
def solve(board):
    if position := next(((x, y) for x in range(9) for y in range(9) if not board[x][y]), None):
        x, y = position
        found = [board[i][j] for i in range(9) for j in range(9) if i == x or j == y or (x//3)*3 <= i <= (x//3)*3+2 and (y//3)*3 <= j <= (y//3)*3+2]
        for candidate in set(range(1, 10)) - set(found):
            board[x][y] = candidate
            yield from solve(board)
        board[x][y] = 0
    else:
        yield board
```

**World's hardest sudoku**

<style>
.game {
    --accent: light-dark(#284ec7, #a4c4ff);
    --line: 1px solid color-mix(in srgb, currentColor 25%, transparent);
    --box: 2px solid currentColor;
    max-width: 25rem;
    table { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border: var(--box) }
    td { padding: 0; border: var(--line) }
    td:nth-child(3n) { border-right: var(--box) }
    tr:nth-child(3n) td { border-bottom: var(--box) }
    button { padding: 0; border: 0; background: transparent; color: var(--accent); cursor: pointer; font: inherit; font-variant-numeric: tabular-nums }
    td button { width: 100%; aspect-ratio: 1; font-size: clamp(1.125rem, 5vw, 1.5rem) }
    .given { color: inherit; font-weight: bold }
    .pad { display: flex; gap: .25rem; margin-top: 1rem }
    .pad button { flex: 1; min-height: 2.75rem; font-size: 1.125rem; border: var(--line); border-radius: .3rem }
    button:hover, .match { background: color-mix(in srgb, var(--accent) 14%, transparent); border-color: var(--accent) }
    .active { background: color-mix(in srgb, var(--accent) 26%, transparent); outline: 2px solid var(--accent); outline-offset: -1px; position: relative }
    .pad .match { outline: 2px solid var(--accent); outline-offset: -2px }
}
</style>

<main class="game"><table></table><div class="pad"></div></main>

<script type="module">
const puzzle = '800000000003600000070090200050007000000045700000100030001000068008500010090000400';
const [game, grid, pad] = document.querySelectorAll('.game, table, .pad');

grid.innerHTML = puzzle.replace(/.{9}/g, r => `<tr>${r.replace(/\d/g, n => `<td><button${+n ? ' class="given"' : ''}>${+n || ''}</button></td>`)}</tr>`);
pad.innerHTML = '123456789'.replace(/\d/g, '<button>$&</button>');

let cell;
const update = val => {
    if (val != null && cell && !cell.matches('.given')) cell.textContent = val === cell.textContent ? '' : val;
    for (const button of game.querySelectorAll('button')) {
        button.classList.toggle('active', button === cell);
        button.classList.toggle('match', !!cell?.textContent && button.textContent === cell.textContent);
    }
};

game.onclick = ({target}) => (pad.contains(target) ? update(target.textContent) : target.closest('td button') && update(cell = target.closest('td button'), null));
document.onkeydown = ({key}) => /^[1-9]$/.test(key) ? update(key) : /Backspace|Delete|0/.test(key) && update('');
</script>
