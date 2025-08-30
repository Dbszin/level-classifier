// Classificador de Nível de Herói
// Desafio: Criar um sistema que classifica heróis baseado em sua experiência (XP)

// Função principal para classificar o nível do herói
function classificarNivelHeroi(nome, xp) {
    let nivel = "";
    
    // Estrutura de decisão para determinar o nível baseado no XP
    if (xp < 1000) {
        nivel = "Ferro";
    } else if (xp >= 1001 && xp <= 2000) {
        nivel = "Bronze";
    } else if (xp >= 2001 && xp <= 5000) {
        nivel = "Prata";
    } else if (xp >= 5001 && xp <= 7000) {
        nivel = "Ouro";
    } else if (xp >= 7001 && xp <= 8000) {
        nivel = "Platina";
    } else if (xp >= 8001 && xp <= 9000) {
        nivel = "Ascendente";
    } else if (xp >= 9001 && xp <= 10000) {
        nivel = "Imortal";
    } else if (xp >= 10001) {
        nivel = "Radiante";
    }
    
    return nivel;
}

// Função para exibir a mensagem formatada
function exibirNivelHeroi(nome, xp) {
    const nivel = classificarNivelHeroi(nome, xp);
    console.log(`O Herói de nome ${nome} está no nível de ${nivel}`);
}

// Função para testar múltiplos heróis usando laços de repetição
function testarMultiplosHerois() {
    const herois = [
        { nome: "Aragorn", xp: 500 },
        { nome: "Gandalf", xp: 1500 },
        { nome: "Legolas", xp: 3000 },
        { nome: "Gimli", xp: 6000 },
        { nome: "Frodo", xp: 7500 },
        { nome: "Sam", xp: 8500 },
        { nome: "Merry", xp: 9500 },
        { nome: "Pippin", xp: 12000 }
    ];
    
    console.log("=== Testando Múltiplos Heróis ===\n");
    
    // Laço de repetição para testar todos os heróis
    for (let i = 0; i < herois.length; i++) {
        const heroi = herois[i];
        exibirNivelHeroi(heroi.nome, heroi.xp);
    }
}

// Função para entrada interativa do usuário
function entradaInterativa() {
    console.log("\n=== Classificador de Nível de Herói ===\n");
    
    // Simulando entrada do usuário (em um ambiente real, seria readline ou prompt)
    const nomeHeroi = "Seu Herói";
    const xpHeroi = 7500;
    
    console.log(`Nome do Herói: ${nomeHeroi}`);
    console.log(`XP do Herói: ${xpHeroi}\n`);
    
    exibirNivelHeroi(nomeHeroi, xpHeroi);
}

// Função para demonstrar operadores
function demonstrarOperadores() {
    console.log("\n=== Demonstração de Operadores ===\n");
    
    let xpBase = 1000;
    let bonus = 500;
    let multiplicador = 2;
    
    console.log(`XP Base: ${xpBase}`);
    console.log(`Bonus: ${bonus}`);
    console.log(`Multiplicador: ${multiplicador}`);
    
    // Operadores aritméticos
    let xpTotal = xpBase + bonus;
    console.log(`XP Total (adição): ${xpTotal}`);
    
    let xpMultiplicado = xpTotal * multiplicador;
    console.log(`XP Multiplicado: ${xpMultiplicado}`);
    
    // Operadores de comparação
    console.log(`XP Total > 2000? ${xpTotal > 2000}`);
    console.log(`XP Total <= 2000? ${xpTotal <= 2000}`);
    
    // Operadores lógicos
    let ehHeroiExperiente = xpTotal > 2000 && xpTotal < 10000;
    console.log(`É herói experiente? ${ehHeroiExperiente}`);
}

// Executando o programa
function main() {
    // Teste básico
    entradaInterativa();
    
    // Teste com múltiplos heróis
    testarMultiplosHerois();
    
    // Demonstração de operadores
    demonstrarOperadores();
    
    console.log("\n=== Programa Finalizado ===");
}

// Executando a função principal
main();
