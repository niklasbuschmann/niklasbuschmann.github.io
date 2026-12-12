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
    --line: 1px solid light-dark(#adb5c4, #677085);
    --box: 2px solid light-dark(#30384a, #d6dbea);
    max-width: 25rem;

    table { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border: var(--box) }
    tr:hover { background: transparent }
    td { padding: 0; border: var(--line) }
    td:nth-child(3n) { border-right: var(--box) }
    tr:nth-child(3n) td { border-bottom: var(--box) }

    button {
        padding: 0; border: 0; background: transparent;
        color: var(--accent); cursor: pointer;
        font: inherit; font-variant-numeric: tabular-nums;
    }

    td button {
        display: block; width: 100%; aspect-ratio: 1; line-height: 1;
        font-size: clamp(1.125rem, 5vw, 1.5rem);
    }

    .given { color: inherit; font-weight: bold }

    #buttons { display: flex; gap: .25rem; margin-top: 1rem }

    #buttons button {
        flex: 1; min-height: 2.75rem; font-size: 1.125rem;
        border: var(--line); border-radius: .3rem;
    }

    #buttons button:hover { border-color: var(--accent) }
    button:hover, .match { background: light-dark(#e8efff, #323f60) }
    button[aria-current] { background: light-dark(#cfdeff, #40547e) }

    [aria-current], #buttons .match {
        outline: 2px solid var(--accent);
        outline-offset: -2px;
    }
}
</style>

<main class="game">
    <table id="sudoku" aria-label="Sudoku"></table>
    <div id="buttons" role="group" aria-label="Enter a digit"></div>
</main>

<script type="module">
const puzzle = '800000000003600000070090200050007000000045700000100030001000068008500010090000400';
const $ = s => document.querySelector(s);

for (const row of puzzle.match(/.{9}/g))
    $('#sudoku').insertRow().innerHTML = row.replace(/\d/g, n =>
        `<td><button class="${+n ? 'given' : ''}" title="Cell">${+n || ''}</button></td>`);

$('#buttons').innerHTML = '123456789'.replace(/\d/g, '<button>$&</button>');

let cell;

function play({target: t, key}) {
    if (!key && t.matches('#buttons button'))
        key = t.textContent === cell?.textContent ? '0' : t.textContent;
    else if (!key) cell = t.closest('#sudoku button');

    if (cell && !cell.matches('.given') && /^(\d|Delete|Backspace)$/.test(key))
        cell.textContent = +key || '';

    const n = cell?.textContent;
    for (const b of document.querySelectorAll('.game button')) {
        b.ariaCurrent = b === cell ? 'true' : null;
        b.classList.toggle('match', !!n && b.textContent === n);
    }
}

$('#sudoku').addEventListener('focusin', play);
document.addEventListener('click', play);
$('.game').onkeydown = e => { if (!e.ctrlKey && !e.metaKey && !e.altKey) play(e); };
</script>
