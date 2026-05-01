let currentState = {
    question: '',
    category: '',
    spreadType: '',
    selectedCards: [],
    deck: [],
    meditationTimer: null,
    meditationCountdown: 10
};

const SPREADS = {
    one: {
        name: '单张牌阵',
        cardsNeeded: 1,
        positions: [
            { name: '答案', description: '问题的答案或指引' }
        ]
    },
    time: {
        name: '时间流牌阵',
        cardsNeeded: 3,
        positions: [
            { name: '过去', description: '影响当前情况的过去因素' },
            { name: '现在', description: '当前的状况和能量' },
            { name: '未来', description: '可能的发展趋势' }
        ]
    },
    mind: {
        name: '身心灵牌阵',
        cardsNeeded: 3,
        positions: [
            { name: '意识层', description: '已知的问题和想法' },
            { name: '潜意识', description: '隐藏的动机和深层感受' },
            { name: '灵性指引', description: '来自内在的建议和指引' }
        ]
    },
    celtic: {
        name: '凯尔特十字',
        cardsNeeded: 10,
        positions: [
            { name: '现状', description: '当前的状况和问题核心' },
            { name: '挑战', description: '面临的挑战和障碍' },
            { name: '潜意识', description: '深层的动机和感受' },
            { name: '过去', description: '影响现状的过去因素' },
            { name: '可能性', description: '潜在的发展可能性' },
            { name: '近期未来', description: '即将发生的事情' },
            { name: '自我', description: '你对问题的态度' },
            { name: '环境', description: '周围环境和他人影响' },
            { name: '希望与恐惧', description: '你的期望和担忧' },
            { name: '结果', description: '最终的可能结果' }
        ]
    }
};

function getElementSymbol(element) {
    const symbols = {
        '火': '🔥',
        '水': '💧',
        '风': '🌬️',
        '土': '🌍'
    };
    return symbols[element] || '✨';
}

function getSuitSymbol(suit) {
    const symbols = {
        'wands': '🔥',
        'cups': '💧',
        'swords': '⚔️',
        'pentacles': '💰'
    };
    return symbols[suit] || '✨';
}

function getSuitName(suit) {
    const names = {
        'wands': '权杖',
        'cups': '圣杯',
        'swords': '宝剑',
        'pentacles': '星币'
    };
    return names[suit] || '';
}

function createCardSVG(card) {
    if (!card) {
        return '';
    }
    
    const name = card.name || '未知';
    const nameEn = card.nameEn || '';
    const element = card.element || '';
    const elementSymbol = getElementSymbol(element);
    const suit = card.suit || '';
    const suitSymbol = getSuitSymbol(suit);
    const keywords = card.keywords ? card.keywords.join('、') : '';
    const type = card.type || '';
    const typeName = type === 'major' ? '大阿卡那' : (getSuitName(suit) || '小阿卡那');
    
    let bgColors;
    let accentColor;
    
    if (type === 'major') {
        bgColors = ['#1a0a2e', '#2d1b4e', '#1a0a2e'];
        accentColor = '#fbbf24';
    } else if (suit === 'wands') {
        bgColors = ['#2a0a0a', '#4a1a1a', '#2a0a0a'];
        accentColor = '#f97316';
    } else if (suit === 'cups') {
        bgColors = ['#0a1a2a', '#1a3a5a', '#0a1a2a'];
        accentColor = '#3b82f6';
    } else if (suit === 'swords') {
        bgColors = ['#0a0a1a', '#2a2a3a', '#0a0a1a'];
        accentColor = '#94a3b8';
    } else {
        bgColors = ['#1a150a', '#3a2a1a', '#1a150a'];
        accentColor = '#eab308';
    }

    const svg = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 440">
    <defs>
        <linearGradient id="cardBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${bgColors[0]};stop-opacity:1" />
            <stop offset="50%" style="stop-color:${bgColors[1]};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${bgColors[2]};stop-opacity:1" />
        </linearGradient>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#fbbf24;stop-opacity:1" />
            <stop offset="50%" style="stop-color:#f59e0b;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#fbbf24;stop-opacity:1" />
        </linearGradient>
        <linearGradient id="accentGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${accentColor};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${accentColor};stop-opacity:0.8" />
        </linearGradient>
        <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
        </filter>
        <pattern id="starPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1" fill="rgba(251,191,36,0.3)"/>
        </pattern>
    </defs>
    
    <rect x="5" y="5" width="270" height="430" rx="15" fill="url(#cardBg)" stroke="${accentColor}" stroke-width="2"/>
    
    <rect x="12" y="12" width="256" height="416" rx="12" fill="none" stroke="rgba(251,191,36,0.3)" stroke-width="1"/>
    <rect x="20" y="20" width="240" height="400" rx="8" fill="url(#starPattern)" fill-opacity="0.3"/>
    
    <rect x="20" y="20" width="240" height="80" rx="8" fill="rgba(0,0,0,0.4)" stroke="${accentColor}" stroke-width="1"/>
    
    <text x="140" y="55" text-anchor="middle" fill="${accentColor}" font-family="serif" font-size="22" font-weight="bold" filter="url(#glow)">${name}</text>
    <text x="140" y="80" text-anchor="middle" fill="rgba(196,181,253,0.9)" font-family="serif" font-size="12" font-style="italic">${nameEn}</text>
    
    <rect x="30" y="110" width="220" height="180" rx="10" fill="rgba(0,0,0,0.5)" stroke="${accentColor}" stroke-width="1.5"/>
    
    <circle cx="140" cy="200" r="50" fill="none" stroke="${accentColor}" stroke-width="2" opacity="0.5"/>
    <circle cx="140" cy="200" r="35" fill="none" stroke="${accentColor}" stroke-width="1" opacity="0.3"/>
    
    <text x="140" y="195" text-anchor="middle" fill="${accentColor}" font-family="serif" font-size="48" filter="url(#glow)">${elementSymbol}</text>
    <text x="140" y="225" text-anchor="middle" fill="rgba(251,191,36,0.8)" font-family="serif" font-size="12">${typeName}</text>
    ${element ? `<text x="140" y="260" text-anchor="middle" fill="#c4b5fd" font-family="serif" font-size="11">元素：${element}</text>` : ''}
    ${suit ? `<text x="140" y="280" text-anchor="middle" fill="#c4b5fd" font-family="serif" font-size="11">${getSuitName(suit)} ${suitSymbol}</text>` : ''}
    
    <rect x="30" y="300" width="220" height="70" rx="8" fill="rgba(0,0,0,0.4)" stroke="${accentColor}" stroke-width="1"/>
    
    <text x="140" y="325" text-anchor="middle" fill="${accentColor}" font-family="serif" font-size="12" font-weight="bold">【关键词】</text>
    <text x="140" y="348" text-anchor="middle" fill="#c4b5fd" font-family="serif" font-size="10">${keywords}</text>
    
    <rect x="20" y="380" width="240" height="40" rx="6" fill="rgba(251,191,36,0.1)" stroke="rgba(251,191,36,0.4)" stroke-width="1"/>
    
    <text x="140" y="405" text-anchor="middle" fill="#a78bfa" font-family="serif" font-size="10">韦特塔罗 · Rider Waite Tarot</text>
    
    <polygon points="140,20 150,35 130,35" fill="url(#goldGradient)" filter="url(#glow)"/>
    <polygon points="140,420 150,405 130,405" fill="url(#goldGradient)" filter="url(#glow)"/>
    <polygon points="20,220 35,210 35,230" fill="url(#goldGradient)" filter="url(#glow)"/>
    <polygon points="260,220 245,210 245,230" fill="url(#goldGradient)" filter="url(#glow)"/>
</svg>
`)}`;
    
    return svg;
}

function getCardImage(cardName, card) {
    if (card) {
        return createCardSVG(card);
    }
    
    return `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 440">
    <rect x="5" y="5" width="270" height="430" rx="15" fill="#4c1d95" stroke="#fbbf24" stroke-width="3"/>
    <text x="140" y="220" text-anchor="middle" fill="#fbbf24" font-family="serif" font-size="28">${cardName || '塔罗牌'}</text>
</svg>
`)}`;
}

document.addEventListener('DOMContentLoaded', function() {
    createStars();
    initDeck();
});

function createStars() {
    const starsContainer = document.getElementById('stars');
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 2 + 's';
        starsContainer.appendChild(star);
    }
}

function initDeck() {
    const cards = getAllCards();
    currentState.deck = [...cards];
}

function startReading() {
    showSection('question-section');
}

function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function goBack(sectionId) {
    showSection(sectionId);
}

function selectCategory(btn) {
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    currentState.category = btn.dataset.category;
}

function goToSpread() {
    const questionInput = document.getElementById('question-input');
    currentState.question = questionInput.value.trim();
    
    if (!currentState.question) {
        alert('请输入你想要询问的问题');
        return;
    }
    
    showSection('spread-section');
}

function selectSpread(spreadType) {
    currentState.spreadType = spreadType;
    
    const spreadCards = document.querySelectorAll('.spread-card');
    spreadCards.forEach(card => card.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    
    setTimeout(() => {
        showSection('shuffle-section');
        startMeditation();
    }, 500);
}

function startMeditation() {
    currentState.meditationCountdown = 10;
    const timerText = document.getElementById('timer-text');
    const timerProgress = document.getElementById('timer-progress');
    const shuffleBtn = document.getElementById('shuffle-btn');
    const timerCircle = document.getElementById('timer-circle');
    
    timerText.textContent = currentState.meditationCountdown;
    shuffleBtn.style.display = 'none';
    timerCircle.style.display = 'block';
    
    updateStep(1);
    
    const circumference = 283;
    timerProgress.style.strokeDashoffset = 0;
    
    if (currentState.meditationTimer) {
        clearInterval(currentState.meditationTimer);
    }
    
    currentState.meditationTimer = setInterval(() => {
        currentState.meditationCountdown--;
        timerText.textContent = currentState.meditationCountdown;
        
        const progress = (10 - currentState.meditationCountdown) / 10;
        timerProgress.style.strokeDashoffset = circumference * (1 - progress);
        
        if (currentState.meditationCountdown <= 0) {
            clearInterval(currentState.meditationTimer);
            timerCircle.style.display = 'none';
            shuffleBtn.style.display = 'inline-block';
            document.getElementById('meditation-hint').textContent = '冥想完成，准备好开始洗牌了吗？';
        }
    }, 1000);
}

function updateStep(stepNumber) {
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        if (index + 1 <= stepNumber) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

function startShuffle() {
    updateStep(2);
    const deck = document.getElementById('deck');
    deck.classList.add('shuffling');
    
    shuffleDeck();
    
    setTimeout(() => {
        deck.classList.remove('shuffling');
        document.getElementById('shuffle-nav').style.display = 'flex';
        document.getElementById('shuffle-btn').style.display = 'none';
        document.getElementById('meditation-hint').textContent = '洗牌完成，准备抽牌！';
    }, 1000);
}

function shuffleDeck() {
    const deck = currentState.deck;
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
}

function goToDraw() {
    updateStep(3);
    showSection('draw-section');
    initDrawSection();
}

function initDrawSection() {
    const spread = SPREADS[currentState.spreadType];
    document.getElementById('cards-needed').textContent = spread.cardsNeeded;
    currentState.selectedCards = [];
    updateCardCount();
    renderSelectedCards();
    
    const drawNav = document.getElementById('draw-nav');
    drawNav.style.display = 'none';
}

function drawCard() {
    const spread = SPREADS[currentState.spreadType];
    
    if (currentState.selectedCards.length >= spread.cardsNeeded) {
        return;
    }
    
    if (currentState.deck.length === 0) {
        alert('牌已抽完！');
        return;
    }
    
    const randomIndex = Math.floor(Math.random() * currentState.deck.length);
    const card = currentState.deck.splice(randomIndex, 1)[0];
    const isReversed = Math.random() > 0.5;
    
    currentState.selectedCards.push({
        card: card,
        reversed: isReversed,
        position: SPREADS[currentState.spreadType].positions[currentState.selectedCards.length]
    });
    
    updateCardCount();
    renderSelectedCards();
    
    if (currentState.selectedCards.length >= spread.cardsNeeded) {
        const drawNav = document.getElementById('draw-nav');
        drawNav.style.display = 'flex';
    }
}

function updateCardCount() {
    const countEl = document.getElementById('card-count');
    countEl.textContent = `${currentState.deck.length} 张`;
}

function renderSelectedCards() {
    const container = document.getElementById('selected-cards');
    container.innerHTML = '';
    
    const spread = SPREADS[currentState.spreadType];
    
    for (let i = 0; i < spread.cardsNeeded; i++) {
        if (currentState.selectedCards[i]) {
            const selectedCard = currentState.selectedCards[i];
            const cardEl = document.createElement('div');
            cardEl.className = `selected-card ${selectedCard.reversed ? 'reversed' : ''}`;
            cardEl.onclick = () => flipCard(i);
            
            cardEl.innerHTML = `
                <div class="selected-card-inner">
                    <div class="selected-card-back">
                        <div class="card-back" style="width: 100%; height: 100%;"></div>
                    </div>
                    <div class="selected-card-front">
                        <img src="${getCardImage(selectedCard.card.name, selectedCard.card)}" alt="${selectedCard.card.name}">
                        ${selectedCard.reversed ? '<div class="card-reversed-badge">逆位</div>' : ''}
                    </div>
                </div>
                <div class="card-position-label">${selectedCard.position.name}</div>
            `;
            
            container.appendChild(cardEl);
        } else {
            const placeholderEl = document.createElement('div');
            placeholderEl.className = 'placeholder-card';
            placeholderEl.innerHTML = `
                <div class="placeholder-icon">?</div>
                <div class="placeholder-text">${spread.positions[i].name}</div>
            `;
            container.appendChild(placeholderEl);
        }
    }
}

function flipCard(index) {
    const cards = document.querySelectorAll('.selected-card');
    if (cards[index]) {
        cards[index].classList.toggle('flipped');
    }
}

function goToReading() {
    showSection('reading-section');
    renderReading();
}

function renderReading() {
    document.getElementById('user-question').textContent = currentState.question;
    
    renderSpreadDisplay();
    renderCardInterpretations();
    renderComprehensiveInterpretation();
    
    const aiBtn = document.getElementById('ai-btn');
    const aiSection = document.getElementById('ai-interpretation');
    
    if (typeof getAIInterpretation === 'function') {
        aiBtn.style.display = 'inline-block';
        aiSection.style.display = 'block';
    }
}

function renderSpreadDisplay() {
    const container = document.getElementById('spread-display');
    container.innerHTML = '';
    
    currentState.selectedCards.forEach((selectedCard, index) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'result-card';
        cardEl.onclick = () => openCardModal(selectedCard);
        
        const imageClass = selectedCard.reversed ? 'result-card-image reversed' : 'result-card-image';
        
        cardEl.innerHTML = `
            <div class="${imageClass}">
                <img src="${getCardImage(selectedCard.card.name, selectedCard.card)}" alt="${selectedCard.card.name}">
            </div>
            <div class="result-card-name">${selectedCard.card.name}</div>
            <div class="result-card-position">${selectedCard.position.name}</div>
            <div class="result-card-status">${selectedCard.reversed ? '逆位' : '正位'}</div>
        `;
        
        container.appendChild(cardEl);
    });
}

function renderCardInterpretations() {
    const container = document.getElementById('card-interpretations');
    container.innerHTML = '';
    
    currentState.selectedCards.forEach((selectedCard, index) => {
        const card = selectedCard.card;
        const meaning = selectedCard.reversed ? card.reversed : card.upright;
        const status = selectedCard.reversed ? '逆位' : '正位';
        const statusClass = selectedCard.reversed ? 'reversed' : 'upright';
        
        const interpretationEl = document.createElement('div');
        interpretationEl.className = 'single-card-interpretation';
        
        let contextMeaning = '';
        if (currentState.category === '爱情') {
            contextMeaning = meaning.love;
        } else if (currentState.category === '事业') {
            contextMeaning = meaning.career;
        } else if (currentState.category === '财运') {
            contextMeaning = meaning.finance;
        } else {
            contextMeaning = meaning.meaning;
        }
        
        interpretationEl.innerHTML = `
            <h4>
                ${selectedCard.position.name} - ${card.name}
                <span class="card-status-badge ${statusClass}">${status}</span>
            </h4>
            <div class="card-keywords">
                <strong>关键词：</strong>${card.keywords.join('、')}
            </div>
            <div class="card-description">
                <p><strong>基本含义：</strong>${meaning.meaning}</p>
                ${contextMeaning !== meaning.meaning ? `<p><strong>${currentState.category || '综合'}解读：</strong>${contextMeaning}</p>` : ''}
                <p><strong>牌面象征：</strong>${meaning.description}</p>
            </div>
        `;
        
        container.appendChild(interpretationEl);
    });
}

function renderComprehensiveInterpretation() {
    const container = document.getElementById('interpretation-content');
    
    const interpretation = generateComprehensiveInterpretation();
    container.innerHTML = interpretation;
}

function generateComprehensiveInterpretation() {
    const spread = SPREADS[currentState.spreadType];
    let html = '';
    
    html += `<p><strong>牌阵：</strong>${spread.name}</p>`;
    html += `<p><strong>问题类型：</strong>${currentState.category || '综合'}</p>`;
    html += `<p><strong>你的问题：</strong>${currentState.question}</p>`;
    html += '<br>';
    
    const uprightCount = currentState.selectedCards.filter(c => !c.reversed).length;
    const reversedCount = currentState.selectedCards.length - uprightCount;
    
    html += `<p><strong>正逆位分析：</strong>本次抽取 ${currentState.selectedCards.length} 张牌，其中正位 ${uprightCount} 张，逆位 ${reversedCount} 张。</p>`;
    
    if (reversedCount > uprightCount) {
        html += '<p>逆位牌较多，可能暗示你目前面临一些挑战或需要反思的地方。不要害怕，逆位牌往往提示我们需要换个角度看问题。</p>';
    } else if (uprightCount > reversedCount) {
        html += '<p>正位牌较多，整体能量积极向上，事情的发展趋势较为有利。保持积极的心态，顺势而为。</p>';
    } else {
        html += '<p>正逆位牌数量相当，暗示这是一个需要平衡的局面。注意调和各方因素，寻找平衡点。</p>';
    }
    html += '<br>';
    
    html += '<p><strong>牌阵位置解读：</strong></p>';
    currentState.selectedCards.forEach((selectedCard, index) => {
        const card = selectedCard.card;
        const meaning = selectedCard.reversed ? card.reversed : card.upright;
        const status = selectedCard.reversed ? '逆位' : '正位';
        
        html += `<p><em>${selectedCard.position.name}（${selectedCard.position.description}）：</em></p>`;
        html += `<p>&nbsp;&nbsp;&nbsp;&nbsp;抽到「${card.name}」${status}。${meaning.meaning}</p>`;
    });
    html += '<br>';
    
    html += '<p><strong>综合建议：</strong></p>';
    
    const hasPositiveCards = currentState.selectedCards.some(c => 
        !c.reversed && ['太阳', '世界', '命运之轮', '恋人', '皇后', '皇帝', '力量', '星星', '节制'].includes(c.card.name)
    );
    
    const hasChallengingCards = currentState.selectedCards.some(c => 
        c.reversed || ['塔', '恶魔', '死神', '宝剑五', '宝剑七', '宝剑九', '宝剑十', '星币五'].includes(c.card.name)
    );
    
    if (hasPositiveCards && !hasChallengingCards) {
        html += '<p>整体来看，这次占卜的结果较为积极。牌面显示你目前处于或即将进入一个有利的阶段。建议你保持积极的心态，抓住机会，勇敢地追求你的目标。</p>';
    } else if (hasChallengingCards && !hasPositiveCards) {
        html += '<p>牌面显示你目前可能面临一些挑战或困难时期。但请记住，每一张牌都有其正面的启示。逆位牌或看似负面的牌往往提示我们需要反思、调整或放手。建议你保持冷静，接受现状，从中学习并成长。</p>';
    } else {
        html += '<p>这是一个混合能量的牌阵，暗示你目前的情况有积极的一面，也有需要注意的地方。建议你发挥积极因素的力量，同时谨慎处理挑战。保持平衡的心态，灵活应对各种情况。</p>';
    }
    
    html += '<br>';
    html += '<p><em>塔罗占卜仅供参考，请理性对待。命运掌握在你自己手中，你的选择和行动才是最重要的决定因素。</em></p>';
    
    return html;
}

function openCardModal(selectedCard) {
    const modal = document.getElementById('card-modal');
    const modalCard = document.getElementById('modal-card-display');
    
    modalCard.innerHTML = `
        <img src="${getCardImage(selectedCard.card.name, selectedCard.card)}" alt="${selectedCard.card.name}" 
             style="width:100%;transform:${selectedCard.reversed ? 'rotate(180deg)' : 'none'}">
    `;
    
    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('card-modal');
    modal.classList.remove('active');
}

function restartReading() {
    currentState = {
        question: '',
        category: '',
        spreadType: '',
        selectedCards: [],
        deck: [],
        meditationTimer: null,
        meditationCountdown: 10
    };
    
    initDeck();
    
    const questionInput = document.getElementById('question-input');
    questionInput.value = '';
    
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => btn.classList.remove('selected'));
    
    const spreadCards = document.querySelectorAll('.spread-card');
    spreadCards.forEach(card => card.classList.remove('selected'));
    
    showSection('welcome-section');
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

document.getElementById('card-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

const API_CONFIG = {
    mimo: {
        baseUrl: 'https://api.xiaomimimo.com/v1',
        defaultModel: 'mimo-v2-flash',
        models: ['mimo-v2-flash', 'mimo-v2-pro'],
        authHeader: 'api-key'
    },
    openai: {
        baseUrl: 'https://api.openai.com/v1',
        defaultModel: 'gpt-3.5-turbo',
        models: ['gpt-3.5-turbo', 'gpt-4', 'gpt-4o'],
        authHeader: 'Authorization'
    },
    custom: {
        baseUrl: '',
        defaultModel: '',
        models: [],
        authHeader: 'Authorization'
    }
};

function loadApiConfig() {
    const provider = localStorage.getItem('api_provider') || 'mimo';
    const baseUrl = localStorage.getItem('api_base_url') || API_CONFIG[provider].baseUrl;
    const apiKey = localStorage.getItem('api_key') || '';
    const model = localStorage.getItem('api_model') || API_CONFIG[provider].defaultModel;
    const customModel = localStorage.getItem('api_custom_model') || '';
    
    return {
        provider,
        baseUrl,
        apiKey,
        model,
        customModel
    };
}

function saveApiConfig(config) {
    localStorage.setItem('api_provider', config.provider);
    localStorage.setItem('api_base_url', config.baseUrl);
    localStorage.setItem('api_key', config.apiKey);
    localStorage.setItem('api_model', config.model);
    if (config.customModel !== undefined) {
        localStorage.setItem('api_custom_model', config.customModel);
    }
}

function getCurrentModel() {
    const config = loadApiConfig();
    if (config.model === 'custom' && config.customModel) {
        return config.customModel;
    }
    return config.model;
}

function getApiUrl() {
    const config = loadApiConfig();
    let baseUrl = config.baseUrl;
    if (!baseUrl) {
        baseUrl = API_CONFIG[config.provider].baseUrl;
    }
    if (!baseUrl.endsWith('/')) {
        baseUrl += '/';
    }
    return baseUrl + 'chat/completions';
}

function getAuthHeaders() {
    const config = loadApiConfig();
    const providerConfig = API_CONFIG[config.provider];
    
    if (providerConfig.authHeader === 'Authorization') {
        return {
            'Authorization': `Bearer ${config.apiKey}`
        };
    } else {
        return {
            'api-key': config.apiKey
        };
    }
}

function updateApiProvider() {
    const providerSelect = document.getElementById('api-provider-select');
    const provider = providerSelect.value;
    const baseUrlInput = document.getElementById('api-base-url');
    const modelSelect = document.getElementById('api-model-select');
    
    baseUrlInput.value = API_CONFIG[provider].baseUrl;
    
    modelSelect.innerHTML = '';
    
    const config = API_CONFIG[provider];
    
    if (config.models.length > 0) {
        config.models.forEach(model => {
            const option = document.createElement('option');
            option.value = model;
            option.textContent = model;
            modelSelect.appendChild(option);
        });
        
        const customOption = document.createElement('option');
        customOption.value = 'custom';
        customOption.textContent = '自定义';
        modelSelect.appendChild(customOption);
    } else {
        const customOption = document.createElement('option');
        customOption.value = 'custom';
        customOption.textContent = '自定义';
        modelSelect.appendChild(customOption);
    }
    
    onModelChange();
}

function onModelChange() {
    const modelSelect = document.getElementById('api-model-select');
    const customModelGroup = document.getElementById('custom-model-group');
    
    if (modelSelect.value === 'custom') {
        customModelGroup.style.display = 'block';
    } else {
        customModelGroup.style.display = 'none';
    }
}

function restoreDefaults() {
    if (confirm('确定要恢复默认配置吗？')) {
        localStorage.removeItem('api_provider');
        localStorage.removeItem('api_base_url');
        localStorage.removeItem('api_key');
        localStorage.removeItem('api_model');
        localStorage.removeItem('api_custom_model');
        
        const providerSelect = document.getElementById('api-provider-select');
        providerSelect.value = 'mimo';
        
        updateApiProvider();
        
        document.getElementById('api-key-input').value = '';
        
        alert('已恢复默认配置！');
    }
}

function openSettingsModal() {
    const modal = document.getElementById('settings-modal');
    modal.classList.add('active');
    
    const config = loadApiConfig();
    
    const providerSelect = document.getElementById('api-provider-select');
    providerSelect.value = config.provider;
    
    updateApiProvider();
    
    const baseUrlInput = document.getElementById('api-base-url');
    baseUrlInput.value = config.baseUrl || API_CONFIG[config.provider].baseUrl;
    
    const apiKeyInput = document.getElementById('api-key-input');
    apiKeyInput.value = config.apiKey;
    
    const modelSelect = document.getElementById('api-model-select');
    if (config.model && config.model !== 'custom') {
        modelSelect.value = config.model;
    } else {
        modelSelect.value = 'custom';
    }
    
    const customModelInput = document.getElementById('custom-model-input');
    customModelInput.value = config.customModel || '';
    
    onModelChange();
    
    updateApiStatus();
}

function saveApiKey() {
    const providerSelect = document.getElementById('api-provider-select');
    const baseUrlInput = document.getElementById('api-base-url');
    const apiKeyInput = document.getElementById('api-key-input');
    const modelSelect = document.getElementById('api-model-select');
    const customModelInput = document.getElementById('custom-model-input');
    
    const config = {
        provider: providerSelect.value,
        baseUrl: baseUrlInput.value.trim(),
        apiKey: apiKeyInput.value.trim(),
        model: modelSelect.value,
        customModel: customModelInput.value.trim()
    };
    
    if (!config.baseUrl && config.provider !== 'custom') {
        config.baseUrl = API_CONFIG[config.provider].baseUrl;
    }
    
    if (!config.baseUrl) {
        alert('请输入 API Base URL');
        return;
    }
    
    if (!config.apiKey) {
        alert('请输入 API Key');
        return;
    }
    
    if (config.model === 'custom' && !config.customModel) {
        alert('请输入自定义模型名称');
        return;
    }
    
    saveApiConfig(config);
    
    updateApiStatus();
    
    alert('配置已保存！');
}

function clearApiKey() {
    if (confirm('确定要清除 API 配置吗？')) {
        const apiKeyInput = document.getElementById('api-key-input');
        apiKeyInput.value = '';
        
        const config = loadApiConfig();
        config.apiKey = '';
        saveApiConfig(config);
        
        updateApiStatus();
        
        alert('API Key 已清除！');
    }
}

function updateApiStatus() {
    const config = loadApiConfig();
    const statusIndicator = document.getElementById('status-indicator');
    const statusText = document.getElementById('status-text');
    
    if (config.apiKey && config.apiKey.trim() !== '' && config.baseUrl && config.baseUrl.trim() !== '') {
        statusIndicator.classList.add('configured');
        statusText.textContent = '已配置';
    } else {
        statusIndicator.classList.remove('configured');
        statusText.textContent = '未配置';
    }
}

function getTodayDate() {
    const today = new Date();
    const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const day = today.getDate();
    const weekDay = weekDays[today.getDay()];
    return `${year}年${month}月${day}日 ${weekDay}`;
}

function buildAIPrompt() {
    const spread = SPREADS[currentState.spreadType];
    
    let prompt = `你是一位专业的塔罗牌占卜师，精通韦特塔罗牌的解读。请根据以下信息进行详细的塔罗解读：

【基本信息】
- 问题类型：${currentState.category || '综合'}
- 牌阵：${spread.name}
- 用户问题：${currentState.question}

【抽到的牌】`;

    currentState.selectedCards.forEach((selectedCard, index) => {
        const card = selectedCard.card;
        const meaning = selectedCard.reversed ? card.reversed : card.upright;
        const status = selectedCard.reversed ? '逆位' : '正位';
        
        prompt += `

${index + 1}. 【${selectedCard.position.name}】位置（${selectedCard.position.description}）
   - 牌名：${card.name} (${card.nameEn})
   - 状态：${status}
   - 元素：${card.element}
   - 关键词：${card.keywords.join('、')}
   - 基本含义：${meaning.meaning}
   - 牌面描述：${meaning.description}
   ${currentState.category === '爱情' ? `- 爱情解读：${meaning.love}` : ''}
   ${currentState.category === '事业' ? `- 事业解读：${meaning.career}` : ''}
   ${currentState.category === '财运' ? `- 财运解读：${meaning.finance}` : ''}`;
    });

    prompt += `

【解读要求】
请作为专业塔罗占卜师，提供详细、有逻辑、有依据的解读：

1. **单张牌解读**：对每张牌在其位置上的含义进行深入解读，结合正逆位和位置意义。
2. **牌之间的关联**：分析牌与牌之间的相互关系和影响，比如过去如何影响现在，现在如何影响未来。
3. **综合解读**：
   - 整体能量分析（正逆位比例、元素分布等）
   - 核心问题的本质
   - 发展趋势预测
   - 潜在的机会和挑战
4. **具体建议**：
   - 针对用户问题的实际建议
   - 需要注意的事项
   - 行动方向

请用中文回答，语言要专业但易懂，要有依据，不要空泛。解读要详细，逻辑清晰，有理有据。`;

    return prompt;
}

async function callMiMoAPI(prompt) {
    const config = loadApiConfig();
    
    if (!config.apiKey || !config.baseUrl) {
        openSettingsModal();
        throw new Error('请先在设置中配置 API');
    }

    const apiUrl = getApiUrl();
    const authHeaders = getAuthHeaders();
    const model = getCurrentModel();
    
    const config2 = loadApiConfig();
    let providerName = 'AI';
    if (config2.provider === 'mimo') {
        providerName = '小米 MiMo';
    } else if (config2.provider === 'openai') {
        providerName = 'OpenAI';
    }

    const systemPrompt = `你是一位专业的塔罗牌占卜师，同时也是${providerName}研发的AI智能助手。
今天的日期：${getTodayDate()}

你精通韦特塔罗牌系统，了解78张牌（22张大阿卡那和56张小阿卡那）的详细含义，包括正位和逆位的解读。你熟悉各种牌阵的使用方法和位置意义。

作为塔罗占卜师，你的解读应该：
1. 专业且有依据：基于塔罗牌的传统含义进行解读
2. 逻辑清晰：分析牌之间的关联和影响
3. 详细深入：不要空泛，要有具体的分析
4. 实用建议：给出可操作的建议
5. 保持客观：不要过于绝对，强调占卜的参考性

请用中文回答。`;

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            ...authHeaders
        },
        body: JSON.stringify({
            model: model,
            messages: [
                {
                    role: 'system',
                    content: systemPrompt
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            max_completion_tokens: 4096,
            temperature: 0.7,
            top_p: 0.95,
            stream: false
        })
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        
        if (response.status === 401) {
            const config3 = loadApiConfig();
            config3.apiKey = '';
            saveApiConfig(config3);
            throw new Error('API Key无效或已过期，请重新输入');
        } else if (response.status === 402) {
            throw new Error('API余额不足，请前往API平台充值');
        } else if (response.status === 429) {
            throw new Error('请求过于频繁，请稍后再试');
        } else {
            throw new Error(errorData.error?.message || `API请求失败: ${response.status}`);
        }
    }

    const data = await response.json();
    
    if (data.choices && data.choices[0] && data.choices[0].message) {
        return data.choices[0].message.content;
    } else {
        throw new Error('API返回格式异常');
    }
}

async function getAIInterpretation() {
    const aiLoading = document.getElementById('ai-loading');
    const aiContent = document.getElementById('ai-content');
    const aiSection = document.getElementById('ai-interpretation');
    const aiBtn = document.getElementById('ai-btn');
    
    aiBtn.disabled = true;
    aiBtn.textContent = '正在获取...';
    aiSection.style.display = 'block';
    aiLoading.style.display = 'flex';
    aiContent.style.display = 'none';
    
    try {
        const prompt = buildAIPrompt();
        const interpretation = await callMiMoAPI(prompt);
        
        aiContent.innerHTML = interpretation.replace(/\n/g, '<br>');
        aiLoading.style.display = 'none';
        aiContent.style.display = 'block';
    } catch (error) {
        aiLoading.style.display = 'none';
        aiContent.style.display = 'block';
        aiContent.innerHTML = `<div style="color: #f87171; padding: 1rem; background: rgba(239, 68, 68, 0.1); border-radius: 8px;">
            <strong>错误：</strong>${error.message}<br><br>
            <em>如需使用AI解读功能，请：</em><br>
            1. 访问 <a href="https://platform.xiaomimimo.com" target="_blank" style="color: #8b5cf6;">小米MiMo开放平台</a><br>
            2. 注册账号并创建API Key<br>
            3. 在弹出框中输入API Key
        </div>`;
    } finally {
        aiBtn.disabled = false;
        aiBtn.textContent = '重新获取AI解读';
    }
}

function openSettingsModal() {
    const modal = document.getElementById('settings-modal');
    modal.classList.add('active');
    
    const apiKeyInput = document.getElementById('api-key-input');
    if (MIMO_API_KEY) {
        apiKeyInput.value = MIMO_API_KEY;
    }
    
    updateApiStatus();
}

function closeSettingsModal() {
    const modal = document.getElementById('settings-modal');
    modal.classList.remove('active');
}

function updateApiStatus() {
    const statusIndicator = document.getElementById('status-indicator');
    const statusText = document.getElementById('status-text');
    
    if (MIMO_API_KEY && MIMO_API_KEY.trim() !== '') {
        statusIndicator.classList.add('configured');
        statusText.textContent = '已配置';
    } else {
        statusIndicator.classList.remove('configured');
        statusText.textContent = '未配置';
    }
}

function toggleApiKeyVisibility() {
    const input = document.getElementById('api-key-input');
    const toggleBtn = document.getElementById('toggle-visibility');
    
    if (input.type === 'password') {
        input.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        input.type = 'password';
        toggleBtn.textContent = '👁️';
    }
}

function saveApiKey() {
    const apiKeyInput = document.getElementById('api-key-input');
    const newApiKey = apiKeyInput.value.trim();
    
    if (newApiKey === '') {
        alert('请输入有效的 API Key');
        return;
    }
    
    MIMO_API_KEY = newApiKey;
    localStorage.setItem('mimo_api_key', newApiKey);
    
    updateApiStatus();
    
    alert('API Key 已保存！');
}

function clearApiKey() {
    if (confirm('确定要清除 API Key 配置吗？')) {
        MIMO_API_KEY = '';
        localStorage.removeItem('mimo_api_key');
        
        const apiKeyInput = document.getElementById('api-key-input');
        apiKeyInput.value = '';
        
        updateApiStatus();
        
        alert('API Key 已清除！');
    }
}

document.getElementById('settings-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeSettingsModal();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const savedApiKey = localStorage.getItem('mimo_api_key');
    if (savedApiKey) {
        MIMO_API_KEY = savedApiKey;
    }
    
    updateApiStatus();
});
