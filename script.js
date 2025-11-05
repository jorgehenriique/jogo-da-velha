var jogador ="X"

function jogar(quadrado){
    if(quadrado.innerHTML == "") {
        quadrado.innerHTML = jogador;
            if (jogador == "X"){
                jogador = "O"
            } else {
                jogador = "X"
            }
    }
}