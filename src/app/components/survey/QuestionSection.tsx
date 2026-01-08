import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { SurveySection } from '../../data/surveyQuestions';

interface QuestionSectionProps {
  section: SurveySection;
  sectionIndex: number;
  responses: Record<string, any>;
  onChange: (id: string, value: any) => void;
}

export function QuestionSection({ section, sectionIndex, responses, onChange }: QuestionSectionProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: sectionIndex * 0.1 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden"
    >
      {/* Section Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-8 py-6 flex items-center justify-between bg-gradient-to-r from-slate-50 to-blue-50 hover:from-slate-100 hover:to-blue-100 transition-colors"
      >
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
            {sectionIndex + 1}
          </div>
          <div className="text-left">
            <h3 className="text-xl font-bold text-slate-900">
              {section.title}
            </h3>
            {section.subtitle && (
              <p className="text-sm text-slate-600 mt-1">
                {section.subtitle}
              </p>
            )}
          </div>
        </div>
        <ChevronDown className={`w-6 h-6 text-slate-600 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
      </button>

      {/* Section Content */}
      {isExpanded && (
        <div className="space-y-6">
          {/* Page Mockup Preview - 페이지 경로가 있는 경우에만 표시 */}
          {section.route && (
            <div className="px-8 pt-6">
              <div className="bg-gradient-to-br from-slate-100 to-slate-50 p-6 rounded-xl">
                <div className="bg-white rounded-lg shadow-md overflow-hidden border border-slate-200">
                  {/* Browser Chrome */}
                  <div className="bg-slate-200 px-4 py-2 flex items-center space-x-2">
                    <div className="flex space-x-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="flex-1 flex justify-center">
                      <div className="bg-white rounded px-3 py-1 text-xs text-slate-600 max-w-md w-full">
                        {section.route}
                      </div>
                    </div>
                  </div>

                  {/* Screen Preview */}
                  <div className="aspect-video bg-gradient-to-br from-blue-50 to-indigo-50 p-8 flex items-center justify-center relative overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-5">
                      <div className="absolute inset-0" style={{
                        backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                      }}></div>
                    </div>

                    {/* Screen Content Preview */}
                    <div className="relative z-10 w-full max-w-md space-y-3">
                      <div className="h-8 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-lg w-3/4 shadow-sm"></div>
                      <div className="h-4 bg-slate-200 rounded w-full"></div>
                      <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                      <div className="mt-6 grid grid-cols-2 gap-3">
                        <div className="h-20 bg-white rounded-lg shadow border border-slate-200"></div>
                        <div className="h-20 bg-white rounded-lg shadow border border-slate-200"></div>
                      </div>
                      <div className="mt-4 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg shadow-lg"></div>
                    </div>
                  </div>
                </div>
                <div className="mt-3 text-center">
                  <p className="text-sm text-slate-600">
                    ↑ 위 페이지에 대한 피드백을 아래 질문에 응답해주세요
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* Questions */}
          <div className="p-8 space-y-8">
            {section.questions.map((question, qIndex) => (
              <div key={question.id} className="space-y-3">
                {/* Question Text */}
                <div className="flex items-start space-x-3">
                  <span className="text-sm font-medium text-slate-500 mt-1">
                    Q{qIndex + 1}.
                  </span>
                  <div className="flex-1">
                    <p className="text-base font-medium text-slate-900">
                      {question.text}
                      {question.required && (
                        <span className="text-red-500 ml-1">*</span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Answer Input */}
                <div className="ml-8">
                  {question.type === 'rating' && (
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          onClick={() => onChange(question.id, value)}
                          className={`w-12 h-12 rounded-lg border-2 transition-all ${
                            responses[question.id] === value
                              ? 'border-blue-600 bg-blue-600 text-white font-bold'
                              : 'border-slate-300 hover:border-blue-400 text-slate-700'
                          }`}
                        >
                          {value}
                        </button>
                      ))}
                      <span className="text-sm text-slate-600 ml-4">
                        (1: {question.ratingLabels?.[0] || '매우 불만족'} ~ 5: {question.ratingLabels?.[1] || '매우 만족'})
                      </span>
                    </div>
                  )}

                  {question.type === 'radio' && (
                    <div className="space-y-2">
                      {question.options?.map((option) => (
                        <label
                          key={option.value}
                          className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors"
                        >
                          <input
                            type="radio"
                            name={question.id}
                            value={option.value}
                            checked={responses[question.id] === option.value}
                            onChange={(e) => onChange(question.id, e.target.value)}
                            className="w-4 h-4 text-blue-600"
                          />
                          <span className="text-slate-700">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {question.type === 'checkbox' && (
                    <div className="space-y-2">
                      {question.options?.map((option) => {
                        const currentValues = responses[question.id] || [];
                        return (
                          <label
                            key={option.value}
                            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors"
                          >
                            <input
                              type="checkbox"
                              value={option.value}
                              checked={currentValues.includes(option.value)}
                              onChange={(e) => {
                                const newValues = e.target.checked
                                  ? [...currentValues, option.value]
                                  : currentValues.filter((v: string) => v !== option.value);
                                onChange(question.id, newValues);
                              }}
                              className="w-4 h-4 text-blue-600 rounded"
                            />
                            <span className="text-slate-700">{option.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}

                  {question.type === 'text' && (
                    <input
                      type="text"
                      value={responses[question.id] || ''}
                      onChange={(e) => onChange(question.id, e.target.value)}
                      placeholder={question.placeholder || '여기에 입력해주세요'}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  )}

                  {question.type === 'textarea' && (
                    <textarea
                      value={responses[question.id] || ''}
                      onChange={(e) => onChange(question.id, e.target.value)}
                      placeholder={question.placeholder || '자유롭게 의견을 작성해주세요'}
                      rows={4}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}