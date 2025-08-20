const Gameboard = (() => {
	let board = ["","","","","","","","","",""];

	const getBoard = () => board;

	const updateCell = (index, value) => {
		if (board[index] === "") {
			board[index] = value;
		}
	};

	const resetBoard = () => {
		board = ["","","","","","","","","",""];
	};

	return {
		getBoard,
		updateCell,
		resetBoard
	};
})();

function createPlayer(name, marker) {
	return {
		name,
		marker,
		sayHi() {
			console.log(`my name is ${name}, my marker is ${marker}`);
		}
	};
}

const GameConrtroller = (() => {
	const player1 = createPlayer("Play1", "X");
	const player2 = createPlayer("Play2", "O");
	let currentPlayer = player1;

	const swithPlayer = () => {
		currentPlayer = currentPlayer === player1 ? player2 : player1;
	}

	const playRound = (index) => {
		Gameboard.updateCell(index, currentPlayer.marker);
		swithPlayer();
	};

	const getCurrentPlayer = () => currentPlayer;

	return {
		playRound,
		getCurrentPlayer
	}
})();

const DisplayController = (() => {
	const cells = document.querySelectorAll(".cell");

	const renderBoard = () => {
		const board = Gameboard.getBoard();
		cells.forEach((cell, index) => {
			cell.textContent = board[index];
		});
	};

	const addCelllisteers = () => {
		cells.forEach((cell, index) => {
			cell.addEventListener("click", () => {
				GameConrtroller.playRound(index);
				renderBoard();
			});
		});
	}

	addCelllisteers();

	return { renderBoard };
})();

DisplayController.renderBoard();
