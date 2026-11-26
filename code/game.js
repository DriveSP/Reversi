function Tile(position, color, occupied) {
    this.position = position;
    this.color = color;
    this.occupied = occupied;
}


/**
 *  Tablero 8x8
 *  
 */
var playerColor = "black";
var CPUColor = "white";
var rows = [];
var tilesToFlip = [];
const board = document.getElementById("board");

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

function canISet(row, col, color) {
    const tileSelected = rows[row][col];
    const opponentColor = color === "black" ? "white" : "black";

    const hasHorizontalOpponent = rows[row][col + 1]?.color === opponentColor || rows[row][col - 1]?.color === opponentColor;
    const hasVerticalOpponent = rows[row + 1][col]?.color === opponentColor || rows[row - 1][col]?.color === opponentColor;

    if (tileSelected.occupied) {
        return false;
    }

    for (let i = 0; i < 8; i++) {
        // Comprueba si hay mismo color en horizontal
        if (hasHorizontalOpponent && i !== col && rows[row][i].color === color) {
            paintTiles(row, col, color);
            return true;
        }

        // Comprueba si hay mismo color en vertical
        if (hasVerticalOpponent && i !== row && rows[i][col].color === color) {
            paintTiles(row, col, color);
            return true;
        }
    }

    return false;
}

function paintTiles(row, col, color) {
    const opponentColor = color === "black" ? "white" : "black";
    const columns = rows.map(r => r[col]);


    const endRight = rows[row].findIndex((tile, index) => index > col && tile.color === color);
    const endLeft = rows[row].findIndex((tile, index) => index < col && tile.color === color);
    const endUp = columns.findIndex((tile, index) => index > row && tile.color === color);
    const endDown = columns.findIndex((tile, index) => index < row && tile.color === color);

    console.log(endRight);
    console.log(endLeft);
    console.log(endUp);
    console.log(endDown);

    if (endRight != -1) {
        console.log("Bucle");
        for (let i = col; i <= endRight; i++) {
            if (rows[row][i].color === opponentColor) {
                const currentCell = document.getElementById(`${row}-${i}`);
                console.log("If color");
                currentCell.classList.remove(opponentColor);
                currentCell.classList.add(color);
                currentCell.textContent = color;
                rows[row][i].color = color;
            }
        }
    }
    else if (endLeft != -1) {
        console.log("Bucle");
        for (let i = col; i >= endLeft; i--) {
            if (rows[row][i].color === opponentColor) {
                const currentCell = document.getElementById(`${row}-${i}`);
                console.log("If color");
                currentCell.classList.remove(opponentColor);
                currentCell.classList.add(color);
                currentCell.textContent = color;
                rows[row][i].color = color;
            }
        }
    }
    else if (endUp != -1) {
        console.log("Bucle");
        for (let i = row; i <= endUp; i++) {
            if (rows[i][col].color === opponentColor) {
                const currentCell = document.getElementById(`${i}-${col}`);
                console.log("If color");
                currentCell.classList.remove(opponentColor);
                currentCell.classList.add(color);
                currentCell.textContent = color;
                rows[i][col].color = color;
            }
        }
    }
    else if (endDown != -1) {
        console.log("Bucle");
        for (let i = row; i >= endDown; i--) {
            if (rows[i][col].color === opponentColor) {
                const currentCell = document.getElementById(`${i}-${col}`);
                console.log("If color");
                currentCell.classList.remove(opponentColor);
                currentCell.classList.add(color);
                currentCell.textContent = color;
                rows[i][col].color = color;
            }
        }
    }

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
    } else {
        alert(tileSelected.color);
    }

}



init();
