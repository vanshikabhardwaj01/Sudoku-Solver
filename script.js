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

// Get Puzzle Button
getBtn.addEventListener('click', async () => {
    try {
        const res = await fetch('https://sugoku.onrender.com/board?difficulty=easy');
        const data = await res.json();
        board = data.board;
    } catch (err) {
        console.log("API fail hua, fallback puzzle use kar rahe hain");
        board = [
            [0,6,0,1,0,4,0,5,0],
            [0,0,8,3,0,5,6,0,0],
            [2,0,0,0,0,0,0,0,1],
            [8,0,0,4,0,7,0,0,6],
            [0,0,6,0,0,0,3,0,0],
            [7,0,0,9,0,1,0,0,4],
            [5,0,0,0,0,0,0,0,2],
            [0,0,7,2,0,6,9,0,0],
            [0,4,0,5,0,8,0,7,0]
        ];
    }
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
