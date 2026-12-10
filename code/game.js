function Tile(position, color, occupied) {
    this.position = position;
    this.color = color;
    this.occupied = occupied;
}


/**
 *  Tablero 8x8
 *  
 */

const board = document.getElementById("board");

var playerColor = "black";
var CPUColor = "white";

var currentTurn = (playerColor === "black") ? "player" : "cpu";
var countBlack = 0;
var countWhite = 0;

var rows = [];
var tilesToFlip = [];


function init() {

    for (let i = 0; i < 8; i++) {
        var columns = [];

        for (let j = 0; j < 8; j++) {
            var tile = new Tile([i][j], "none", false);
            columns.push(tile);

        }
        rows.push(columns);
    }

    var tileWhite1 = new Tile([3][3], "white", true);
    var tileWhite2 = new Tile([4][4], "white", true);
    var tileBlack1 = new Tile([3][4], "black", true);
    var tileBlack2 = new Tile([4][3], "black", true);

    rows[3].splice(3, 1, tileWhite1);
    rows[4].splice(4, 1, tileWhite2);
    rows[3].splice(4, 1, tileBlack1);
    rows[4].splice(3, 1, tileBlack2);

    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            const tile = rows[i][j];
            const cell = document.createElement("div");

            tile.position = [i, j];

            cell.id = `${i}-${j}`;
            cell.classList.add(tile.color);
            cell.textContent = tile.color;

            cell.addEventListener("click", set);
            board.appendChild(cell);
        }
    }
}

function gameMaster(newTurn) {
    currentTurn = newTurn;

    if(hasFinished()){
        (countBlack > countWhite) ? alert("Partida finalizada, ganan negras") : alert("Partida finalizada, ganan blancas");
    }

    if (currentTurn === "cpu") {
        cpuTurn();
    }
}

function cpuTurn() {
    const validMoves = getValidMoves();

    if (validMoves.length === 0) return;


    const randomIndex = Math.floor(Math.random() * validMoves.length);
    const [row, col] = validMoves[randomIndex];

    const cell = document.getElementById(`${row}-${col}`);
    rows[row][col].color = CPUColor;
    rows[row][col].occupied = true;

    cell.classList.remove("none");
    cell.classList.add(CPUColor);
    cell.textContent = CPUColor;

    paintTiles(row, col, CPUColor);
    gameMaster("player");
}

function getTilesToFlip(row, col, color) {
    const opponentColor = color === "black" ? "white" : "black";

    const directions = [
        [-1, 0], // Arriba
        [1, 0],  // Abajo
        [0, -1], // Izquierda
        [0, 1],  // Derecha
        [-1, -1], // Diagonal superior izquierda
        [-1, 1],  // Diagonal superior derecha
        [1, -1],  // Diagonal inferior izquierda
        [1, 1]   // Diagonal inferior derecha
    ];

    const tilesToFlip = [];

    for (const [rowDir, colDir] of directions) {
        let r = row + rowDir;
        let c = col + colDir;

        const directionTiles = [];

        while (rows[r]?.[c]?.color === opponentColor) {
            directionTiles.push([r, c]);

            r += rowDir;
            c += colDir;
        }

        if (directionTiles.length > 0 && rows[r]?.[c]?.color === color) {
            tilesToFlip.push(...directionTiles);
        }
    }

    return tilesToFlip;
}

function canISet(row, col, color) {
    if (rows[row][col].occupied) {
        return false;
    }

    return getTilesToFlip(row, col, color).length > 0;
}

function paintTiles(row, col, color) {
    const tiles = getTilesToFlip(row, col, color);

    for (const [r, c] of tiles) {
        flipTile(r, c, color);
    }
}

function flipTile(row, col, color) {
    const opponentColor = color === "black" ? "white" : "black";

    if (rows[row][col].color === opponentColor) {
        const currentCell = document.getElementById(`${row}-${col}`);
        currentCell.classList.remove(opponentColor);
        currentCell.classList.add(color);
        currentCell.textContent = color;
        rows[row][col].color = color;
    }
}

function getValidMoves() {
    const validMoves = [];

    for (let row = 0; row < rows.length; row++) {
        for (let col = 0; col < rows[row].length; col++) {
            if (canISet(row, col, CPUColor)) {
                validMoves.push([row, col]);
            }
        }
    }

    return validMoves;
}

function set(event) {
    const cell = event.currentTarget;
    const [row, col] = cell.id.split("-").map(Number);
    const tileSelected = rows[row][col];

    console.log(tileSelected);

    if (canISet(row, col, playerColor)) {
        tileSelected.color = playerColor;
        tileSelected.occupied = true;

        cell.classList.remove("none");
        cell.classList.add(playerColor);
        cell.textContent = playerColor;
        paintTiles(row, col, playerColor);
        gameMaster("cpu");
    } else {
        alert(tileSelected.color);
    }

}

function hasFinished(){
    var countNone = 0;
    countBlack = 0;
    countWhite = 0;
    
    for(let i = 0; i < rows.length; i++){
        for(let j = 0; j < rows[i].length; j++){
            if(rows[i][j].color === "black"){
                countBlack++;
            }
            else if(rows[i][j].color === "white"){
                countWhite++;
            }
            else{
                countNone++;
            }
        }
    }

    if(countNone === 0){
        return true;
    }

    return false;
}

init();

document.getElementById("black").addEventListener("click", function(){
    playerColor = "black";
    CPUColor = "white";
    gameMaster("player");
});

document.getElementById("white").addEventListener("click", function(){
    playerColor = "white";
    CPUColor = "black";
    gameMaster("cpu");
});