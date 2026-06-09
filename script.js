// Variaveis Globais
let sustainabilityScore = 0;
let quizScore = 0;
let currentQuizQuestion = 0;
let inventory = [];
let memoryCards = [];
let memoryScore = 0;
let flippedCards = [];
let lockBoard = false;

// Dados do Quiz
const quizQuestions = [
    {
        question: "O que e agricultura sustentavel?",
        options: [
            "Usar muitos agrotóxicos",
            "Produzir alimentos preservando o meio ambiente",
            "Desmatar florestas para plantar",
            "Usar apenas maquinas"
        ],
        correct: 1
    },
    {
        question: "Qual destes e um exemplo de energia renovavel na fazenda?",
        options: [
            "Carvão mineral",
            "Energia solar",
            "Petroleo",
            "Gas natural"
        ],
        correct: 1
    },
    {
        question: "O que e compostagem?",
        options: [
            "Queimar lixo",
            "Reciclar restos organicos para adubo",
            "Jogar lixo no rio",
            "Usar produtos quimicos"
        ],
        correct: 1
    },
    {
        question: "Por que as arvores sao importantes na fazenda?",
        options: [
            "Apenas para enfeitar",
            "Protegem o solo e abrigam animais",
            "Atrapalham o plantio",
            "Consomem muita agua"
        ],
        correct: 1
    },
    {
        question: "O que e rotacao de culturas?",
        options: [
            "Plantar sempre a mesma coisa",
            "Alternar plantas no mesmo solo",
            "Queimar a plantacao",
            "Usar apenas adubo quimico"
        ],
        correct: 1
    }
];

// Dados do Jogo da Memoria (com emojis mantidos)
const memoryItems = [
    '🌱', '🌳', '🐔', '🐮', '🌽', '🍅',
    '🌱', '🌳', '🐔', '🐮', '🌽', '🍅'
];

// Dicas Sustentaveis (sem emojis)
const tips = [
    "Plante arvores nativas para proteger o solo e atrair animais.",
    "Reutilize agua da chuva para irrigacao e economize ate 70 porcento.",
    "Faça compostagem com restos de comida e folhas secas.",
    "Crie um jardim com flores para atrair polinizadores.",
    "Use rotacao de culturas para manter o solo saudavel.",
    "Invista em energia solar para reduzir custos.",
    "Evite agrotóxicos, use controle biologico de pragas.",
    "Faça plantio direto para preservar a estrutura do solo.",
    "Crie um sistema agroflorestal integrando arvores e cultivos.",
    "Compartilhe conhecimento sustentavel com outros agricultores."
];

// ==================== CONTROLE DE PAGINAS ====================
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageName).classList.add('active');
    
    if(pageName === 'quiz') loadQuiz();
    if(pageName === 'memoria') initMemoryGame();
    if(pageName === 'dicas') updateDicasPage();
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if(event && event.target) {
        event.target.classList.add('active');
    }
}

// ==================== AVENTURA INTERATIVA ====================
function updateScore() {
    document.getElementById('sustainabilityScore').textContent = sustainabilityScore;
    updateInventory();
}

function updateInventory() {
    const inventoryDiv = document.getElementById('inventoryList');
    if(inventory.length === 0) {
        inventoryDiv.innerHTML = '<div class="item">Aguardando acoes...</div>';
    } else {
        inventoryDiv.innerHTML = inventory.map(item => 
            `<div class="item">${item}</div>`
        ).join('');
    }
}

function makeChoice(choice) {
    const messageBox = document.getElementById('storyMessage');
    
    switch(choice) {
        case 'compostagem':
            messageBox.innerHTML = "Excelente! Voce aprendeu que compostagem transforma restos organicos em adubo natural! +10 pontos de sustentabilidade!";
            sustainabilityScore += 10;
            if(!inventory.includes("Adubo Organico")) {
                inventory.push("Adubo Organico");
            }
            break;
        case 'agua':
            messageBox.innerHTML = "Otimo! Instalamos um sistema de captacao de agua da chuva. Economia de 60 porcento de agua! +15 pontos!";
            sustainabilityScore += 15;
            if(!inventory.includes("Sistema de Reuso")) {
                inventory.push("Sistema de Reuso");
            }
            break;
        case 'arvores':
            messageBox.innerHTML = "Maravilha! Plantamos 50 mudas de arvores nativas. O solo esta mais protegido! +20 pontos!";
            sustainabilityScore += 20;
            if(!inventory.includes("Mudas Plantadas")) {
                inventory.push("Mudas Plantadas");
            }
            break;
        default:
            messageBox.innerHTML = "Continue explorando as opcoes sustentaveis!";
    }
    
    updateScore();
    
    if(sustainabilityScore >= 45 && sustainabilityScore < 60) {
        messageBox.innerHTML += "<br><br>Voce esta no caminho certo! Continue assim!";
    } else if(sustainabilityScore >= 60) {
        messageBox.innerHTML += "<br><br>PARABENS! Voce transformou a fazenda em um exemplo de sustentabilidade!";
    }
}

// ==================== QUIZ INTERATIVO ====================
function loadQuiz() {
    if(currentQuizQuestion >= quizQuestions.length) {
        const finalMessage = quizScore === quizQuestions.length ? 
            "PERFEITO! Voce e um especialista em sustentabilidade!" :
            "Voce acertou " + quizScore + " de " + quizQuestions.length + " questoes. Continue aprendendo!";
        
        document.getElementById('quizContainer').innerHTML = `
            <div class="game-area">
                <h3>Quiz Concluido!</h3>
                <p>${finalMessage}</p>
                <button class="btn" onclick="resetQuiz()">Reiniciar Quiz</button>
            </div>
        `;
        return;
    }
    
    const q = quizQuestions[currentQuizQuestion];
    let html = `
        <div class="quiz-question">
            <h3>Questao ${currentQuizQuestion + 1} de ${quizQuestions.length}</h3>
            <p style="font-size: 1.2em; margin: 20px 0;">${q.question}</p>
    `;
    
    q.options.forEach((opt, idx) => {
        html += `
            <div class="option" onclick="answerQuiz(${idx})">
                ${String.fromCharCode(65+idx)}. ${opt}
            </div>
        `;
    });
    
    html += `</div>`;
    document.getElementById('quizContainer').innerHTML = html;
}

function answerQuiz(selected) {
    const q = quizQuestions[currentQuizQuestion];
    
    if(selected === q.correct) {
        quizScore++;
        document.getElementById('quizScore').textContent = quizScore;
        showMessage("Correto! +1 ponto para o quiz e +5 pontos de sustentabilidade!", "success");
        sustainabilityScore += 5;
        updateScore();
    } else {
        showMessage("Que pena! A resposta correta e: " + q.options[q.correct], "error");
    }
    
    currentQuizQuestion++;
    loadQuiz();
}

function resetQuiz() {
    quizScore = 0;
    currentQuizQuestion = 0;
    document.getElementById('quizScore').textContent = quizScore;
    loadQuiz();
    showMessage("Quiz reiniciado! Vamos tentar novamente?", "info");
}

// ==================== JOGO DA MEMORIA ====================
function initMemoryGame() {
    memoryScore = 0;
    flippedCards = [];
    lockBoard = false;
    document.getElementById('memoryScore').textContent = memoryScore;
    
    memoryCards = [...memoryItems];
    for(let i = memoryCards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [memoryCards[i], memoryCards[j]] = [memoryCards[j], memoryCards[i]];
    }
    
    renderMemoryGame();
}

function renderMemoryGame() {
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    
    memoryCards.forEach((card, index) => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'memory-card';
        cardDiv.textContent = '?';
        cardDiv.dataset.index = index;
        cardDiv.dataset.value = card;
        cardDiv.onclick = () => flipCard(index);
        grid.appendChild(cardDiv);
    });
}

function flipCard(index) {
    if(lockBoard) return;
    if(flippedCards.includes(index)) return;
    
    const cards = document.querySelectorAll('.memory-card');
    cards[index].textContent = memoryCards[index];
    cards[index].classList.add('flipped');
    flippedCards.push(index);
    
    if(flippedCards.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    lockBoard = true;
    const [idx1, idx2] = flippedCards;
    
    if(memoryCards[idx1] === memoryCards[idx2]) {
        memoryScore++;
        document.getElementById('memoryScore').textContent = memoryScore;
        sustainabilityScore += 5;
        updateScore();
        resetFlipped();
        
        if(memoryScore === 6) {
            setTimeout(() => {
                showMessage("Parabens! Voce completou o jogo da memoria! +30 pontos extras!", "success");
                sustainabilityScore += 30;
                updateScore();
            }, 100);
        }
    } else {
        setTimeout(() => {
            const cards = document.querySelectorAll('.memory-card');
            cards[idx1].textContent = '?';
            cards[idx2].textContent = '?';
            cards[idx1].classList.remove('flipped');
            cards[idx2].classList.remove('flipped');
            resetFlipped();
        }, 1000);
    }
}

function resetFlipped() {
    flippedCards = [];
    lockBoard = false;
}

// ==================== DICAS SUSTENTAVEIS (SEM COMPARTILHAR) ====================
function showRandomTip() {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    document.getElementById('tipContent').innerHTML = `
        <div class="message-box" style="animation: fadeIn 0.5s;">
            ${randomTip}
        </div>
        <button class="btn" onclick="showRandomTip()" style="margin-top: 20px;">
            Proxima Dica
        </button>
    `;
}

function updateDicasPage() {
    document.getElementById('tipContent').innerHTML = `
        <p>Clique no botao para receber dicas especiais sobre sustentabilidade no campo!</p>
        <button class="btn" onclick="showRandomTip()">Mostrar Dica</button>
    `;
}

// ==================== FUNCOES AUXILIARES ====================
function showMessage(message, type) {
    const notification = document.createElement('div');
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3';
    notification.style.color = 'white';
    notification.style.padding = '15px';
    notification.style.borderRadius = '8px';
    notification.style.zIndex = '9999';
    notification.style.animation = 'fadeIn 0.5s';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// ==================== INICIALIZACAO ====================
document.addEventListener('DOMContentLoaded', function() {
    updateScore();
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            document.querySelectorAll('.nav-btn').forEach(b => {
                b.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    showPage('aventura');
});