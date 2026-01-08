export interface QuestionOption {
  value: string;
  label: string;
}

export interface SurveyQuestion {
  id: string;
  text: string;
  type: 'rating' | 'radio' | 'checkbox' | 'text' | 'textarea';
  required?: boolean;
  options?: QuestionOption[];
  placeholder?: string;
  ratingLabels?: [string, string]; // [min label, max label]
}

export interface SurveySection {
  title: string;
  subtitle?: string;
  route?: string; // 페이지 경로 추가
  questions: SurveyQuestion[];
}

export interface SurveySections {
  sections: SurveySection[];
}

export const surveyQuestions: Record<number, SurveySections> = {
  // 시나리오 1: 무료 데모 체험
  1: {
    sections: [
      {
        title: '1. 랜딩페이지 경험',
        subtitle: '경로: /',
        route: '/',
        questions: [
          {
            id: 's1_landing_satisfaction',
            text: '랜딩페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's1_landing_button_findability',
            text: '무료 데모 버튼을 쉽게 찾을 수 있었나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 쉬웠음' },
              { value: '4', label: '쉬웠음' },
              { value: '3', label: '보통' },
              { value: '2', label: '어려웠음' },
              { value: '1', label: '매우 어려웠음' },
            ],
          },
          {
            id: 's1_landing_info_helpful',
            text: '랜딩페이지의 정보가 서비스를 이해하는 데 도움이 되었나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 도움됨' },
              { value: '4', label: '도움됨' },
              { value: '3', label: '보통' },
              { value: '2', label: '도움 안됨' },
              { value: '1', label: '전혀 도움 안됨' },
            ],
          },
          {
            id: 's1_landing_improvements',
            text: '랜딩페이지에서 개선이 필요한 부분이 있다면 무엇인가요? (복수 선택 가능)',
            type: 'checkbox',
            options: [
              { value: 'design', label: '디자인/레이아웃' },
              { value: 'info_delivery', label: '정보 전달 방식' },
              { value: 'button_position', label: '버튼 위치/명확성' },
              { value: 'loading_speed', label: '로딩 속도' },
              { value: 'other', label: '기타' },
            ],
          },
          {
            id: 's1_landing_feedback',
            text: '랜딩페이지에 대한 자유 의견을 작성해주세요',
            type: 'textarea',
            placeholder: '개선사항이나 좋았던 점 등을 자유롭게 작성해주세요',
          },
        ],
      },
      {
        title: '2. 작성 데모 시작 페이지 경험',
        subtitle: '경로: /writing-demo',
        route: '/writing-demo',
        questions: [
          {
            id: 's1_demo_satisfaction',
            text: '작성 데모 시작 페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's1_demo_template_clarity',
            text: '템플릿 선택이 명확하고 이해하기 쉬웠나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 쉬웠음' },
              { value: '4', label: '쉬웠음' },
              { value: '3', label: '보통' },
              { value: '2', label: '어려웠음' },
              { value: '1', label: '매우 어려웠음' },
            ],
          },
          {
            id: 's1_demo_template_description',
            text: '템플릿 설명이 충분했나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 충분함' },
              { value: '4', label: '충분함' },
              { value: '3', label: '보통' },
              { value: '2', label: '부족함' },
              { value: '1', label: '매우 부족함' },
            ],
          },
          {
            id: 's1_demo_template_selected',
            text: '어떤 템플릿을 선택하셨나요?',
            type: 'radio',
            options: [
              { value: 'pre_startup', label: '예비창업패키지' },
              { value: 'early_startup', label: '초기창업패키지' },
              { value: 'policy_fund', label: '정책자금지원' },
              { value: 'other', label: '기타' },
            ],
          },
          {
            id: 's1_demo_feedback',
            text: '작성 데모 시작 페이지에 대한 자유 의견을 작성해주세요',
            type: 'textarea',
          },
        ],
      },
      {
        title: '3. 마법사 단계 경험',
        subtitle: '경로: /wizard/1~6',
        route: '/wizard/1~6',
        questions: [
          {
            id: 's1_wizard_satisfaction',
            text: '마법사 단계에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's1_wizard_progress_clarity',
            text: '단계별 진행이 명확하게 표시되었나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 명확함' },
              { value: '4', label: '명확함' },
              { value: '3', label: '보통' },
              { value: '2', label: '불명확함' },
              { value: '1', label: '매우 불명확함' },
            ],
          },
          {
            id: 's1_wizard_questions_clarity',
            text: '각 단계의 질문이 이해하기 쉬웠나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 쉬웠음' },
              { value: '4', label: '쉬웠음' },
              { value: '3', label: '보통' },
              { value: '2', label: '어려웠음' },
              { value: '1', label: '매우 어려웠음' },
            ],
          },
          {
            id: 's1_wizard_difficult_steps',
            text: '어느 단계에서 가장 어려움을 느끼셨나요? (복수 선택 가능)',
            type: 'checkbox',
            options: [
              { value: 'step1', label: '1단계: 아이디어 개요' },
              { value: 'step2', label: '2단계: 문제 인식' },
              { value: 'step3', label: '3단계: 실현 가능성' },
              { value: 'step4', label: '4단계: 성장 전략' },
              { value: 'step5', label: '5단계: 팀 구성' },
              { value: 'step6', label: '6단계: 재무 계획' },
              { value: 'none', label: '모두 쉬웠음' },
            ],
          },
          {
            id: 's1_wizard_navigation',
            text: '이전 단계로 돌아가기가 편리했나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 편리함' },
              { value: '4', label: '편리함' },
              { value: '3', label: '보통' },
              { value: '2', label: '불편함' },
              { value: '1', label: '매우 불편함' },
            ],
          },
          {
            id: 's1_wizard_feedback',
            text: '마법사 단계에 대한 자유 의견을 작성해주세요',
            type: 'textarea',
          },
        ],
      },
      {
        title: '4. 사업계획서 생성 페이지 경험',
        subtitle: '경로: /business-plan',
        route: '/business-plan',
        questions: [
          {
            id: 's1_plan_satisfaction',
            text: '사업계획서 생성 페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's1_plan_quality',
            text: '생성된 사업계획서의 품질에 만족하시나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 만족' },
              { value: '4', label: '만족' },
              { value: '3', label: '보통' },
              { value: '2', label: '불만족' },
              { value: '1', label: '매우 불만족' },
            ],
          },
          {
            id: 's1_plan_generation_time',
            text: '생성 시간이 적절했나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 빠름' },
              { value: '4', label: '빠름' },
              { value: '3', label: '적절함' },
              { value: '2', label: '느림' },
              { value: '1', label: '매우 느림' },
            ],
          },
          {
            id: 's1_plan_export',
            text: '내보내기 기능을 사용하셨나요?',
            type: 'radio',
            options: [
              { value: 'used', label: '사용함' },
              { value: 'not_used', label: '사용하지 않음' },
            ],
          },
          {
            id: 's1_plan_feedback',
            text: '사업계획서 생성 페이지에 대한 자유 의견을 작성해주세요',
            type: 'textarea',
          },
        ],
      },
      {
        title: '5. 종합 개선 의견',
        questions: [
          {
            id: 's1_overall_satisfaction',
            text: '전체적인 사용 경험에 대한 만족도는?',
            type: 'rating',
            required: true,
            ratingLabels: ['매우 불만족', '매우 만족'],
          },
          {
            id: 's1_recommendation',
            text: '서비스를 다른 사람에게 추천하시겠나요?',
            type: 'rating',
            required: true,
            ratingLabels: ['전혀 추천 안함', '적극 추천'],
          },
          {
            id: 's1_most_satisfied',
            text: '가장 만족스러웠던 부분은 무엇인가요?',
            type: 'textarea',
            required: true,
          },
          {
            id: 's1_most_dissatisfied',
            text: '가장 불만족스러웠던 부분은 무엇인가요?',
            type: 'textarea',
            required: true,
          },
          {
            id: 's1_other_comments',
            text: '기타 의견이나 제안사항이 있으시면 자유롭게 작성해주세요',
            type: 'textarea',
          },
        ],
      },
    ],
  },

  // 시나리오 2: 유료 요금제 회원가입 후 데모 체험
  2: {
    sections: [
      {
        title: '1. 랜딩페이지 경험',
        subtitle: '경로: /',
        route: '/',
        questions: [
          {
            id: 's2_landing_satisfaction',
            text: '랜딩페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's2_pricing_clarity',
            text: '요금제 비교 정보가 명확했나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 명확함' },
              { value: '4', label: '명확함' },
              { value: '3', label: '보통' },
              { value: '2', label: '불명확함' },
              { value: '1', label: '매우 불명확함' },
            ],
          },
          {
            id: 's2_selected_plan',
            text: '어떤 요금제를 선택하셨나요?',
            type: 'radio',
            required: true,
            options: [
              { value: 'free', label: '기본 (무료)' },
              { value: 'plus', label: '플러스' },
              { value: 'pro', label: '프로' },
              { value: 'premium', label: '프리미엄' },
            ],
          },
        ],
      },
      {
        title: '2. 회원가입 페이지 경험',
        subtitle: '경로: /signup',
        route: '/signup',
        questions: [
          {
            id: 's2_signup_satisfaction',
            text: '회원가입 페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's2_signup_form_clarity',
            text: '회원가입 폼이 이해하기 쉬웠나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 쉬웠음' },
              { value: '4', label: '쉬웠음' },
              { value: '3', label: '보통' },
              { value: '2', label: '어려웠음' },
              { value: '1', label: '매우 어려웠음' },
            ],
          },
        ],
      },
      {
        title: '3. 이메일 인증 페이지 경험',
        subtitle: '경로: /verify-email',
        route: '/verify-email',
        questions: [
          {
            id: 's2_verification_satisfaction',
            text: '이메일 인증 페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's2_verification_clarity',
            text: '이메일 인증 절차가 명확했나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 명확함' },
              { value: '4', label: '명확함' },
              { value: '3', label: '보통' },
              { value: '2', label: '불명확함' },
              { value: '1', label: '매우 불명확함' },
            ],
          },
        ],
      },
      {
        title: '4. 종합 개선 의견',
        questions: [
          {
            id: 's2_overall_satisfaction',
            text: '전체적인 사용 경험에 대한 만족도는?',
            type: 'rating',
            required: true,
          },
          {
            id: 's2_recommendation',
            text: '서비스를 다른 사람에게 추천하시겠나요?',
            type: 'rating',
            required: true,
          },
          {
            id: 's2_most_satisfied',
            text: '가장 만족스러웠던 부분은 무엇인가요?',
            type: 'textarea',
            required: true,
          },
          {
            id: 's2_most_dissatisfied',
            text: '가장 불만족스러웠던 부분은 무엇인가요?',
            type: 'textarea',
            required: true,
          },
        ],
      },
    ],
  },

  // 시나리오 3: 소셜 로그인 후 데모 체험
  3: {
    sections: [
      {
        title: '1. 랜딩페이지 경험',
        route: '/',
        questions: [
          {
            id: 's3_landing_satisfaction',
            text: '랜딩페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
        ],
      },
      {
        title: '2. 로그인 페이지 경험',
        subtitle: '경로: /login',
        route: '/login',
        questions: [
          {
            id: 's3_login_satisfaction',
            text: '로그인 페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's3_social_button_findability',
            text: '소셜 로그인 버튼을 쉽게 찾을 수 있었나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 쉬웠음' },
              { value: '4', label: '쉬웠음' },
              { value: '3', label: '보통' },
              { value: '2', label: '어려웠음' },
              { value: '1', label: '매우 어려웠음' },
            ],
          },
          {
            id: 's3_social_provider',
            text: '어떤 소셜 로그인을 사용하셨나요?',
            type: 'radio',
            required: true,
            options: [
              { value: 'google', label: 'Google' },
              { value: 'kakao', label: 'Kakao' },
              { value: 'naver', label: 'Naver' },
              { value: 'email', label: '이메일/비밀번호' },
            ],
          },
        ],
      },
      {
        title: '3. 종합 개선 의견',
        questions: [
          {
            id: 's3_overall_satisfaction',
            text: '전체적인 사용 경험에 대한 만족도는?',
            type: 'rating',
            required: true,
          },
          {
            id: 's3_recommendation',
            text: '서비스를 다른 사람에게 추천하시겠나요?',
            type: 'rating',
            required: true,
          },
          {
            id: 's3_most_satisfied',
            text: '가장 만족스러웠던 부분은 무엇인가요?',
            type: 'textarea',
            required: true,
          },
        ],
      },
    ],
  },

  // 시나리오 4: 사전등록 후 회원가입 및 데모 체험
  4: {
    sections: [
      {
        title: '1. 랜딩페이지 및 프로모션',
        route: '/',
        questions: [
          {
            id: 's4_landing_satisfaction',
            text: '랜딩페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's4_promo_banner_visibility',
            text: '프로모션 배너가 눈에 잘 띄었나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 잘 띔' },
              { value: '4', label: '잘 띔' },
              { value: '3', label: '보통' },
              { value: '2', label: '잘 안 띔' },
              { value: '1', label: '전혀 안 띔' },
            ],
          },
        ],
      },
      {
        title: '2. 사전등록 모달 경험',
        route: '/modals/pre-registration',
        questions: [
          {
            id: 's4_prereg_satisfaction',
            text: '사전등록 모달에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's4_code_issuance',
            text: '할인코드 발급 과정이 명확했나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 명확함' },
              { value: '4', label: '명확함' },
              { value: '3', label: '보통' },
              { value: '2', label: '불명확함' },
              { value: '1', label: '매우 불명확함' },
            ],
          },
        ],
      },
      {
        title: '3. 회원가입 및 할인코드 적용',
        route: '/signup',
        questions: [
          {
            id: 's4_signup_satisfaction',
            text: '회원가입 페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's4_code_auto_apply',
            text: '사전등록 할인코드가 자동으로 적용되었나요?',
            type: 'radio',
            required: true,
            options: [
              { value: 'auto', label: '자동 적용됨' },
              { value: 'manual', label: '수동 입력 필요했음' },
              { value: 'not_applied', label: '적용되지 않음' },
            ],
          },
        ],
      },
      {
        title: '4. 종합 개선 의견',
        questions: [
          {
            id: 's4_overall_satisfaction',
            text: '전체적인 사용 경험에 대한 만족도는?',
            type: 'rating',
            required: true,
          },
          {
            id: 's4_recommendation',
            text: '서비스를 다른 사람에게 추천하시겠나요?',
            type: 'rating',
            required: true,
          },
          {
            id: 's4_most_satisfied',
            text: '가장 만족스러웠던 부분은 무엇인가요?',
            type: 'textarea',
            required: true,
          },
        ],
      },
    ],
  },

  // 시나리오 5: 기존 사용자 로그인 후 데모 체험
  5: {
    sections: [
      {
        title: '1. 랜딩페이지 경험',
        route: '/',
        questions: [
          {
            id: 's5_landing_satisfaction',
            text: '랜딩페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
        ],
      },
      {
        title: '2. 로그인 페이지 경험',
        subtitle: '경로: /login',
        route: '/login',
        questions: [
          {
            id: 's5_login_satisfaction',
            text: '로그인 페이지에 대한 전체적인 만족도를 평가해주세요',
            type: 'rating',
            required: true,
          },
          {
            id: 's5_login_method_clarity',
            text: '로그인 방법 선택이 명확했나요?',
            type: 'radio',
            required: true,
            options: [
              { value: '5', label: '매우 명확함' },
              { value: '4', label: '명확함' },
              { value: '3', label: '보통' },
              { value: '2', label: '불명확함' },
              { value: '1', label: '매우 불명확함' },
            ],
          },
          {
            id: 's5_login_method',
            text: '어떤 로그인 방법을 사용하셨나요?',
            type: 'radio',
            required: true,
            options: [
              { value: 'email', label: '이메일/비밀번호' },
              { value: 'google', label: 'Google 소셜 로그인' },
              { value: 'kakao', label: 'Kakao 소셜 로그인' },
              { value: 'naver', label: 'Naver 소셜 로그인' },
            ],
          },
        ],
      },
      {
        title: '3. 종합 개선 의견',
        questions: [
          {
            id: 's5_overall_satisfaction',
            text: '전체적인 사용 경험에 대한 만족도는?',
            type: 'rating',
            required: true,
          },
          {
            id: 's5_recommendation',
            text: '서비스를 다른 사람에게 추천하시겠나요?',
            type: 'rating',
            required: true,
          },
          {
            id: 's5_most_satisfied',
            text: '가장 만족스러웠던 부분은 무엇인가요?',
            type: 'textarea',
            required: true,
          },
          {
            id: 's5_most_dissatisfied',
            text: '가장 불만족스러웠던 부분은 무엇인가요?',
            type: 'textarea',
            required: true,
          },
        ],
      },
    ],
  },
};
