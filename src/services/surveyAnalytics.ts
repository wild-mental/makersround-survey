import type { SurveySubmissionData } from './emailService';

export interface ScenarioStats {
  scenarioId: number;
  scenarioTitle: string;
  responseCount: number;
  averageRatings: Record<string, number>;
  lastSubmission: string | null;
}

export interface OverallStats {
  totalResponses: number;
  scenarioBreakdown: { name: string; count: number; color: string }[];
  ratingDistribution: { rating: number; count: number }[];
  recentSubmissions: SurveySubmissionData[];
}

const SCENARIO_COLORS: Record<number, string> = {
  1: '#3b82f6',
  2: '#8b5cf6',
  3: '#10b981',
  4: '#f97316',
  5: '#6366f1',
};

const SCENARIO_TITLES: Record<number, string> = {
  1: '무료 데모 체험',
  2: '유료 요금제 가입',
  3: '소셜 로그인',
  4: '사전등록 프로모션',
  5: '기존 사용자 로그인',
};

export function getAllSavedSurveys(): SurveySubmissionData[] {
  const surveys: SurveySubmissionData[] = [];
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith('survey_backup_')) {
      try {
        const data = localStorage.getItem(key);
        if (data) {
          surveys.push(JSON.parse(data));
        }
      } catch {
        continue;
      }
    }
  }
  
  return surveys.sort((a, b) => 
    new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  );
}

export function calculateOverallStats(): OverallStats {
  const surveys = getAllSavedSurveys();
  
  const scenarioCounts: Record<number, number> = {};
  const ratingCounts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  
  for (const survey of surveys) {
    const scenarioId = survey.scenarioId || 1;
    scenarioCounts[scenarioId] = (scenarioCounts[scenarioId] || 0) + 1;
    
    for (const [key, value] of Object.entries(survey.responses)) {
      if (key.includes('satisfaction') || key.includes('rating') || key.includes('recommendation')) {
        const rating = typeof value === 'number' ? value : parseInt(String(value), 10);
        if (rating >= 1 && rating <= 5) {
          ratingCounts[rating]++;
        }
      }
    }
  }
  
  const scenarioBreakdown = Object.entries(scenarioCounts).map(([id, count]) => ({
    name: SCENARIO_TITLES[Number(id)] || `시나리오 ${id}`,
    count,
    color: SCENARIO_COLORS[Number(id)] || '#64748b',
  }));
  
  const ratingDistribution = Object.entries(ratingCounts).map(([rating, count]) => ({
    rating: Number(rating),
    count,
  }));
  
  return {
    totalResponses: surveys.length,
    scenarioBreakdown,
    ratingDistribution,
    recentSubmissions: surveys.slice(0, 10),
  };
}

export function getScenarioStats(scenarioId: number): ScenarioStats {
  const surveys = getAllSavedSurveys().filter(s => s.scenarioId === scenarioId);
  
  const ratingKeys: string[] = [];
  const ratingTotals: Record<string, number> = {};
  const ratingCounts: Record<string, number> = {};
  
  for (const survey of surveys) {
    for (const [key, value] of Object.entries(survey.responses)) {
      if (key.includes('satisfaction') || key.includes('rating') || key.includes('recommendation')) {
        const rating = typeof value === 'number' ? value : parseInt(String(value), 10);
        if (rating >= 1 && rating <= 5) {
          if (!ratingKeys.includes(key)) {
            ratingKeys.push(key);
          }
          ratingTotals[key] = (ratingTotals[key] || 0) + rating;
          ratingCounts[key] = (ratingCounts[key] || 0) + 1;
        }
      }
    }
  }
  
  const averageRatings: Record<string, number> = {};
  for (const key of ratingKeys) {
    averageRatings[key] = ratingTotals[key] / ratingCounts[key];
  }
  
  return {
    scenarioId,
    scenarioTitle: SCENARIO_TITLES[scenarioId] || `시나리오 ${scenarioId}`,
    responseCount: surveys.length,
    averageRatings,
    lastSubmission: surveys[0]?.submittedAt || null,
  };
}

export function getTextResponses(questionIdPattern: string): string[] {
  const surveys = getAllSavedSurveys();
  const responses: string[] = [];
  
  for (const survey of surveys) {
    for (const [key, value] of Object.entries(survey.responses)) {
      if (key.includes(questionIdPattern) && typeof value === 'string' && value.trim()) {
        responses.push(value.trim());
      }
    }
  }
  
  return responses;
}

export function clearAllSurveys(): void {
  const keysToRemove: string[] = [];
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith('survey_backup_')) {
      keysToRemove.push(key);
    }
  }
  
  for (const key of keysToRemove) {
    localStorage.removeItem(key);
  }
}

export function addDemoData(): void {
  const demoSurveys: SurveySubmissionData[] = [
    {
      scenarioId: 1,
      scenarioTitle: '시나리오 1: 무료 데모 체험',
      submittedAt: new Date(Date.now() - 86400000).toISOString(),
      responses: {
        respondent_name: '김철수',
        respondent_email: 'kim@example.com',
        s1_landing_satisfaction: 5,
        s1_demo_satisfaction: 4,
        s1_wizard_satisfaction: 4,
        s1_plan_satisfaction: 5,
        s1_overall_satisfaction: 5,
        s1_recommendation: 5,
        s1_most_satisfied: '사업계획서 생성 품질이 매우 좋았습니다.',
        s1_most_dissatisfied: '로딩 시간이 조금 길었어요.',
      },
    },
    {
      scenarioId: 1,
      scenarioTitle: '시나리오 1: 무료 데모 체험',
      submittedAt: new Date(Date.now() - 172800000).toISOString(),
      responses: {
        respondent_name: '이영희',
        respondent_email: 'lee@example.com',
        s1_landing_satisfaction: 4,
        s1_demo_satisfaction: 5,
        s1_wizard_satisfaction: 3,
        s1_plan_satisfaction: 4,
        s1_overall_satisfaction: 4,
        s1_recommendation: 4,
        s1_most_satisfied: 'UI가 직관적이고 사용하기 쉬웠습니다.',
        s1_most_dissatisfied: '단계가 너무 많은 것 같아요.',
      },
    },
    {
      scenarioId: 2,
      scenarioTitle: '시나리오 2: 유료 요금제 회원가입 후 데모 체험',
      submittedAt: new Date(Date.now() - 259200000).toISOString(),
      responses: {
        respondent_name: '박민수',
        respondent_email: 'park@example.com',
        s2_landing_satisfaction: 5,
        s2_signup_satisfaction: 4,
        s2_verification_satisfaction: 3,
        s2_overall_satisfaction: 4,
        s2_recommendation: 4,
        s2_most_satisfied: '요금제 비교가 명확했습니다.',
        s2_most_dissatisfied: '이메일 인증이 번거로웠어요.',
      },
    },
    {
      scenarioId: 3,
      scenarioTitle: '시나리오 3: 소셜 로그인 후 데모 체험',
      submittedAt: new Date(Date.now() - 345600000).toISOString(),
      responses: {
        respondent_name: '최지은',
        respondent_email: 'choi@example.com',
        s3_landing_satisfaction: 4,
        s3_login_satisfaction: 5,
        s3_overall_satisfaction: 5,
        s3_recommendation: 5,
        s3_most_satisfied: '구글 로그인이 매우 편리했습니다.',
      },
    },
    {
      scenarioId: 4,
      scenarioTitle: '시나리오 4: 사전등록 후 회원가입 및 데모 체험',
      submittedAt: new Date(Date.now() - 432000000).toISOString(),
      responses: {
        respondent_name: '정현우',
        respondent_email: 'jung@example.com',
        s4_landing_satisfaction: 4,
        s4_prereg_satisfaction: 5,
        s4_signup_satisfaction: 4,
        s4_overall_satisfaction: 4,
        s4_recommendation: 5,
        s4_most_satisfied: '할인 코드가 자동으로 적용되어 편리했습니다.',
      },
    },
  ];
  
  for (const survey of demoSurveys) {
    const key = `survey_backup_${Date.now() + Math.random() * 1000}`;
    localStorage.setItem(key, JSON.stringify(survey));
  }
}
