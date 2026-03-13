calculoVitorias (150, 5) // CHAMANDO UMA FUNÇÃO COM PARAMETROS

// FUNÇÃO PARA CALCULAR NÚMERO DE VITÓRIAS
function calculoVitorias(vitorias, derrotas){
    let result = vitorias - derrotas // CALCULO SALDO DE VITÓRIAS
    validarRanking(result) // CHAMANDO A FUNÇÃO DE VALIDAÇÃO DE RANKING
}

// FUNÇÃO PARA VALIDAR O RANKING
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

    console.log("O herói tem de saldo de ", calcResult, " esta no nível de ", titulo)
}