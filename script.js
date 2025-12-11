const board = document.getElementById("board");
const cells = document.querySelectorAll(".cell");
const gameStatus = document.getElementById("gameStatus");
const resetBtn = document.getElementById("resetBtn");

let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winningCombinations = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6]           // diagonals
];

function handleCellClick(e) {
    const index = e.target.getAttribute("data-index");

    if (gameState[index] !== "" || !gameActive) return;

    gameState[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    checkResult();
}

function checkResult() {
    let winner = null;
    for (let combo of winningCombinations) {
        const [a, b, c] = combo;
        if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
            winner = currentPlayer;
            highlightWinner(combo);
            break;
        }
    }

    if (winner) {
        gameStatus.textContent = `Player ${winner} Wins!`;
        gameActive = false;
        return;
    }

    if (!gameState.includes("")) {
        gameStatus.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    gameStatus.textContent = `Player ${currentPlayer}'s Turn`;
}

function highlightWinner(combo) {
    combo.forEach(i => cells[i].style.background = "linear-gradient(135deg, #ff5f6d, #ffc371)");
}

function resetGame() {
    gameState = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "X";
    cells.forEach(cell => {
        cell.textContent = "";
        cell.style.background = "radial-gradient(circle at top left, #3a74ff, #6fa1ff)";
    });
    gameStatus.textContent = `Player ${currentPlayer}'s Turn`;
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);
