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

const CARD_IMAGES = {
    '愚者': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Fool%20card%20-%20a%20young%20man%20standing%20on%20cliff%20edge%20with%20white%20dog%2C%20colorful%20clothes%2C%20sun%20in%20background%2C%20mystical%20style&image_size=portrait_4_3',
    '魔术师': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Magician%20card%20-%20man%20standing%20at%20table%20with%20wand%20cup%20sword%20pentacle%2C%20infinity%20symbol%20above%20head%2C%20mystical%20style&image_size=portrait_4_3',
    '女祭司': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20High%20Priestess%20card%20-%20woman%20sitting%20between%20two%20pillars%20with%20scroll%2C%20moon%20at%20feet%2C%20mystical%20style&image_size=portrait_4_3',
    '皇后': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Empress%20card%20-%20woman%20sitting%20on%20throne%20in%20nature%2C%20wheat%20fields%2C%20river%2C%20pregnant%2C%20mystical%20style&image_size=portrait_4_3',
    '皇帝': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Emperor%20card%20-%20man%20sitting%20on%20stone%20throne%20with%20armor%2C%20scepter%20and%20globe%2C%20mystical%20style&image_size=portrait_4_3',
    '教皇': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Hierophant%20card%20-%20religious%20figure%20sitting%20on%20throne%20with%20triple%20crown%2C%20two%20followers%20kneeling%2C%20mystical%20style&image_size=portrait_4_3',
    '恋人': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Lovers%20card%20-%20naked%20man%20and%20woman%20with%20angel%20above%2C%20garden%20of%20Eden%2C%20tree%20of%20life%2C%20mystical%20style&image_size=portrait_4_3',
    '战车': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Chariot%20card%20-%20armored%20warrior%20in%20chariot%20pulled%20by%20two%20sphinxes%2C%20city%20in%20background%2C%20mystical%20style&image_size=portrait_4_3',
    '力量': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20Strength%20card%20-%20woman%20gently%20closing%20lions%20mouth%2C%20infinity%20symbol%20above%20head%2C%20flowers%20around%2C%20mystical%20style&image_size=portrait_4_3',
    '隐士': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Hermit%20card%20-%20old%20man%20standing%20on%20mountain%20with%20lantern%20and%20staff%2C%20snowy%20peaks%2C%20mystical%20style&image_size=portrait_4_3',
    '命运之轮': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20Wheel%20of%20Fortune%20card%20-%20large%20wheel%20with%20TARO%20letters%2C%20four%20mythical%20creatures%20at%20corners%2C%20mystical%20style&image_size=portrait_4_3',
    '正义': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20Justice%20card%20-%20woman%20sitting%20on%20throne%20with%20scales%20and%20sword%2C%20red%20robes%2C%20crown%2C%20mystical%20style&image_size=portrait_4_3',
    '倒吊人': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Hanged%20Man%20card%20-%20man%20hanging%20upside%20down%20from%20tree%2C%20halo%20around%20head%2C%20calm%20expression%2C%20mystical%20style&image_size=portrait_4_3',
    '死亡': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20Death%20card%20-%20skeleton%20on%20white%20horse%20with%20flag%20showing%20rose%2C%20people%20bowing%2C%20mystical%20style&image_size=portrait_4_3',
    '节制': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20Temperance%20card%20-%20angel%20pouring%20water%20between%20two%20cups%2C%20one%20foot%20in%20water%20one%20on%20land%2C%20rainbow%20path%2C%20mystical%20style&image_size=portrait_4_3',
    '恶魔': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Devil%20card%20-%20horned%20goat%20like%20figure%20with%20wings%2C%20naked%20man%20and%20woman%20chained%2C%20torch%2C%20mystical%20style&image_size=portrait_4_3',
    '塔': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Tower%20card%20-%20tower%20struck%20by%20lightning%2C%20people%20falling%20from%20windows%2C%20crown%20falling%2C%20dark%20storm%2C%20mystical%20style&image_size=portrait_4_3',
    '星星': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Star%20card%20-%20naked%20woman%20kneeling%20by%20pool%20pouring%20water%2C%20large%20star%20and%20seven%20smaller%20stars%20in%20sky%2C%20mystical%20style&image_size=portrait_4_3',
    '月亮': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Moon%20card%20-%20large%20moon%20with%20face%20in%20sky%2C%20dog%20and%20wolf%20howling%2C%20crayfish%20emerging%20from%20water%2C%20towers%2C%20mystical%20style&image_size=portrait_4_3',
    '太阳': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20Sun%20card%20-%20large%20bright%20sun%20with%20rays%2C%20naked%20child%20on%20white%20horse%2C%20sunflowers%20on%20wall%2C%20mystical%20style&image_size=portrait_4_3',
    '审判': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20Judgement%20card%20-%20angel%20blowing%20trumpet%20in%20sky%2C%20people%20rising%20from%20graves%20with%20arms%20outstretched%2C%20mystical%20style&image_size=portrait_4_3',
    '世界': 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Rider%20Waite%20Tarot%20The%20World%20card%20-%20naked%20woman%20dancing%20in%20laurel%20wreath%2C%20four%20mythical%20creatures%20at%20corners%2C%20wand%20in%20hand%2C%20mystical%20style&image_size=portrait_4_3'
};

function getCardImage(cardName) {
    if (CARD_IMAGES[cardName]) {
        return CARD_IMAGES[cardName];
    }
    const encodedName = encodeURIComponent(`Rider Waite Tarot ${cardName} card mystical style`);
    return `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodedName}&image_size=portrait_4_3`;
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
                        <img src="${getCardImage(selectedCard.card.name)}" alt="${selectedCard.card.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 140 220%22><rect fill=%22%234c1d95%22 width=%22140%22 height=%22220%22/><text x=%2270%22 y=%22110%22 text-anchor=%22middle%22 fill=%22%23fbbf24%22 font-size=%2214%22>${encodeURIComponent(selectedCard.card.name)}</text></svg>'">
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
                <img src="${getCardImage(selectedCard.card.name)}" alt="${selectedCard.card.name}" onerror="this.parentElement.innerHTML='<div style=\\'padding:20px;text-align:center;color:#fbbf24;\\'>${encodeURIComponent(selectedCard.card.name)}</div>'">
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
        <img src="${getCardImage(selectedCard.card.name)}" alt="${selectedCard.card.name}" 
             style="width:100%;transform:${selectedCard.reversed ? 'rotate(180deg)' : 'none'}"
             onerror="this.parentElement.innerHTML='<div style=\\'padding:40px;text-align:center;background:#4c1d95;color:#fbbf24;font-size:24px;\\'>${encodeURIComponent(selectedCard.card.name)}${selectedCard.reversed ? ' (逆位)' : ' (正位)'}</div>'">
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

let MIMO_API_KEY = localStorage.getItem('mimo_api_key') || '';
const MIMO_API_URL = 'https://api.xiaomimimo.com/v1/chat/completions';
const MIMO_MODEL = 'mimo-v2-flash';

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
    if (!MIMO_API_KEY) {
        const apiKey = prompt('请输入您的小米 MiMo API Key：\n\n（获取方式：访问 https://platform.xiaomimimo.com 注册并创建API Key）');
        if (!apiKey) {
            throw new Error('需要API Key才能使用AI解读功能');
        }
        MIMO_API_KEY = apiKey.trim();
        localStorage.setItem('mimo_api_key', MIMO_API_KEY);
    }

    const systemPrompt = `你是MiMo，是小米公司研发的AI智能助手，同时也是一位专业的塔罗牌占卜师。
今天的日期：${getTodayDate()}
你的知识截止日期是2024年12月。

你精通韦特塔罗牌系统，了解78张牌（22张大阿卡那和56张小阿卡那）的详细含义，包括正位和逆位的解读。你熟悉各种牌阵的使用方法和位置意义。

作为塔罗占卜师，你的解读应该：
1. 专业且有依据：基于塔罗牌的传统含义进行解读
2. 逻辑清晰：分析牌之间的关联和影响
3. 详细深入：不要空泛，要有具体的分析
4. 实用建议：给出可操作的建议
5. 保持客观：不要过于绝对，强调占卜的参考性

请用中文回答。`;

    const response = await fetch(MIMO_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'api-key': MIMO_API_KEY
        },
        body: JSON.stringify({
            model: MIMO_MODEL,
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
            localStorage.removeItem('mimo_api_key');
            MIMO_API_KEY = '';
            throw new Error('API Key无效或已过期，请重新输入');
        } else if (response.status === 402) {
            throw new Error('API余额不足，请前往小米MiMo平台充值');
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

document.addEventListener('DOMContentLoaded', function() {
    const savedApiKey = localStorage.getItem('mimo_api_key');
    if (savedApiKey) {
        MIMO_API_KEY = savedApiKey;
    }
});
