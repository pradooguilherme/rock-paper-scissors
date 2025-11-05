// Rock, Paper, Scissors Game

// 1 -> Rock
// 2 -> Paper
// 3 -> Scissors

// Função que retorna aleatóriamente pedra, papel ou tesoura.
function getComputerChoice(){
    return Math.floor(Math.random() * 3);
}
// Função para receber a jogada do player
function getPlayerChoice(){
    
}

numb = getComputerChoice()

if(numb == 0) {
    console.log("Computador escolhe pedra!")
} else if (numb == 1) {
    console.log("Computador escolhe papel!")
} else if (numb == 2) {
    console.log("Computador escolhe tesoura")
}

// Função para identificar quem ganhou.