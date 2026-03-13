let jogadores = [
    {nomeJogador: "NekoAranha", vitorias: 50, derrotas: 10, titulo:""},
    {nomeJogador: "Yorifox", vitorias: 70, derrotas: 0, titulo:""},
    {nomeJogador: "Sync", vitorias: 50, derrotas: 20, titulo:""},
    {nomeJogador: "Azrael", vitorias: 45, derrotas: 13, titulo:""}
]

calculoVitorias (jogadores) // CHAMANDO UMA FUNÇÃO COM PARAMETROS

// FUNÇÃO PARA CALCULAR NÚMERO DE VITÓRIAS
function calculoVitorias(jogadores){
    for (let i = 0; i < jogadores.length; i++){
        let result = jogadores[i].vitorias - jogadores[i].derrotas // CALCULO SALDO DE VITÓRIAS
        jogadores[i].titulo = validarRanking(result) // CHAMANDO A FUNÇÃO DE VALIDAÇÃO DE RANKING E ATRIBUINDO O RETORNO DA FUNÇÃO DE VALIDAÇÃO NO TÍTULO DE CADA UM DOS JOGADORES
        console.log("O herói ", jogadores[i].nomeJogador, " tem de saldo de ", result, " e está no nível de ", jogadores[i].titulo)
    }
}
// FUNÇÃO DE RETORNO PARA VALIDAR O RANKING
function validarRanking(calcResult){
    let titulo = "";
    switch (true) {
        case calcResult < 10:
            titulo = "Ferro"
            break;
        case calcResult >= 11 && calcResult <= 20:
            titulo = "Bronze"
            break;
        case calcResult >= 21 && calcResult <= 50:
            titulo = "Prata"
            break;
        case calcResult >= 51 && calcResult <= 80:
            titulo = "Ouro"
            break;
        case calcResult >= 81 && calcResult <= 90:
            titulo = "Diamante"
            break;
        case calcResult >= 91 && calcResult <= 100:
            titulo = "Lendário"
            break;
        case calcResult >= 101:
            titulo = "Imortal"
            break;
    }
    
    return titulo
}