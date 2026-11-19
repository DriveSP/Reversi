function Tile (position, color, occupied){
    this.position = position;
    this.color = color;
    this.occupied = false
}


/**
 *  Tablero 8x8
 *  
 */
var playerColor = "black";
var CPUColor = "white";
var rows = [];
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

    var tileWhite1 = new Tile([3][3], "white", false);
    var tileWhite2 = new Tile([4][4], "white", false);
    var tileBlack1 = new Tile([3][4], "black", false);
    var tileBlack2 = new Tile([4][3], "black", false);

    rows[3].splice(3, 1, tileWhite1);
    rows[4].splice(4, 1, tileWhite2);
    rows[3].splice(4, 1, tileBlack1);
    rows[4].splice(3, 1, tileBlack2);

    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            const tile = rows[i][j];
            const cell = document.createElement("div");

            cell.id = `${i}-${j}`;
            cell.classList.add(tile.color);
            cell.textContent = tile.color;

            cell.addEventListener("click", set);
            board.appendChild(cell);
        }
    }
}

function set(event){
    var id = event.currentTarget.id.split("-");
    console.log(id);
    if(rows[id[0]][id[1]].color === "black"){
        alert("black");
    }
    else if(rows[id[0]][id[1]].color === "white"){
        alert("white");
    }
    else{
        alert("empty");
    }
    
}

init();
