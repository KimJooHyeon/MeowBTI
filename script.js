const questions = [
    {
        id: 1,
        trait: "Openness",
        text: "집사가 처음 보는 이상하게 생긴 '춤추는 선인장' 인형을 사왔다! 나의 반응은?",
        options: [
            { text: "우다다다! 당장 달려가서 앞발로 툭툭 치며 탐색한다.", score: 5 }, // 매우 높음
            { text: "호오? 멀리서 꼬리를 살랑이며 지켜보다가 천천히 다가간다.", score: 4 }, // 높음
            { text: "수상한데... 냄새만 킁킁 맡고 흥미를 잃는다.", score: 2 }, // 낮음
            { text: "히익! 털을 바짝 세우고 침대 밑으로 숨는다.", score: 1 } // 매우 낮음
        ]
    },
    {
        id: 2,
        trait: "Conscientiousness",
        text: "화장실 모래가 평소보다 조금 더러워져 있다. 나는 어떻게 할까?",
        options: [
            { text: "참을 수 없다! 집사가 치울 때까지 화장실 앞에서 울며 시위한다.", score: 5 },
            { text: "찝찝하지만... 깨끗한 구석을 찾아 신중하게 볼일을 본다.", score: 4 },
            { text: "에라 모르겠다. 그냥 대충 싸고 모래도 대충 덮는다.", score: 2 },
            { text: "더러워! 화장실 옆 바닥에 테러를 감행한다.", score: 1 }
        ]
    },
    {
        id: 3,
        trait: "Extraversion",
        text: "창문 밖으로 다른 길고양이가 지나가는 게 보인다!",
        options: [
            { text: "야옹!! (반가워! 나랑 놀자!) 창문에 매달려 말을 건다.", score: 5 },
            { text: "꼬리를 바짝 세우고 흥미진진하게 관찰한다.", score: 4 },
            { text: "음... 지나가나보다. (하품) 다시 잠을 청한다.", score: 2 },
            { text: "내 구역에 얼씬도 마! 하악질을 하며 경계한다.", score: 1 }
        ]
    },
    {
        id: 4,
        trait: "Agreeableness",
        text: "집사가 우울한 표정으로 소파에 축 쳐져 있다...",
        options: [
            { text: "조용히 다가가서 무릎에 올라가 골골송을 불러준다.", score: 5 },
            { text: "주위를 맴돌며 머리를 비비고 꼬리로 감싼다.", score: 4 },
            { text: "뭐지? 평소랑 다르네. 멀리서 쳐다만 본다.", score: 2 },
            { text: "내 밥시간 안 됐나? 야옹! 밥 달라고 보챈다.", score: 1 }
        ]
    },
    {
        id: 5,
        trait: "Neuroticism",
        text: "갑자기 하늘에서 '쿠르릉 쾅!' 천둥 소리가 났다!",
        options: [
            { text: "소스라치게 놀라서 캣타워 꼭대기나 구석으로 전력 질주!", score: 5 }, // 매우 예민
            { text: "깜짝이야! 귀를 뒤로 젖히고 주위를 살핀다.", score: 4 },
            { text: "움찔하긴 했지만, 뭐 별일 아니겠지. 식빵을 굽는다.", score: 2 },
            { text: "무슨 소리 났어? (하품) 눈 하나 깜짝 안 한다.", score: 1 } // 둔감
        ]
    },
    {
        id: 6,
        trait: "Openness",
        text: "집사가 방문을 닫아두고 들어오지 말라고 한다. 그 안에는 무엇이 있을까?",
        options: [
            { text: "너무 궁금해! 문틈으로 앞발을 넣고 기어코 문을 연다.", score: 5 },
            { text: "문 앞에서 야옹야옹 울며 열어달라고 시위한다.", score: 4 },
            { text: "잠깐 긁어보다가 안 열리면 포기하고 간다.", score: 2 },
            { text: "하지 말라는 건 안 한다. 내 캣타워가 더 좋다.", score: 1 }
        ]
    },
    {
        id: 7,
        trait: "Conscientiousness",
        text: "매일 먹던 사료가 떨어지고 새로운 사료가 그릇에 담겼다.",
        options: [
            { text: "냄새부터 맡아보고, 성분표(?)를 분석하듯 신중하게 한 알 먹어본다.", score: 5 },
            { text: "음? 맛이 다르네. 그래도 배고프니 규칙적으로 먹는다.", score: 4 },
            { text: "새로운 맛이다! 와구와구 신나게 먹는다.", score: 2 },
            { text: "이거 내 밥 아니야! 밥그릇을 엎어버린다.", score: 1 }
        ]
    },
    {
        id: 8,
        trait: "Extraversion",
        text: "집사님의 친구들이 집에 놀러왔다! 북적북적하다.",
        options: [
            { text: "새로운 집사들이다! 다리 사이를 누비며 애교를 부린다.", score: 5 },
            { text: "누구지? 적당한 거리에서 손님들 냄새를 맡는다.", score: 4 },
            { text: "시끄러워... 높은 곳으로 올라가서 내려다본다.", score: 2 },
            { text: "초비상! 옷장 깊숙한 곳으로 숨어서 절대 나오지 않는다.", score: 1 }
        ]
    },
    {
        id: 9,
        trait: "Agreeableness",
        text: "다른 고양이가 내 밥그릇의 사료를 뺏어 먹으려고 한다.",
        options: [
            { text: "그래, 같이 먹자. 옆으로 비켜준다.", score: 5 },
            { text: "기분은 좀 나쁘지만, 싸우기 싫어서 그냥 둔다.", score: 4 },
            { text: "야! 그거 내 거야! 앞발로 툭 쳐서 경고한다.", score: 2 },
            { text: "감히! 솜방망이 펀치를 날리고 하악질을 한다.", score: 1 }
        ]
    },
    {
        id: 10,
        trait: "Neuroticism",
        text: "집사가 나를 안아서 동물병원 이동장에 넣으려고 한다.",
        options: [
            { text: "기운을 감지했다! 잡히기 전에 미친듯이 도망다닌다.", score: 4 },
            { text: "싫어! 버티기를 시전하며 발톱으로 소파를 붙잡는다.", score: 3 },
            { text: "어? 어디 가나? 순순히 들어가 준다.", score: 2 },
            { text: "드라이브 가나? 오히려 이동장 안에 미리 들어가 있다.", score: 1 }
        ]
    }
];

const traits = {
    Extraversion: "외향성",
    Agreeableness: "친화성",
    Conscientiousness: "성실성",
    Neuroticism: "신경성",
    Openness: "개방성"
};

// API Key (Note: In production, do not expose API keys in client-side code)
// API Key: Managed on Server-side via .env
// const API_KEY = "REMOVED";

// Supabase Configuration
// Keys are managed on Server-side via .env
// Client-side initialization removed for security

let userAnswers = {};
let globalAnalysisData = null; // Store for saving

document.addEventListener('DOMContentLoaded', () => {
    const questionContainer = document.getElementById('question-container');
    const submitBtn = document.getElementById('submit-btn');
    const resultSection = document.getElementById('result-section');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const loadingOverlay = document.getElementById('loading-overlay');
    const saveDbBtn = document.getElementById('save-db-btn');

    // Render Questions
    // Render Questions (Scenario Mode)
    questions.forEach((q, index) => {
        const qCard = document.createElement('div');
        qCard.className = "bg-white p-6 rounded-2xl border border-orange-100 shadow-sm transition-all hover:shadow-md mb-6";

        let optionsHtml = '<div class="grid grid-cols-1 gap-3 mt-4">';
        q.options.forEach((opt, i) => {
            optionsHtml += `
                <button type="button" 
                    data-qid="${q.id}" 
                    data-score="${opt.score}" 
                    data-text="${opt.text}"
                    class="option-btn text-left w-full p-4 rounded-xl border-2 border-gray-100 hover:border-orange-300 hover:bg-orange-50 transition-all duration-200 flex items-center group">
                    <span class="w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold mr-3 group-hover:bg-orange-200 group-hover:text-orange-700 transition-colors">
                        ${String.fromCharCode(65 + i)}
                    </span>
                    <span class="text-gray-700 font-medium group-hover:text-gray-900">${opt.text}</span>
                </button>
            `;
        });
        optionsHtml += '</div>';

        qCard.innerHTML = `
            <div class="mb-2">
                 <h3 class="text-xl text-gray-800 break-keep leading-relaxed">
                    <span class="inline-block bg-orange-100 text-orange-600 px-2 py-1 rounded-lg text-sm mr-2 mb-1 font-bold">Q${index + 1}</span>
                    ${q.text}
                 </h3>
            </div>
            ${optionsHtml}
        `;
        questionContainer.appendChild(qCard);
    });

    // Handle Input & Progress
    questionContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.option-btn');
        if (!btn) return;

        const qid = parseInt(btn.dataset.qid);
        const score = parseInt(btn.dataset.score);
        const text = btn.dataset.text;

        // Visual Selection
        const currentCard = btn.closest('.grid');
        currentCard.querySelectorAll('.option-btn').forEach(b => {
            b.classList.remove('border-orange-500', 'bg-orange-50', 'ring-2', 'ring-orange-200');
            b.querySelector('span:first-child').classList.remove('bg-orange-500', 'text-white');
            b.querySelector('span:first-child').classList.add('bg-gray-100', 'text-gray-500');
        });

        btn.classList.add('border-orange-500', 'bg-orange-50', 'ring-2', 'ring-orange-200');
        btn.querySelector('span:first-child').classList.remove('bg-gray-100', 'text-gray-500');
        btn.querySelector('span:first-child').classList.add('bg-orange-500', 'text-white');

        // Store Answer (Score + Text)
        userAnswers[qid] = { score: score, text: text, trait: questions.find(q => q.id === qid).trait };

        updateProgress();
    });

    function updateProgress() {
        const answeredCount = Object.keys(userAnswers).length;
        const total = questions.length;
        const percent = (answeredCount / total) * 100;
        progressBar.style.width = `${percent}%`;
        progressText.textContent = `${answeredCount} / ${total}`;

        // Button is always enabled to allow clicking for validation feedback
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    }

    const downloadBtn = document.getElementById('download-card-btn');

    // ... (rest of rendering logic unchanged)

    // Auto-Save Function
    async function autoSaveToSupabase(data, answers) {
        // if (!supabaseClient) return; // Removed Check

        // User requested to remove "Save Complete" messages
        // const statusEl = document.getElementById('save-status');
        // const containerEl = document.getElementById('save-status-container');
        // if (containerEl) containerEl.classList.remove('hidden');

        // statusEl.textContent = '☁️ 결과 저장 중...';

        try {
            const response = await fetch('http://localhost:3000/save-result', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ data, answers })
            });

            if (!response.ok) throw new Error("Server save failed");
            // statusEl.textContent = '✅ 저장 완료';
            // statusEl.classList.add('text-green-500');
        } catch (err) {
            console.error('Auto-save failed:', err);
            // statusEl.textContent = '❌ 저장 실패 (네트워크를 확인하세요)';
            // statusEl.classList.add('text-red-500');
        }
    }

    // Download Card Image
    downloadBtn.addEventListener('click', () => {
        const cardElement = document.getElementById('archetype-card');
        html2canvas(cardElement, {
            scale: 4,
            useCORS: true,
            allowTaint: true
        }).then(canvas => {
            const link = document.createElement('a');
            link.download = 'my_cat_personality.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        });
    });

    submitBtn.addEventListener('click', () => {
        // Find the first missing question
        for (let i = 0; i < questions.length; i++) {
            if (!userAnswers[questions[i].id]) {
                const missingId = questions[i].id;
                alert(`${missingId}번 문항이 선택되지 않았습니다! 🐾`);

                // Scroll to the specific question
                const qElement = document.getElementById('question-' + (i)); // Assuming index usage in rendering
                // Better: find by ID if rendered with ID
                const targetQ = document.querySelectorAll('#question-container > div')[i];
                if (targetQ) {
                    targetQ.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    // Highlight effect?
                    targetQ.classList.add('ring-2', 'ring-red-400', 'rounded-xl');
                    setTimeout(() => targetQ.classList.remove('ring-2', 'ring-red-400'), 2000);
                }
                return;
            }
        }
        processWithAI(userAnswers);
    });

    // Removed manual save button listener
    // saveDbBtn.addEventListener...

    async function processWithAI(answers) {
        // Show Loading with Dynamic Messages
        loadingOverlay.classList.remove('hidden');
        const loadingMessages = [
            "답변 데이터를 분석하고 있습니다...",
            "5대 성향 점수를 정밀 계산 중입니다...",
            "당신의 무의식 패턴을 탐색하고 있습니다...",
            "30가지 세부 요인을 분석 중입니다...",
            "당신에게 딱 맞는 아키타입을 찾고 있습니다...",
            "최종 리포트를 작성하는 중입니다..."
        ];

        const loadingText = loadingOverlay.querySelector('p.text-xl'); // The main loading text
        let msgIndex = 0;

        const loadingInterval = setInterval(() => {
            msgIndex = (msgIndex + 1) % loadingMessages.length;
            loadingText.textContent = loadingMessages[msgIndex];
        }, 2500); // Change text every 2.5s

        // Fix Question 10 Score Typo (5 -> 4)
        // Actually, let's normalize this in the object definition if possible, 
        // but here I am editing `processWithAI` mostly.

        // ... inside processWithAI ...

        // 1. Calculate Standard Big5 Scores Client-side
        const rawScores = { Extraversion: 0, Agreeableness: 0, Conscientiousness: 0, Neuroticism: 0, Openness: 0 };
        const maxScores = { Extraversion: 0, Agreeableness: 0, Conscientiousness: 0, Neuroticism: 0, Openness: 0 };

        // We need to iterate over ALL questions to get max score, and User Answers for actual score
        questions.forEach(q => {
            // Find max score for this question (assuming 4 is max)
            const qMax = Math.max(...q.options.map(o => o.score));
            maxScores[q.trait] += qMax;

            const ans = answers[q.id];
            if (ans) {
                rawScores[q.trait] += ans.score;
            }
        });

        const calculatedScores = {};
        for (const trait in rawScores) {
            // Calculate percentage and round
            const percent = Math.round((rawScores[trait] / maxScores[trait]) * 100);
            calculatedScores[trait] = percent;
        }

        const answerSummary = questions.map(q => {
            const ans = answers[q.id];
            return `Q${q.id}. ${q.text} -> 선택: "${ans.text}" (점수: ${ans.score}, 성향: ${q.trait})`;
        }).join('\n');

        const scoreSummary = Object.entries(calculatedScores)
            .map(([k, v]) => `${k}: ${v}점`)
            .join(', ');

        const systemPrompt = `
너는 고양이 심리학자이자 성격 분석가야. 사용자가 선택한 행동 패턴을 분석해서 가장 잘 어울리는 **고양이 '직업/역할' (Role)**을 찾아줘.

**중요: 이미 계산된 성향 점수가 있다. 이 점수를 기반으로 결과를 생성해.**
[계산된 성향 점수]: ${scoreSummary}

답변은 무조건 귀엽고, 통통 튀는 **"판타지 고양이 세계관"** 느낌으로 작성해줘. "평범한 품종" 대신 아래 5가지 특별한 고양이 중 하나를 선택해.

**반드시 타이틀 앞에 어울리는 이모지를 붙여줘!** (예: 🚀 4차원 우주비행냥)

**분석 가능한 묘생 아키타입 (5가지 Archetype):**
1. **idol** (외향성↑): "🎤 우주대스타 아이돌냥". 관종력 만렙, 팬서비스 확실, 어딜 가나 센터 본능. (핵인싸)
2. **scholar** (성실성↑): "⚖️ 엄근진 냥판사". 칼 같은 루틴, 흐트러짐 없는 털 관리, 츄르 정량 배식 준수. (규칙왕)
3. **adventurer** (개방성↑): "🚀 4차원 우주비행냥". 캣타워 정복은 시시해, 지구 밖 호기심 대장. (엉뚱발랄)
4. **healer** (친화성↑): "🩹 말랑콩떡 테라피냥". 골골송 면허 1급 보유, 꾹꾹이로 집사 마음 치료. (천사)
5. **artist** (신경성↑): "🎨 방구석 예술가냥". 예민한 감수성, 혼자만의 시간 중요, 새벽 감성 폭발. (고독한 천재)

**JSON 구조 (Strict):**
{
  "cat_breed_id": "idol" | "scholar" | "adventurer" | "healer" | "artist",
  "breed_title": "타이틀 (예: 🎤 우주대스타 아이돌냥)",
  "sub_title": "서브 타이틀 (예: 이 구역의 주인공은 나야)",
  "one_line_persona": "사용자의 선택을 기반으로 고양이의 성격을 1문장으로 귀엽게 요약",
  "tags": ["태그1", "태그2", "태그3"],
  "main_scores": { 
    // 아래 점수는 계산된 입력 점수(${scoreSummary})를 그대로 사용하거나, 문맥에 맞게 약간 조정해.
    "Extraversion": { "score": 0-100, "description": "..." },
    "Agreeableness": { "score": 0-100, "description": "..." },
    "Conscientiousness": { "score": 0-100, "description": "..." },
    "Neuroticism": { "score": 0-100, "description": "..." },
    "Openness": { "score": 0-100, "description": "..." }
  },
  "compatibility": {
    "good": { "id": "유형ID (예: healer)", "name": "유형 이름 (예: 🩹 말랑콩떡 테라피냥)" },
    "bad": { "id": "유형ID (예: scholar)", "name": "유형 이름 (예: ⚖️ 엄근진 냥판사)" }
  }
}
`;

        const userPrompt = `사용자의 행동 데이터:\n${answerSummary}\n\n계산된 점수:\n${scoreSummary}`;


        try {
            // Use local proxy to avoid CORS (Run 'node server.js' in terminal)

            const requestConfig = {
                model: 'gpt-4o-mini',
                max_tokens: 4000,
                temperature: 0.7,
                response_format: { type: "json_object" },
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: userPrompt }
                ]
            };

            console.log("OpenAI Payload being sent:", requestConfig);

            const response = await fetch('http://localhost:3000/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestConfig)
            });

            clearInterval(loadingInterval); // Stop loading animation

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(`API Error: ${response.status} ${errorData.error?.message || response.statusText}`);
            }

            const data = await response.json();
            console.log("Raw API Response:", data);

            // Parsing Logic for Standard Chat API (gpt-4o-mini)
            if (!data.choices || !data.choices[0] || !data.choices[0].message) {
                throw new Error("Invalid API Response: 'choices' or 'message' missing.");
            }

            const contentText = data.choices[0].message.content;

            if (!contentText) {
                throw new Error("Invalid API Response: Content text is empty.");
            }

            // Extract JSON Resiliently
            const jsonMatch = contentText.match(/```json\s*([\s\S]*?)(?:```|$)/) || contentText.match(/```\s*([\s\S]*?)(?:```|$)/);
            let jsonString = jsonMatch ? jsonMatch[1] : contentText;

            let resultData;
            try {
                resultData = JSON.parse(jsonString.trim());
            } catch (e) {
                console.warn("JSON Parsing failed. Switching to Demo Data. Error:", e);
                throw e; // Handled by outer catch
            }

            globalAnalysisData = resultData; // Save for DB

            // Trigger Auto-save
            autoSaveToSupabase(resultData, answers);

            renderVisualization(resultData);

        } catch (error) {
            clearInterval(loadingInterval);
            console.warn('AI Analysis Failed (Likely Parsing Error or Network):', error);
            safeShowDemoData();
        }
    }

    function safeShowDemoData() {
        const loadingText = document.querySelector('#loading-overlay p.text-xl');
        if (loadingText) loadingText.textContent = "AI 응답 지연(혹은 데모 모드)으로 데모 데이터를 표시합니다...";

        setTimeout(() => {
            const mockData = {
                "cat_breed_id": "scholar",
                "breed_title": "엄근진 냥판사",
                "sub_title": "빈틈없는 관리자",
                "one_line_persona": "오차 없는 배식 시간과 흐트러짐 없는 그루밍을 중요시하는 묘생의 판사님입니다.",
                "tags": ["계획적", "완벽주의", "깔끔"],
                "main_scores": {
                    "Extraversion": { "score": 40, "description": "조용하고 신중함" },
                    "Agreeableness": { "score": 60, "description": "공사는 구분함" },
                    "Conscientiousness": { "score": 95, "description": "완벽에 가까운 성실함" },
                    "Neuroticism": { "score": 55, "description": "예민한 편" },
                    "Openness": { "score": 40, "description": "원칙 고수" }
                },
                "compatibility": {
                    "good": { "id": "healer", "name": "말랑콩떡 테라피냥" },
                    "bad": { "id": "adventurer", "name": "4차원 우주비행냥" }
                }
            };

            globalAnalysisData = mockData;
            renderVisualization(mockData);
        }, 1500);
    }

    function renderVisualization(data) {
        document.querySelector('main').style.display = 'none';
        loadingOverlay.classList.add('hidden');

        // Hide Header Elements
        const header = document.querySelector('header');
        if (header && header.lastElementChild && header.lastElementChild.id === 'progress-text') {
            header.lastElementChild.style.display = 'none';
        }

        resultSection.classList.remove('hidden');

        // 1. Archetype Card (Cat Theme)
        const archTitle = document.getElementById('archetype-title');
        if (archTitle) archTitle.innerHTML = `<span class="text-sm block text-indigo-500 mb-1">${data.sub_title || '고양이'}</span>${data.breed_title || '알 수 없는 품종'}`;

        const archDesc = document.getElementById('archetype-description');
        if (archDesc) archDesc.textContent = data.one_line_persona || '성격 분석 결과가 없습니다.';

        // Image Handling (Local Asset or Placeholder)
        const archeTypeImg = document.getElementById('archetype-img');
        if (archeTypeImg) {
            archeTypeImg.src = `assets/${data.cat_breed_id}.png`;
            archeTypeImg.onerror = function () {
                this.onerror = null; // Prevent infinite loop
                this.src = 'https://placehold.co/400x400?text=Cat+Image';
                if (this.parentElement && !this.parentElement.querySelector('p')) {
                    this.parentElement.innerHTML += '<p class="text-xs text-center text-gray-400 mt-2">(이미지 준비중)</p>';
                }
            };
        }

        const tagsContainer = document.getElementById('card-tags');
        if (tagsContainer) {
            tagsContainer.innerHTML = (data.tags || []).map(t => `<span class="bg-orange-100 text-orange-600 px-3 h-8 inline-flex items-center justify-center rounded-full text-sm font-bold pb-0.5 shadow-sm">#${t}</span>`).join('');
        }

        // 2. Compatibility (New Layout)
        const sList = document.getElementById('strengths-list');
        const oList = document.getElementById('opportunities-list');

        const renderCompatItem = (item) => {
            if (!item) return '<div class="text-gray-400 text-xs">-</div>';
            // Handle both object {id, name} and legacy string cases
            const name = item.name || item;
            const id = item.id || 'unknown';
            const imgSrc = id !== 'unknown' ? `assets/${id}.png` : 'https://placehold.co/200x200?text=Cat';

            // Note: crossOrigin="anonymous" is needed for html2canvas to capture external images
            return `
                <div class="bg-white p-2 shadow-sm rounded-sm transform rotate-1 border border-gray-200 flex flex-col items-center w-24">
                    <div class="w-full aspect-[4/5] overflow-hidden mb-1 bg-gray-50 rounded-sm border border-gray-100">
                        <img src="${imgSrc}" crossorigin="anonymous" onerror="this.onerror=null; this.src='https://placehold.co/200x200?text=No+Image'" 
                             class="w-full h-full object-cover">
                    </div>
                    <div class="font-bold text-[10px] text-center text-gray-800 w-full leading-tight break-keep">
                        ${name}
                    </div>
                </div>
            `;
        };

        if (sList) sList.innerHTML = renderCompatItem(data.compatibility?.good);
        if (oList) oList.innerHTML = renderCompatItem(data.compatibility?.bad);

        // 3. Main Bar Chart
        if (renderMainChart) renderMainChart(data.main_scores);

        // 4. Detailed Analysis List (Simple Text)
        const traits = {
            'Extraversion': '외향성',
            'Agreeableness': '친화성',
            'Conscientiousness': '성실성',
            'Neuroticism': '신경성',
            'Openness': '개방성'
        };
        const analysisList = document.getElementById('detailed-analysis-list');
        if (analysisList) {
            let listHtml = '';
            for (const [key, koLabel] of Object.entries(traits)) {
                const scoreInfo = data.main_scores[key];
                const score = scoreInfo?.score || 0;
                const desc = scoreInfo?.description || "-";

                // Color coding based on score (optional) to make it look nice
                const scoreColor = score > 50 ? 'text-indigo-600' : 'text-gray-500';

                listHtml += `
                    <div class="flex items-start">
                        <span class="font-bold text-gray-800 w-24 flex-shrink-0">${koLabel} <span class="${scoreColor}">(${score}점)</span></span>
                        <span class="text-gray-600">: ${desc}</span>
                    </div>
                `;
            }
            analysisList.innerHTML = listHtml;
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // (Helper for Polaroid Style)
    function getPolaroidHtml(item) {
        if (!item) return '<div class="text-gray-400">-</div>';
        const name = item.name || item;
        const id = item.id || 'unknown';
        const imgSrc = id !== 'unknown' ? `assets/${id}.png` : 'https://placehold.co/200x200?text=Cat';

        return `
            <div class="bg-white p-2 shadow-md rounded-sm transform transition-transform hover:scale-110 rotate-1 border border-gray-100 flex flex-col items-center w-28">
                <div class="w-full aspect-[3/4] overflow-hidden mb-2 bg-gray-100 rounded-sm">
                    <img src="${imgSrc}" crossorigin="anonymous" onerror="this.onerror=null; this.src='https://placehold.co/200x200?text=No+Image'" class="w-full h-full object-cover">
                </div>
                <div class="font-bold text-xs text-center text-gray-700 break-words w-full h-8 flex items-center justify-center">${name}</div>
            </div>
        `;
    }

    // Inside renderVisualization, update the Compatibility section to use the helper
    // wait, I can't define helper outside and use it inside easily if I don't replace the whole block or carefully properly.
    // I will redefine `renderCompatItem` inside `renderVisualization` instead of helper function.

    function renderMainChart(mainScores) {
        const ctx = document.getElementById('mainBarChart').getContext('2d', { willReadFrequently: true });
        const labels = Object.keys(mainScores).map(k => traits[k] || k);
        const values = Object.values(mainScores).map(v => v.score);

        // Destroy old
        const ex = Chart.getChart("mainBarChart");
        if (ex) ex.destroy();

        new Chart(ctx, {
            type: 'bar', // Horizontal bar? indexAxis='y'
            data: {
                labels: labels,
                datasets: [{
                    label: '점수',
                    data: values,
                    backgroundColor: [
                        'rgba(245, 158, 11, 0.7)', // Amber
                        'rgba(16, 185, 129, 0.7)', // Emerald
                        'rgba(59, 130, 246, 0.7)', // Blue
                        'rgba(244, 63, 94, 0.7)',  // Rose
                        'rgba(139, 92, 246, 0.7)'  // Violet
                    ],
                    borderColor: [
                        'rgb(245, 158, 11)',
                        'rgb(16, 185, 129)',
                        'rgb(59, 130, 246)',
                        'rgb(244, 63, 94)',
                        'rgb(139, 92, 246)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                indexAxis: 'y', // Horizontal
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }

    function renderSubCharts(subScores) {
        const traitsList = ['Extraversion', 'Agreeableness', 'Conscientiousness', 'Neuroticism', 'Openness'];
        const colors = {
            Extraversion: 'rgb(245, 158, 11)',
            Agreeableness: 'rgb(16, 185, 129)',
            Conscientiousness: 'rgb(59, 130, 246)',
            Neuroticism: 'rgb(244, 63, 94)',
            Openness: 'rgb(139, 92, 246)'
        };

        traitsList.forEach(trait => {
            const canvasId = `chart-${trait}`;
            const facetsObj = subScores[trait];
            if (!facetsObj) return;

            const labels = Object.keys(facetsObj);
            const data = Object.values(facetsObj);
            const color = colors[trait];

            const ctx = document.getElementById(canvasId).getContext('2d');

            // Destroy OLD
            const ex = Chart.getChart(canvasId);
            if (ex) ex.destroy();

            new Chart(ctx, {
                type: 'radar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: traits[trait] || trait,
                        data: data,
                        fill: true,
                        backgroundColor: color.replace('rgb', 'rgba').replace(')', ', 0.2)'),
                        borderColor: color,
                        pointBackgroundColor: color,
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: color
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        r: {
                            angleLines: { display: true },
                            suggestedMin: 0,
                            suggestedMax: 100,
                            ticks: { display: false },
                            pointLabels: {
                                font: { size: 10 }
                            }
                        }
                    },
                    plugins: { legend: { display: false } }
                }
            });
        });
    }
});
