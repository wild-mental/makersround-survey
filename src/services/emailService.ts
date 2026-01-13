import emailjs from '@emailjs/browser';
import type { ScenarioData } from '@/app/data/scenarios';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const RECIPIENT_EMAIL = import.meta.env.VITE_SURVEY_RECIPIENT_EMAIL || 'noreply@makersround.world';

export interface SurveySubmissionData {
  scenarioId: number;
  scenarioTitle: string;
  responses: Record<string, unknown>;
  submittedAt: string;
}

function formatResponsesForEmail(responses: Record<string, unknown>): string {
  const entries = Object.entries(responses);
  
  return entries
    .map(([key, value]) => {
      const formattedValue = Array.isArray(value) 
        ? value.join(', ') 
        : String(value);
      return `• ${key}: ${formattedValue}`;
    })
    .join('\n');
}

function createEmailContent(data: SurveySubmissionData): Record<string, string> {
  const { scenarioId, scenarioTitle, responses, submittedAt } = data;
  
  const respondentName = responses['respondent_name'] as string || '익명';
  const respondentEmail = responses['respondent_email'] as string || '미제공';
  const respondentPhone = responses['respondent_phone'] as string || '미제공';
  
  const formattedResponses = formatResponsesForEmail(responses);
  
  return {
    to_email: RECIPIENT_EMAIL,
    from_name: respondentName,
    reply_to: respondentEmail,
    subject: `[Makers Round 설문] ${scenarioTitle} - ${respondentName}`,
    scenario_id: String(scenarioId),
    scenario_title: scenarioTitle,
    respondent_name: respondentName,
    respondent_email: respondentEmail,
    respondent_phone: respondentPhone,
    submitted_at: submittedAt,
    survey_responses: formattedResponses,
    message: `
===== 설문 응답 결과 =====

▶ 시나리오: ${scenarioTitle}
▶ 응답자: ${respondentName}
▶ 이메일: ${respondentEmail}
▶ 연락처: ${respondentPhone}
▶ 제출 시각: ${submittedAt}

----- 응답 내용 -----
${formattedResponses}
    `.trim(),
  };
}

export interface EmailSendResult {
  success: boolean;
  message: string;
  error?: unknown;
}

export async function sendSurveyEmail(
  scenario: ScenarioData,
  responses: Record<string, unknown>
): Promise<EmailSendResult> {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    console.warn('EmailJS configuration is incomplete. Check environment variables.');
    return {
      success: false,
      message: 'EmailJS 설정이 완료되지 않았습니다. 관리자에게 문의해주세요.',
    };
  }

  const submissionData: SurveySubmissionData = {
    scenarioId: Object.keys(responses).length > 0 ? 1 : 0,
    scenarioTitle: scenario.title,
    responses,
    submittedAt: new Date().toLocaleString('ko-KR', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
  };

  const emailParams = createEmailContent(submissionData);

  try {
    const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, emailParams, PUBLIC_KEY);
    
    if (result.status === 200) {
      return {
        success: true,
        message: '설문이 성공적으로 전송되었습니다.',
      };
    }
    
    return {
      success: false,
      message: '이메일 전송에 실패했습니다. 다시 시도해주세요.',
    };
  } catch (error) {
    console.error('EmailJS send error:', error);
    return {
      success: false,
      message: '이메일 전송 중 오류가 발생했습니다.',
      error,
    };
  }
}

export function saveToLocalStorage(data: SurveySubmissionData): void {
  const key = `survey_backup_${Date.now()}`;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

export function getPendingSurveys(): SurveySubmissionData[] {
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
  
  return surveys;
}

export function clearPendingSurvey(timestamp: number): void {
  const key = `survey_backup_${timestamp}`;
  localStorage.removeItem(key);
}
