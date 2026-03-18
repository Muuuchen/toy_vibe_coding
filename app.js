// 塔罗牌应用主程序
class TarotApp {
    constructor() {
        console.log('TarotApp constructor called');
        this.currentSpread = 'single';
        this.currentCards = [];
        this.userQuestion = '';
        this.allCards = this.getAllCards();
        this.init();
    }

    init() {
        console.log('TarotApp init called');
        this.bindEvents();
        this.addRuneDecorations();
        console.log('🃏 塔罗牌应用已初始化');
    }

    // 获取所有塔罗牌
    getAllCards() {
        console.log('getAllCards called, TAROT_DATA:', typeof TAROT_DATA);
        const allCards = [];
        
        // 大阿卡纳
        if (TAROT_DATA.majorArcana) {
            allCards.push(...TAROT_DATA.majorArcana);
        }
        if (TAROT_DATA.majorArcanaExtended) {
            allCards.push(...TAROT_DATA.majorArcanaExtended);
        }
        
        // 小阿卡纳
        if (TAROT_DATA.wands) {
            allCards.push(...TAROT_DATA.wands);
        }
        if (TAROT_DATA.cups) {
            allCards.push(...TAROT_DATA.cups);
        }
        if (TAROT_DATA.swords) {
            allCards.push(...TAROT_DATA.swords);
        }
        if (TAROT_DATA.pentacles) {
            allCards.push(...TAROT_DATA.pentacles);
        }
        
        console.log('Total cards loaded:', allCards.length);
        return allCards;
    }

    // 绑定事件
    bindEvents() {
        // 牌阵选择
        const spreadBtns = document.querySelectorAll('.spread-btn');
        spreadBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleSpreadSelection(e));
        });

        // 抽牌按钮
        const drawBtn = document.getElementById('drawCardsBtn');
        if (drawBtn) {
            drawBtn.addEventListener('click', () => this.handleDrawCards());
        }

        // 重新抽牌按钮
        const newReadingBtn = document.getElementById('newReadingBtn');
        if (newReadingBtn) {
            newReadingBtn.addEventListener('click', () => this.handleNewReading());
        }

        // 问题输入
        const questionInput = document.getElementById('userQuestion');
        if (questionInput) {
            questionInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleDrawCards();
                }
            });
        }
    }

    // 处理牌阵选择
    handleSpreadSelection(e) {
        const btn = e.currentTarget;
        const spreadType = btn.dataset.spread;
        
        // 更新按钮状态
        document.querySelectorAll('.spread-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        this.currentSpread = spreadType;
        
        // 添加选择动画效果
        this.addButtonRipple(e);
    }

    // 添加按钮涟漪效果
    addButtonRipple(e) {
        const btn = e.currentTarget;
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            background: rgba(212, 175, 55, 0.4);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            left: ${x}px;
            top: ${y}px;
            width: 100px;
            height: 100px;
            margin-left: -50px;
            margin-top: -50px;
        `;
        
        btn.style.position = 'relative';
        btn.style.overflow = 'hidden';
        btn.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }

    // 处理抽牌
    async handleDrawCards() {
        const questionInput = document.getElementById('userQuestion');
        this.userQuestion = questionInput ? questionInput.value.trim() : '';
        
        // 禁用抽牌按钮
        const drawBtn = document.getElementById('drawCardsBtn');
        if (drawBtn) {
            drawBtn.disabled = true;
            drawBtn.innerHTML = '<span class="btn-icon">✨</span><span class="btn-text">抽取中...</span>';
        }
        
        // 模拟洗牌和抽牌动画
        await this.performShufflingAnimation();
        
        // 抽取指定数量的牌
        const spreadConfig = SPREAD_CONFIG[this.currentSpread];
        this.currentCards = this.drawRandomCards(spreadConfig.count);
        
        // 显示结果
        this.displayReading();
        
        // 恢复抽牌按钮
        if (drawBtn) {
            drawBtn.disabled = false;
            drawBtn.innerHTML = '<span class="btn-icon">🔮</span><span class="btn-text">开始抽牌</span>';
        }
    }

    // 洗牌动画
    async performShufflingAnimation() {
        return new Promise(resolve => {
            // 创建洗牌效果容器
            const shuffleContainer = document.createElement('div');
            shuffleContainer.className = 'shuffle-animation';
            shuffleContainer.innerHTML = `
                <div class="shuffle-cards">
                    ${Array(5).fill().map((_, i) => `
                        <div class="shuffle-card" style="--delay: ${i * 0.1}s">🃏</div>
                    `).join('')}
                </div>
                <div class="shuffle-text">正在洗牌...</div>
            `;
            
            // 添加样式
            const style = document.createElement('style');
            style.textContent = `
                .shuffle-animation {
                    position: fixed;
                    top: 0; left: 0;
                    width: 100%; height: 100%;
                    background: rgba(10, 10, 26, 0.95);
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    z-index: 1000;
                }
                .shuffle-cards {
                    display: flex;
                    gap: 10px;
                    margin-bottom: 30px;
                }
                .shuffle-card {
                    width: 60px; height: 90px;
                    background: linear-gradient(135deg, #5d3a8f, #2d1b4e);
                    border: 2px solid #d4af37;
                    border-radius: 8px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.5rem;
                    animation: shuffleMove 0.5s ease-in-out infinite;
                    animation-delay: var(--delay);
                }
                @keyframes shuffleMove {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px) rotate(5deg); }
                }
                .shuffle-text {
                    font-size: 1.3rem;
                    color: #d4af37;
                    letter-spacing: 3px;
                    animation: pulse 1.5s ease-in-out infinite;
                }
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                }
            `;
            document.head.appendChild(style);
            document.body.appendChild(shuffleContainer);
            
            // 2秒后移除动画
            setTimeout(() => {
                shuffleContainer.remove();
                style.remove();
                resolve();
            }, 2000);
        });
    }

    // 抽取随机牌
    drawRandomCards(count) {
        const shuffled = [...this.allCards].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, count);
        
        return selected.map((card, index) => ({
            ...card,
            position: index,
            isReversed: Math.random() < 0.15, // 15%概率逆位
            spreadPosition: SPREAD_CONFIG[this.currentSpread].positions[index] || `位置${index + 1}`
        }));
    }

    // 显示解读
    displayReading() {
        // 隐藏抽牌区域，显示解读区域
        const drawSection = document.getElementById('drawSection');
        const readingSection = document.getElementById('readingSection');
        
        if (drawSection) {
            drawSection.classList.add('hidden');
        }
        
        if (readingSection) {
            readingSection.classList.remove('hidden');
            readingSection.classList.add('fade-in');
        }
        
        // 设置牌阵标题
        const spreadTitle = document.getElementById('spreadTitle');
        if (spreadTitle) {
            const spreadConfig = SPREAD_CONFIG[this.currentSpread];
            spreadTitle.textContent = `${spreadConfig.name}解读`;
        }
        
        // 渲染卡片
        this.renderCards();
        
        // 生成并显示分析
        this.generateAnalysis();
        
        // 滚动到解读区域
        setTimeout(() => {
            readingSection.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    }

    // 渲染卡片
    renderCards() {
        const container = document.getElementById('cardsContainer');
        if (!container) return;
        
        // 清除之前的内容
        container.innerHTML = '';
        
        // 添加牌阵布局类
        container.className = `cards-container spread-${this.currentSpread}`;
        
        // 渲染每张卡片
        this.currentCards.forEach((card, index) => {
            const cardElement = this.createCardElement(card, index);
            container.appendChild(cardElement);
            
            // 添加出现动画
            setTimeout(() => {
                cardElement.classList.add('card-appear');
            }, index * 200);
        });
    }

    // 创建卡片元素
    createCardElement(card, index) {
        const wrapper = document.createElement('div');
        wrapper.className = 'card-wrapper';
        wrapper.style.setProperty('--delay', `${index * 0.2}s`);
        
        // 位置标签
        const positionLabel = document.createElement('div');
        positionLabel.className = 'position-label';
        positionLabel.textContent = card.spreadPosition;
        wrapper.appendChild(positionLabel);
        
        // 塔罗牌容器
        const cardContainer = document.createElement('div');
        cardContainer.className = `tarot-card ${card.isReversed ? 'reversed' : ''}`;
        
        // 逆位标记
        if (card.isReversed) {
            const reversedIndicator = document.createElement('div');
            reversedIndicator.className = 'reversed-indicator';
            reversedIndicator.textContent = '逆';
            reversedIndicator.title = '逆位';
            cardContainer.appendChild(reversedIndicator);
        }
        
        // 卡片内容
        const cardInner = document.createElement('div');
        cardInner.className = 'card-inner';
        
        // 背面
        const cardBack = document.createElement('div');
        cardBack.className = 'card-back';
        cardBack.innerHTML = '<div class="card-back-pattern"></div>';
        
        // 正面
        const cardFront = document.createElement('div');
        cardFront.className = 'card-front';
        cardFront.innerHTML = `
            <div class="card-image">
                <div class="card-image-content" style="color: ${card.color || '#d4af37'}">${card.image}</div>
            </div>
            <div class="card-info">
                <div class="card-number">${card.romanNum || card.number}</div>
                <div class="card-name">${card.name}</div>
                ${card.isReversed ? '<div class="card-position" style="color: #ff6b9d;">逆位</div>' : ''}
            </div>
        `;
        
        cardInner.appendChild(cardBack);
        cardInner.appendChild(cardFront);
        cardContainer.appendChild(cardInner);
        wrapper.appendChild(cardContainer);
        
        // 添加点击事件显示详细信息
        cardContainer.addEventListener('click', () => this.showCardDetail(card));
        
        return wrapper;
    }

    // 显示卡片详情（可以扩展为弹窗）
    showCardDetail(card) {
        console.log('查看卡片详情:', card.name);
        // 可以在这里添加弹窗显示详细解读
    }

    // 生成分析
    generateAnalysis() {
        const analysisContent = document.getElementById('analysisContent');
        if (!analysisContent) return;
        
        const analysis = this.createAnalysis();
        analysisContent.innerHTML = analysis;
    }

    // 创建详细分析
    createAnalysis() {
        const spreadConfig = SPREAD_CONFIG[this.currentSpread];
        let analysisHTML = '';
        
        // 1. 牌阵概览
        analysisHTML += `
            <div class="analysis-section">
                <h4>🔮 牌阵概览</h4>
                <p>您选择了<strong>${spreadConfig.name}</strong>，共抽取了${this.currentCards.length}张牌。
                ${this.userQuestion ? `您的问题是：<em>"${this.userQuestion}"</em>` : '没有提出具体问题，这次解读将提供一般性指引。'}
                </p>
            </div>
        `;
        
        // 2. 各位置解读
        analysisHTML += `
            <div class="analysis-section">
                <h4>📍 各位置解读</h4>
        `;
        
        this.currentCards.forEach((card, index) => {
            const position = card.spreadPosition;
            const meaning = this.getCardInterpretation(card, position);
            
            analysisHTML += `
                <p style="margin-bottom: 15px;">
                    <strong style="color: var(--gold-primary);">${index + 1}. ${position} - ${card.name}${card.isReversed ? '（逆位）' : ''}</strong><br>
                    ${meaning}
                </p>
            `;
        });
        
        analysisHTML += `</div>`;
        
        // 3. 元素分析
        analysisHTML += this.generateElementAnalysis();
        
        // 4. 综合建议
        analysisHTML += `
            <div class="analysis-section">
                <h4>💫 综合建议</h4>
                <p>${this.generateOverallAdvice()}</p>
            </div>
        `;
        
        return analysisHTML;
    }

    // 获取卡片在特定位置的解读
    getCardInterpretation(card, position) {
        const baseMeaning = card.meaning ? 
            (card.isReversed ? card.meaning.reversed : card.meaning.upright) :
            this.generateGenericMeaning(card);
        
        // 根据位置调整解读
        const positionContext = this.getPositionContext(position);
        
        return `${baseMeaning.substring(0, 150)}... ${positionContext}`;
    }

    // 生成通用牌意（用于小阿卡纳）
    generateGenericMeaning(card) {
        const element = card.element || '未知';
        const number = card.number || 0;
        
        let meaning = '';
        
        if (card.isReversed) {
            meaning = `${card.name}逆位暗示${card.keywords ? card.keywords.slice(0, 2).join('、') : '某种'}能量的阻碍或过度。`;
        } else {
            meaning = `${card.name}正位代表${card.keywords ? card.keywords.slice(0, 2).join('、') : '积极'}能量的流动。`;
        }
        
        return meaning;
    }

    // 获取位置语境
    getPositionContext(position) {
        const contexts = {
            "过去": "这个位置揭示了过去影响当前情况的因素。",
            "现在": "这代表你当前的处境和正在经历的能量。",
            "未来": "这显示了如果继续当前路径，事情可能的发展方向。",
            "阻碍/帮助": "这可以是阻碍你的因素，也可以是帮助你前进的力量。",
            "基础": "这代表问题的根本基础和潜在的动机。",
            "自我": "这反映了你在这个情况中的态度和自我认知。",
            "环境": "这显示了你周围的外部环境和影响因素。",
            "希望/恐惧": "这可能代表你的愿望，也可能是你害怕发生的事情。",
            "结果": "这显示了情况最终可能的结果。",
            "隐藏因素": "这揭示了当前未被看见但正在发挥作用的因素。",
            "建议": "这是塔罗牌给你的具体行动建议。",
            "最佳行动": "这是你应该采取的最佳行动方案。",
            "当前状况": "这是你目前面临的总体情况。",
            "当下指引": "这是塔罗牌给你当下的指引和建议。"
        };
        
        return contexts[position] || "这个位置有其特殊的含义和指引。";
    }

    // 生成元素分析
    generateElementAnalysis() {
        const elementCount = { "火": 0, "水": 0, "风": 0, "土": 0 };
        
        this.currentCards.forEach(card => {
            if (card.element && elementCount[card.element] !== undefined) {
                elementCount[card.element]++;
            }
        });
        
        let dominantElement = Object.keys(elementCount).reduce((a, b) => 
            elementCount[a] > elementCount[b] ? a : b
        );
        
        const elementInfo = ELEMENT_MEANINGS[dominantElement];
        
        return `
            <div class="analysis-section">
                <h4>🌟 元素分析</h4>
                <p>
                    本次解读中出现最多的元素是<strong style="color: var(--gold-primary);">${dominantElement}元素</strong>，
                    这代表着${elementInfo.represents}。
                    ${elementInfo.advice}
                    <br><br>
                    各元素分布：火(${elementCount['火']}) · 水(${elementCount['水']}) · 风(${elementCount['风']}) · 土(${elementCount['土']})
                </p>
            </div>
        `;
    }

    // 生成整体建议
    generateOverallAdvice() {
        const advices = [
            "记住，塔罗牌提供的是指引而非注定的命运。你拥有自由意志去改变和创造自己的未来。",
            "信任你的直觉和内在智慧。塔罗牌是映照你潜意识的镜子，答案其实一直在你心中。",
            "保持开放和灵活的心态。生活总是充满变化，适应和流动是智慧的表现。",
            "关注当下的每一步，而不是过度担忧未来。真正的力量存在于此时此刻。",
            "记住，每一次挑战都是成长的机会。拥抱生命的起伏，它们都在塑造更好的你。"
        ];
        
        const randomAdvice = advices[Math.floor(Math.random() * advices.length)];
        
        return `
            基于本次${SPREAD_CONFIG[this.currentSpread].name}的解读，
            塔罗牌为你提供了关于${this.userQuestion || '当前情况'}的指引和洞见。
            <br><br>
            ${randomAdvice}
            <br><br>
            <em style="color: var(--gold-dark);">愿你在生命的旅程中找到属于自己的光明与力量。✨</em>
        `;
    }

    // 添加符文装饰
    addRuneDecorations() {
        const runes = ['☆', '✦', '✧', '⚛', '☽', '☾', '⚕', '✵'];
        const container = document.body;
        
        for (let i = 0; i < 8; i++) {
            const rune = document.createElement('div');
            rune.className = 'rune-decoration';
            rune.textContent = runes[i % runes.length];
            rune.style.left = `${10 + Math.random() * 80}%`;
            rune.style.top = `${10 + Math.random() * 80}%`;
            rune.style.animationDelay = `${i * 0.5}s`;
            container.appendChild(rune);
        }
    }

    // 处理重新抽牌
    handleNewReading() {
        // 隐藏解读区域，显示抽牌区域
        const drawSection = document.getElementById('drawSection');
        const readingSection = document.getElementById('readingSection');
        
        if (readingSection) {
            readingSection.classList.add('hidden');
            readingSection.classList.remove('fade-in');
        }
        
        if (drawSection) {
            drawSection.classList.remove('hidden');
            drawSection.classList.add('fade-in');
        }
        
        // 清空当前卡片
        this.currentCards = [];
        
        // 清空问题输入
        const questionInput = document.getElementById('userQuestion');
        if (questionInput) {
            questionInput.value = '';
            this.userQuestion = '';
        }
        
        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.tarotApp = new TarotApp();
});
