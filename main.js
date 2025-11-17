// Rock, Paper, Scissors Game

// 1 -> Rock
// 2 -> Paper
// 3 -> Scissors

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

// Função para jogar uma rodada
function playRound(computerChoice, playerChoice) {

    if (computerChoice == playerChoice) {
        return 'empate'
    }

    else if (computerChoice == "pedra" && playerChoice == "papel") {
        return 'player'
    }

    else if (computerChoice == "papel" && playerChoice == "pedra") {
        return 'computador'
    }

    else if (computerChoice == "pedra" && playerChoice == "tesoura") {
        return 'computador'
    }

    else if (computerChoice == "tesoura" && playerChoice == "pedra") {
        return 'player'
    }

    else if (computerChoice == "papel" && playerChoice == "tesoura") {
        return 'player'
    }

    else if (computerChoice == "tesoura" && playerChoice == "papel") {
        return 'computador'
    }
}

function updateScore(winner, HumanScore, computerScore) {

    if (winner === 'player') {

        HumanScore.textContent = String(Number(HumanScore.textContent) + 1)

        if (HumanScore.textContent === '5') {

            let p = document.createElement('p')
            p.textContent = 'O jogador venceu o jogo'
            document.body.appendChild(p)
            HumanScore.textContent = '0'
            computerScore.textContent = '0'

        }
    }
    else if (winner === 'computador') {
        
        computerScore.textContent = String(Number(computerScore.textContent) + 1)

        if (computerScore.textContent === '5') {

            let p = document.createElement('p')
            p.textContent = 'A máquina venceu o jogo'
            document.body.appendChild(p)
            HumanScore.textContent = '0'
            computerScore.textContent = '0'
        }

    }
}

let btn = document.querySelectorAll('button')
let results = document.querySelector('div')
let computerScore = document.querySelector('#maquina')
let HumanScore = document.querySelector('#jogador')

btn.forEach((btn) => {

    btn.addEventListener('click', (e) => {
        const computerChoice = getComputerChoice()
        const humanChoice = e.target.id
        const winner = playRound(computerChoice, humanChoice)

        if (winner !== 'empate') {
            updateScore(winner, HumanScore, computerScore)
        } else {
            
            let p = document.createElement('p')
            p.textContent = 'Empate!'
            document.body.appendChild(p)
        }
    })
})


