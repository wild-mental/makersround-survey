import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Send, CheckCircle2 } from 'lucide-react';
import { scenarioData } from '../data/scenarios';
import { surveyQuestions } from '../data/surveyQuestions';
import { RespondentInfo } from './survey/RespondentInfo';
import { QuestionSection } from './survey/QuestionSection';

interface SurveyFormProps {
  scenarioId: number;
  onBack: () => void;
}

export function SurveyForm({ scenarioId, onBack }: SurveyFormProps) {
  const scenario = scenarioData[scenarioId];
  const questions = surveyQuestions[scenarioId];
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!scenario || !questions) {
    return <div>시나리오를 찾을 수 없습니다.</div>;
  }

  const handleResponseChange = (questionId: string, value: any) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleSubmit = () => {
    console.log('Survey Responses:', responses);
    setIsSubmitted(true);
    // 여기에 실제 제출 로직 추가 (API 호출 등)
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-lg p-12 text-center"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
          <CheckCircle2 className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">
          설문이 제출되었습니다!
        </h2>
        <p className="text-lg text-slate-600 mb-8">
          소중한 의견 감사드립니다. 서비스 개선에 큰 도움이 됩니다.
        </p>
        <button
          onClick={onBack}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          다른 시나리오 응답하기
        </button>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>시나리오 선택으로 돌아가기</span>
      </button>

      {/* Scenario Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-8"
      >
        <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${scenario.color} mb-4`}>
          <scenario.icon className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-3">
          {scenario.title}
        </h2>
        <p className="text-lg text-slate-600">
          {scenario.description}
        </p>
      </motion.div>

      {/* Respondent Info */}
      <RespondentInfo 
        responses={responses}
        onChange={handleResponseChange}
      />

      {/* Survey Questions */}
      <div className="space-y-6">
        {questions.sections.map((section, index) => (
          <QuestionSection
            key={index}
            section={section}
            sectionIndex={index}
            responses={responses}
            onChange={handleResponseChange}
          />
        ))}
      </div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl shadow-lg p-8"
      >
        <div className="text-center">
          <p className="text-slate-600 mb-6">
            모든 질문에 응답하셨나요? 아래 버튼을 클릭하여 설문을 제출해주세요.
          </p>
          <button
            onClick={handleSubmit}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
          >
            <Send className="w-5 h-5" />
            <span className="text-lg font-semibold">설문 제출하기</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
