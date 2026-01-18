# 🐾 MeowBTI (고양이 성격 테스트)

> **"내가 고양이라면 어떤 모습일까?"**  
> AI가 분석해주는 나만의 고양이 페르소나 (Purrsona) 찾기!

![MeowBTI Project](https://placehold.co/600x300?text=MeowBTI+Preview)

## ✨ 프로젝트 소개 (Introduction)
**MeowBTI**는 사용자의 행동 패턴을 분석하여 가장 잘 어울리는 **'판타지 고양이 역할(Role)'**을 찾아주는 AI 기반 성격 테스트 웹 서비스입니다.
기존의 딱딱한 성격 검사에서 벗어나, 귀여운 고양이 세계관 속 나만의 캐릭터를 발견해보세요!

## 🚀 주요 기능 (Features)
- **4지 선다형 시나리오 질문**: 고양이 관점의 몰입감 있는 10가지 상황극 질문
- **AI 맞춤형 분석**: OpenAI (GPT-4o-mini)를 활용한 실시간 성격 분석 및 페르소나 생성
- **5가지 유니크 아키타입**:
    - 🎤 **Idol Cat** (핵인싸/외향형)
    - ⚖️ **Scholar Cat** (엄근진 규칙왕/성실형)
    - 🚀 **Adventurer Cat** (4차원 호기심 대장/개방형)
    - 🩹 **Healer Cat** (말랑콩떡 천사/친화형)
    - 🎨 **Artist Cat** (고독한 새벽 감성/신경성)
- **환상의 짝꿍 분석**: 나와 잘 맞는/안 맞는 고양이 유형 추천 (Compatibility)
- **결과 카드 다운로드**: 친구들에게 공유할 수 있는 나만의 '고양이 포토카드' 이미지 저장 기능

## 🛠️ 기술 스택 (Tech Stack)
- **Frontend**: HTML5, Tailwind CSS, Vanilla JavaScript
- **Backend (Proxy)**: Node.js, Express
- **AI Model**: OpenAI GPT-4o-mini (Chat Completions API)
- **Database**: Supabase (Analysis Result Storage)
- **Visuanlization**: Chart.js (Big5 Graph), html2canvas (Image Download)

## 📦 설치 및 실행 (Installation)

### 1. 환경 변수 설정 (.env)
루트 디렉토리에 `.env` 파일을 생성하고 키를 입력하세요.
```env
OPENAI_API_KEY=your_openai_api_key_here
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_key
```

### 2. 패키지 설치
```bash
npm install
```

### 3. 서버 실행 (Backend)
```bash
node server.js
```
*서버는 http://localhost:3000 에서 실행됩니다.*

### 4. 클라이언트 실행
VS Code의 `Live Server` 확장을 사용하거나 브라우저에서 `index.html`을 엽니다.

## 📝 라이선스 (License)
This project is licensed under the ISC License.

---
*Created with ❤️ by MeowBTI Team & Gemini Agent*
