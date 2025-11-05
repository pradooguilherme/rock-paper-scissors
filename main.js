// Rock, Paper, Scissors Game

// 1 -> Rock
// 2 -> Paper
// 3 -> Scissors

let HumanScore = 0
let computerScore = 0

// Função que retorna aleatóriamente pedra, papel ou tesoura.
function getComputerChoice() {
    let numb = Math.floor(Math.random() * 3);

    if (numb == 0) {
        return "pedra"
    }

    else if (numb == 1) {
        return "papel"
    }

    else {
        return "tesoura"
    }
}
// Função para receber a jogada do player
function getPlayerChoice() {
    return window.prompt("Qual a sua jogada?");
}

// Função para jogar uma rodada
function playARound(computerChoice, playerChoice) {

    if (computerChoice == playerChoice) {
        console.log("Houve um empate!")
    }

    else if (computerChoice == "pedra" && playerChoice == "papel") {
        console.log("O jogador venceu a rodada!")
        HumanScore = HumanScore + 1
    }

    else if (computerChoice == "papel" && playerChoice == "pedra") {
        console.log("O computador venceu a rodada!")
        computerScore = computerScore + 1
    }

    else if (computerChoice == "pedra" && playerChoice == "tesoura") {
        console.log("O computador venceu a rodada!")
        computerScore = computerScore + 1
    }

    else if (computerChoice == "tesoura" && playerChoice == "pedra") {
        console.log("O jogador venceu a rodada!")
        HumanScore = HumanScore + 1
    }

    else if (computerChoice == "papel" && playerChoice == "tesoura") {
        console.log("O jogador venceu a rodada!")
        HumanScore = HumanScore + 1
    }

    else if (computerChoice == "tesoura" && playerChoice == "papel") {
        console.log("O computador venceu a rodada!")
        computerScore = computerScore + 1
    }

    console.log(`Pontuação final: Jogador - ${HumanScore} Máquina - ${computerScore}`)
}

// Função para jogar uma partida de cinco rodadas
function playGame() {

    for (let i = 0; i < 5; i++) {
        let computerChoice = getComputerChoice()
        let playerChoice = getPlayerChoice()
        playARound(computerChoice, playerChoice)
    }
}

playGame()
