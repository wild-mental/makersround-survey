import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Send, CheckCircle2, Loader2, AlertCircle, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { scenarioData } from '../data/scenarios';
import { surveyQuestions } from '../data/surveyQuestions';
import { RespondentInfo } from './survey/RespondentInfo';
import { QuestionSection } from './survey/QuestionSection';
import { sendSurveyEmail, saveToLocalStorage } from '@/services/emailService';

interface SurveyFormProps {
  scenarioId: number;
  onBack: () => void;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function SurveyForm({ scenarioId, onBack }: SurveyFormProps) {
  const scenario = scenarioData[scenarioId];
  const questions = surveyQuestions[scenarioId];
  const [responses, setResponses] = useState<Record<string, unknown>>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  if (!scenario || !questions) {
    return <div>시나리오를 찾을 수 없습니다.</div>;
  }

  const handleResponseChange = (questionId: string, value: unknown) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const validateRequiredFields = (): { isValid: boolean; missingFields: string[] } => {
    const missingFields: string[] = [];
    
    if (!responses['respondent_name']) {
      missingFields.push('이름');
    }
    if (!responses['respondent_email']) {
      missingFields.push('이메일');
    }
    
    for (const section of questions.sections) {
      for (const question of section.questions) {
        if (question.required && !responses[question.id]) {
          missingFields.push(question.text.slice(0, 30) + '...');
        }
      }
    }
    
    return {
      isValid: missingFields.length === 0,
      missingFields,
    };
  };

  const handleSubmit = async () => {
    const validation = validateRequiredFields();
    
    if (!validation.isValid) {
      toast.error('필수 항목을 입력해주세요', {
        description: `누락된 항목: ${validation.missingFields.slice(0, 3).join(', ')}${validation.missingFields.length > 3 ? ` 외 ${validation.missingFields.length - 3}개` : ''}`,
      });
      return;
    }

    setSubmitStatus('submitting');
    setErrorMessage('');

    const result = await sendSurveyEmail(scenario, responses);

    if (result.success) {
      setSubmitStatus('success');
      toast.success('설문이 성공적으로 전송되었습니다!', {
        description: '소중한 의견 감사드립니다.',
      });
    } else {
      setSubmitStatus('error');
      setErrorMessage(result.message);
      
      saveToLocalStorage({
        scenarioId,
        scenarioTitle: scenario.title,
        responses,
        submittedAt: new Date().toISOString(),
      });
      
      toast.error('이메일 전송에 실패했습니다', {
        description: '응답이 로컬에 저장되었습니다. 다시 시도해주세요.',
      });
    }
  };

  const handleRetry = () => {
    setSubmitStatus('idle');
    setErrorMessage('');
  };

  if (submitStatus === 'success') {
    return (
      <div className="relative flex items-center justify-center min-h-[500px] w-full max-w-2xl mx-auto">
        {/* Confetti particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{ 
              opacity: [0, 1, 0], 
              scale: [0, 1.2, 0],
              x: (Math.random() - 0.5) * 400,
              y: (Math.random() - 0.5) * 400,
              rotate: Math.random() * 720
            }}
            transition={{ duration: 1.5, delay: 0.1, ease: "easeOut" }}
            className={`absolute w-3 h-3 rounded-full ${
              ['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-purple-400', 'bg-pink-400'][i % 6]
            }`}
          />
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", duration: 0.8, bounce: 0.3 }}
          className="relative bg-white/90 backdrop-blur-2xl rounded-3xl shadow-2xl p-12 text-center border border-white/50 w-full overflow-hidden"
        >
          {/* Decorative gradients */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500" />
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-green-100 rounded-full blur-3xl opacity-50" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-blue-100 rounded-full blur-3xl opacity-50" />
          
          <motion.div 
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-green-50 to-emerald-50 mb-8 shadow-inner ring-1 ring-green-100"
          >
            <CheckCircle2 className="w-12 h-12 text-green-500 drop-shadow-sm" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-bold text-slate-800 mb-4 tracking-tight"
          >
            설문이 제출되었습니다!
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-slate-600 mb-2 leading-relaxed"
          >
            소중한 의견 감사드립니다.<br/>서비스 개선에 큰 도움이 됩니다.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-2 text-sm text-slate-400 mb-10 bg-slate-50 py-2 px-4 rounded-full inline-flex mx-auto"
          >
            <Mail className="w-4 h-4" />
            <span>응답 내용이 이메일로 전송되었습니다</span>
          </motion.div>
          
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(37, 99, 235, 0.4)" }}
            whileTap={{ scale: 0.98 }}
            onClick={onBack}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl shadow-lg shadow-blue-500/20 transition-all font-bold text-lg"
          >
            다른 시나리오 응답하기
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (submitStatus === 'error') {
    return (
      <div className="flex items-center justify-center min-h-[500px] w-full max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative bg-white/90 backdrop-blur-2xl rounded-3xl shadow-2xl p-12 text-center border border-red-100 w-full"
        >
          <motion.div 
            animate={{ 
              x: [-5, 5, -5, 5, 0],
              rotate: [-5, 5, -5, 5, 0]
            }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-50 mb-8 shadow-inner ring-1 ring-red-100"
          >
            <AlertCircle className="w-12 h-12 text-red-500 drop-shadow-sm" />
          </motion.div>
          
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            전송에 실패했습니다
          </h2>
          
          <div className="bg-red-50/50 rounded-xl p-4 mb-8 border border-red-100">
            <p className="text-red-600 font-medium">
              {errorMessage}
            </p>
          </div>
          
          <p className="text-sm text-slate-500 mb-8 leading-relaxed">
            응답 내용은 안전하게 로컬에 저장되었습니다.<br/>
            네트워크 연결을 확인하고 다시 시도해주세요.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRetry}
              className="w-full sm:w-auto px-8 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20 font-bold"
            >
              다시 시도하기
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBack}
              className="w-full sm:w-auto px-8 py-3 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors font-bold"
            >
              시나리오 선택으로
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        disabled={submitStatus === 'submitting'}
        className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors disabled:opacity-50"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>시나리오 선택으로 돌아가기</span>
      </button>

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

      <RespondentInfo 
        responses={responses}
        onChange={handleResponseChange}
      />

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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative mt-12"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 rounded-3xl transform rotate-1 scale-105 opacity-50 blur-xl" />
        
        <div className="relative bg-white/80 backdrop-blur-md rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60 p-10 text-center overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100/20 to-indigo-100/20 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-100/20 to-pink-100/20 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3 pointer-events-none" />

          <h3 className="text-xl font-bold text-slate-800 mb-3">
            모든 답변을 완료하셨나요?
          </h3>
          <p className="text-slate-500 mb-8 max-w-md mx-auto leading-relaxed">
            작성해주신 소중한 의견은 서비스 발전에 큰 힘이 됩니다.<br/>
            아래 버튼을 눌러 설문을 제출해주세요.
          </p>
          
          <motion.button
            onClick={handleSubmit}
            disabled={submitStatus === 'submitting'}
            whileHover={{ scale: 1.02, boxShadow: "0 20px 25px -5px rgb(59 130 246 / 0.3)" }}
            whileTap={{ scale: 0.98 }}
            animate={submitStatus === 'idle' ? { 
              boxShadow: ["0 10px 15px -3px rgb(59 130 246 / 0.2)", "0 10px 15px -3px rgb(59 130 246 / 0.4)", "0 10px 15px -3px rgb(59 130 246 / 0.2)"],
            } : {}}
            transition={{ 
              boxShadow: { duration: 2, repeat: Infinity }
            }}
            className="group relative inline-flex items-center justify-center space-x-3 px-10 py-5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-[length:200%_auto] text-white rounded-2xl hover:bg-right transition-all duration-500 disabled:opacity-70 disabled:cursor-not-allowed w-full sm:w-auto min-w-[280px]"
          >
            {submitStatus === 'submitting' ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                <span className="text-lg font-bold">전송 중...</span>
              </>
            ) : (
              <>
                <Send className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                <span className="text-lg font-bold">이메일로 설문 제출하기</span>
              </>
            )}
            
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20" />
          </motion.button>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-xs text-slate-400 mt-6 flex items-center justify-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>응답 내용은 관리자 이메일로 안전하게 전송됩니다.</span>
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}
