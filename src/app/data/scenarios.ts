import { LucideIcon, PlayCircle, CreditCard, Share2, Gift, LogIn } from 'lucide-react';

export interface BackendItem {
  api?: string;
  description?: string;
  status?: string;
}

export interface FlowStepData {
  title: string;
  route: string;
  frontend: string[];
  backend: BackendItem[];
}

export interface ScenarioData {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  steps: FlowStepData[];
}

export const scenarioData: Record<number, ScenarioData> = {
  1: {
    title: '시나리오 1: 무료 데모 체험',
    description: '랜딩페이지에서 무료 데모 버튼을 클릭하여 인증 없이 사업계획서 작성 데모 또는 AI 평가 데모를 체험하는 시나리오',
    icon: PlayCircle,
    color: 'from-blue-500 to-cyan-500',
    steps: [
      {
        title: '랜딩페이지',
        route: '/',
        frontend: [
          '무료 데모 CTA 버튼 표시',
          '작성 데모/평가 데모 선택 UI',
          'GA4 이벤트: demo_start_click',
        ],
        backend: [
          { description: 'API 호출 없음' },
        ],
      },
      {
        title: '작성 데모 시작',
        route: '/writing-demo',
        frontend: [
          '템플릿 선택 UI 표시',
          'DemoHeader 컴포넌트 렌더링',
          'GA4 페이지뷰: /writing-demo',
        ],
        backend: [
          {
            api: 'GET /api/v1/projects/templates',
            description: '템플릿 목록 조회 (구현 여부 불명)',
          },
        ],
      },
      {
        title: '마법사 단계',
        route: '/wizard/1~6',
        frontend: [
          '단계별 입력 폼 표시',
          '진행 상태 표시',
          '입력 데이터 로컬 저장',
          'GA4 이벤트: wizard_step_complete',
        ],
        backend: [
          {
            api: 'PUT /api/v1/projects/{projectId}/wizard',
            description: 'Wizard 데이터 저장 (구현 여부 불명)',
          },
          {
            description: '로컬 Store만 사용 중',
          },
        ],
      },
      {
        title: '사업계획서 생성',
        route: '/business-plan',
        frontend: [
          '생성된 사업계획서 표시',
          '섹션별 재생성 UI',
          '내보내기 버튼 (Mock)',
          'GA4 이벤트: wizard_complete',
        ],
        backend: [
          {
            api: 'POST /api/v1/business-plan/generate',
            description: 'AI 사업계획서 생성 요청',
            status: '✅',
          },
          {
            description: 'Gemini API 호출',
          },
          {
            description: '생성 결과 반환',
          },
        ],
      },
    ],
  },
  2: {
    title: '시나리오 2: 유료 요금제 회원가입 후 데모 체험',
    description: '랜딩페이지에서 유료 요금제(플러스/프로/프리미엄)를 선택하고 회원가입을 완료한 후 데모를 체험하는 시나리오',
    icon: CreditCard,
    color: 'from-purple-500 to-pink-500',
    steps: [
      {
        title: '랜딩페이지',
        route: '/',
        frontend: [
          '요금제 선택 UI',
          '"프로 시작" 버튼 클릭',
          'GA4 이벤트: pricing_plan_selected',
        ],
        backend: [
          { description: 'API 호출 없음' },
        ],
      },
      {
        title: '회원가입',
        route: '/signup?plan=프로',
        frontend: [
          '회원가입 폼 표시',
          '선택한 요금제 표시',
          '프로모션 할인 정보 표시',
          '폼 제출: POST /api/v1/auth/signup',
          '유료 요금제 시: POST /api/v1/pre-registrations',
          'GA4 이벤트: signup_complete',
        ],
        backend: [
          {
            api: 'POST /api/v1/auth/signup',
            description: '이메일 중복 검사, 사용자 생성, 구독 정보 생성, JWT 토큰 발급',
            status: '✅',
          },
          {
            api: 'POST /api/v1/pre-registrations',
            description: '사전등록 정보 저장, 할인코드 발급',
            status: '✅',
          },
        ],
      },
      {
        title: '이메일 인증',
        route: '/verify-email',
        frontend: [
          '이메일 인증 대기 UI',
          '재발송 버튼',
          'POST /api/v1/auth/verify-email/resend',
          '이메일 링크 클릭 시: GET /api/v1/auth/verify-email',
        ],
        backend: [
          {
            api: 'GET /api/v1/auth/verify-email',
            description: '토큰 검증, 이메일 인증 상태 업데이트',
            status: '✅',
          },
          {
            api: 'POST /api/v1/auth/verify-email/resend',
            description: '인증 이메일 재발송',
            status: '✅',
          },
        ],
      },
      {
        title: '작성 데모 시작',
        route: '/writing-demo',
        frontend: [
          '템플릿 선택 UI',
          '프로젝트 생성',
          '/wizard/1로 이동',
        ],
        backend: [
          {
            api: 'GET /api/v1/projects/templates',
            description: '템플릿 목록 조회 (구현 여부 불명)',
          },
        ],
      },
      {
        title: '마법사 단계',
        route: '/wizard/1~6',
        frontend: [
          '단계별 입력 폼',
          '입력 데이터 저장',
          '6단계 완료 후 생성 버튼',
        ],
        backend: [
          {
            api: 'PUT /api/v1/projects/{projectId}/wizard',
            description: 'Wizard 데이터 저장 (구현 여부 불명)',
          },
        ],
      },
      {
        title: '사업계획서 생성',
        route: '/business-plan',
        frontend: [
          '생성된 사업계획서 표시',
          '섹션별 재생성',
          '내보내기 기능',
        ],
        backend: [
          {
            api: 'POST /api/v1/business-plan/generate',
            description: 'AI 사업계획서 생성, 사용자 ID와 프로젝트 ID 포함',
            status: '✅',
          },
        ],
      },
    ],
  },
  3: {
    title: '시나리오 3: 소셜 로그인 후 데모 체험',
    description: '랜딩페이지에서 소셜 로그인(Google/Kakao/Naver)을 통해 로그인한 후 데모를 체험하는 시나리오',
    icon: Share2,
    color: 'from-green-500 to-emerald-500',
    steps: [
      {
        title: '랜딩페이지',
        route: '/',
        frontend: [
          '헤더의 "로그인" 버튼 클릭',
          '또는 데모 체험 중 로그인 요구',
        ],
        backend: [
          { description: 'API 호출 없음' },
        ],
      },
      {
        title: '로그인',
        route: '/login',
        frontend: [
          '소셜 로그인 버튼 표시',
          'Google/Kakao/Naver 선택',
          '소셜 인증 팝업 열기',
          '소셜 토큰 획득',
        ],
        backend: [
          {
            description: 'API 호출 없음 (소셜 인증은 외부 서비스)',
          },
        ],
      },
      {
        title: '소셜 로그인 처리',
        route: '/auth/callback',
        frontend: [
          'POST /api/v1/auth/social/{provider} 호출',
          '사용자 정보 저장',
          'GA4 이벤트: social_login_complete',
          '/writing-demo로 이동',
        ],
        backend: [
          {
            api: 'POST /api/v1/auth/social/{provider}',
            description: '소셜 토큰 검증 (Mock), 사용자 조회 또는 생성, JWT 토큰 발급',
            status: '⚠️',
          },
        ],
      },
      {
        title: '작성 데모 시작',
        route: '/writing-demo',
        frontend: [
          '템플릿 선택 UI',
          '프로젝트 생성',
          '/wizard/1로 이동',
        ],
        backend: [
          {
            api: 'GET /api/v1/projects/templates',
            description: '템플릿 목록 조회 (구현 여부 불명)',
          },
        ],
      },
      {
        title: '마법사 단계 및 사업계획서 생성',
        route: '/wizard/1~6 → /business-plan',
        frontend: [
          '단계별 입력 폼',
          '입력 데이터 저장',
          '사업계획서 생성 및 표시',
        ],
        backend: [
          {
            api: 'POST /api/v1/business-plan/generate',
            description: 'AI 사업계획서 생성, 사용자 ID 포함',
            status: '✅',
          },
        ],
      },
    ],
  },
  4: {
    title: '시나리오 4: 사전등록 후 회원가입 및 데모 체험',
    description: '랜딩페이지에서 사전등록 프로모션에 참여하여 할인코드를 받은 후, 회원가입 시 할인코드를 적용하여 가입하고 데모를 체험하는 시나리오',
    icon: Gift,
    color: 'from-orange-500 to-red-500',
    steps: [
      {
        title: '랜딩페이지',
        route: '/',
        frontend: [
          '프로모션 배너 표시',
          '카운트다운 타이머',
          '사전등록 모달 오픈',
          'GA4 이벤트: pre_registration_modal_open',
        ],
        backend: [
          { description: 'API 호출 없음' },
        ],
      },
      {
        title: '사전등록 모달',
        route: '/modals/pre-registration',
        frontend: [
          '이메일, 이름, 관심사 입력 폼',
          '마케팅 동의 체크박스',
          'POST /api/v1/pre-registrations 호출',
          '성공 시 할인코드 표시 및 저장',
          'GA4 이벤트: pre_registration_complete',
        ],
        backend: [
          {
            api: 'POST /api/v1/pre-registrations',
            description: '사전등록 정보 저장, 할인코드 생성, 할인율 반환',
            status: '✅',
          },
        ],
      },
      {
        title: '회원가입',
        route: '/signup',
        frontend: [
          '회원가입 폼 표시',
          '할인코드 자동 입력',
          '할인율 표시',
          'POST /api/v1/auth/signup 호출',
          'GA4 이벤트: signup_with_promo_complete',
        ],
        backend: [
          {
            api: 'POST /api/v1/auth/signup',
            description: '프로모션 코드 검증, 할인 적용, 사용자 및 구독 생성, JWT 토큰 발급',
            status: '✅',
          },
        ],
      },
      {
        title: '이메일 인증',
        route: '/verify-email',
        frontend: [
          '이메일 인증 대기 UI',
          '재발송 버튼',
          '인증 링크 클릭 시 처리',
        ],
        backend: [
          {
            api: 'GET /api/v1/auth/verify-email',
            description: '토큰 검증, 이메일 인증 상태 업데이트',
            status: '✅',
          },
        ],
      },
      {
        title: '작성 데모 시작',
        route: '/writing-demo',
        frontend: [
          '템플릿 선택 UI',
          '프로젝트 생성',
          '/wizard/1로 이동',
        ],
        backend: [
          {
            api: 'GET /api/v1/projects/templates',
            description: '템플릿 목록 조회 (구현 여부 불명)',
          },
        ],
      },
      {
        title: '마법사 단계 및 사업계획서 생성',
        route: '/wizard/1~6 → /business-plan',
        frontend: [
          '단계별 입력 폼',
          '입력 데이터 저장',
          '사업계획서 생성 및 표시',
        ],
        backend: [
          {
            api: 'POST /api/v1/business-plan/generate',
            description: 'AI 사업계획서 생성',
            status: '✅',
          },
        ],
      },
    ],
  },
  5: {
    title: '시나리오 5: 기존 사용자 로그인 후 데모 체험',
    description: '랜딩페이지에서 기존 사용자가 이메일/비밀번호 또는 소셜 로그인을 통해 로그인한 후 데모를 체험하는 시나리오',
    icon: LogIn,
    color: 'from-indigo-500 to-blue-500',
    steps: [
      {
        title: '랜딩페이지',
        route: '/',
        frontend: [
          '헤더의 "로그인" 버튼 클릭',
          '또는 데모 체험 중 로그인 요구',
        ],
        backend: [
          { description: 'API 호출 없음' },
        ],
      },
      {
        title: '로그인',
        route: '/login',
        frontend: [
          '이메일/비밀번호 로그인 폼',
          '또는 소셜 로그인 버튼',
          'POST /api/v1/auth/login 호출',
          '또는 POST /api/v1/auth/social/{provider} 호출',
          '토큰 저장',
          'GA4 이벤트: login_complete',
          'redirect 파라미터 또는 /writing-demo로 이동',
        ],
        backend: [
          {
            api: 'POST /api/v1/auth/login',
            description: '이메일/비밀번호 검증, 사용자 조회, JWT 토큰 발급',
            status: '✅',
          },
          {
            api: 'POST /api/v1/auth/social/{provider}',
            description: '소셜 토큰 검증 (Mock), 사용자 조회, JWT 토큰 발급',
            status: '⚠️',
          },
        ],
      },
      {
        title: '작성 데모 시작',
        route: '/writing-demo',
        frontend: [
          '템플릿 선택 UI',
          '프로젝트 생성',
          '/wizard/1로 이동',
        ],
        backend: [
          {
            api: 'GET /api/v1/projects/templates',
            description: '템플릿 목록 조회 (구현 여부 불명)',
          },
        ],
      },
      {
        title: '마법사 단계',
        route: '/wizard/1~6',
        frontend: [
          '단계별 입력 폼',
          '입력 데이터 저장',
          '6단계 완료 후 생성 버튼',
        ],
        backend: [
          {
            api: 'PUT /api/v1/projects/{projectId}/wizard',
            description: 'Wizard 데이터 저장 (구현 여부 불명)',
          },
        ],
      },
      {
        title: '사업계획서 생성',
        route: '/business-plan',
        frontend: [
          '생성된 사업계획서 표시',
          '섹션별 재생성',
          '내보내기 기능',
        ],
        backend: [
          {
            api: 'POST /api/v1/business-plan/generate',
            description: 'AI 사업계획서 생성, 사용자 ID 포함',
            status: '✅',
          },
        ],
      },
    ],
  },
};
