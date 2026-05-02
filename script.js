const grid = document.getElementById('sudokuGrid');

// Create 9x9 input boxes
for (let i = 0; i < 81; i++) {
    const input = document.createElement('input');
    input.type = 'text';
    input.maxLength = 1;
    input.dataset.index = i;
    grid.appendChild(input);
}

const inputs = grid.querySelectorAll('input');
let board = Array.from({length: 9}, () => Array(9).fill(0));

const getBtn = document.getElementById('GetPuzzle');
const solveBtn = document.getElementById('SolvePuzzle');

// Hardcoded valid Sudoku puzzles for instant loading
const localPuzzles = [
    [
        [0,6,0,1,0,4,0,5,0],
        [0,0,8,3,0,5,6,0,0],
        [2,0,0,0,0,0,0,0,1],
        [8,0,0,4,0,7,0,0,6],
        [0,0,6,0,0,0,3,0,0],
        [7,0,0,9,0,1,0,0,4],
        [5,0,0,0,0,0,0,0,2],
        [0,0,7,2,0,6,9,0,0],
        [0,4,0,5,0,8,0,7,0]
    ],
    [
        [5,3,0,0,7,0,0,0,0],
        [6,0,0,1,9,5,0,0,0],
        [0,9,8,0,0,0,0,6,0],
        [8,0,0,0,6,0,0,0,3],
        [4,0,0,8,0,3,0,0,1],
        [7,0,0,0,2,0,0,0,6],
        [0,6,0,0,0,0,2,8,0],
        [0,0,0,4,1,9,0,0,5],
        [0,0,0,0,8,0,0,7,9]
    ],
    [
        [0,0,0,2,6,0,7,0,1],
        [6,8,0,0,7,0,0,9,0],
        [1,9,0,0,0,4,5,0,0],
        [8,2,0,1,0,0,0,4,0],
        [0,0,4,6,0,2,9,0,0],
        [0,5,0,0,0,3,0,2,8],
        [0,0,9,3,0,0,0,7,4],
        [0,4,0,0,5,0,0,3,6],
        [7,0,3,0,1,8,0,0,0]
    ],
    [
        [1,0,0,4,8,9,0,0,6],
        [7,3,0,0,0,0,0,4,0],
        [0,0,0,0,0,1,2,9,5],
        [0,0,7,1,2,0,6,0,0],
        [5,0,0,7,0,3,0,0,8],
        [0,0,6,0,9,5,7,0,0],
        [9,1,4,6,0,0,0,0,0],
        [0,2,0,0,0,0,0,3,7],
        [8,0,0,5,1,2,0,0,4]
    ],
    [
        [0,2,0,6,0,8,0,0,0],
        [5,8,0,0,0,9,7,0,0],
        [0,0,0,0,4,0,0,0,0],
        [3,7,0,0,0,0,5,0,0],
        [6,0,0,0,0,0,0,0,4],
        [0,0,8,0,0,0,0,1,3],
        [0,0,0,0,2,0,0,0,0],
        [0,0,9,8,0,0,0,3,6],
        [0,0,0,3,0,6,0,9,0]
    ]
];

// Get Puzzle Button
getBtn.addEventListener('click', () => {
    // Select a random puzzle from the local array
    const randomIndex = Math.floor(Math.random() * localPuzzles.length);
    board = JSON.parse(JSON.stringify(localPuzzles[randomIndex])); // deep copy
    fillBoard();
});

// Solve Puzzle Button
solveBtn.addEventListener('click', () => {
    sudokuSolver(0,0);
});

// Fill board in inputs
function fillBoard() {
    for(let i=0;i<9;i++){
        for(let j=0;j<9;j++){
            inputs[i*9+j].value = board[i][j]===0?'':board[i][j];
        }
    }
}

// Sudoku solver functions
function isSafe(row,col,val){
    for(let i=0;i<9;i++){
        if(board[row][i]===val || board[i][col]===val) return false;
    }
    const startRow = row - row%3;
    const startCol = col - col%3;
    for(let i=startRow;i<startRow+3;i++){
        for(let j=startCol;j<startCol+3;j++){
            if(board[i][j]===val) return false;
        }
    }
    return true;
}

function sudokuSolver(row,col){
    if(row===9){
        fillBoard();
        return true;
    }
    if(col===9) return sudokuSolver(row+1,0);
    if(board[row][col]!==0) return sudokuSolver(row,col+1);
    for(let val=1;val<=9;val++){
        if(isSafe(row,col,val)){
            board[row][col]=val;
            if(sudokuSolver(row,col+1)) return true;
            board[row][col]=0;
        }
    }
    return false;
}
