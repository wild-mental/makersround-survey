import { useState } from 'react';
import { ScenarioSelector } from './components/ScenarioSelector';
import { SurveyForm } from './components/SurveyForm';

export default function App() {
  const [selectedScenario, setSelectedScenario] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-slate-900">
              Makers Round 사용자 피드백 설문조사
            </h1>
            <p className="text-sm text-slate-600 mt-2">
              M.A.K.E.R.S AI 심사위원단 랜딩페이지 회원가입 및 데모 체험 시나리오
            </p>
            <p className="text-xs text-slate-500 mt-1">
              작성일: 2025년 1월 7일
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedScenario === null ? (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">📋 설문조사 안내</h2>
              <div className="space-y-3 text-slate-700">
                <p>
                  본 설문조사는 Makers Round 서비스를 체험하신 경험에 대한 피드백을 수집하기 위한 것입니다.
                </p>
                <p>
                  체험하신 시나리오에 해당하는 항목만 선택하여 작성해주시면 됩니다.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                  <p className="font-medium text-blue-900 mb-2">설문 구성</p>
                  <ul className="list-disc list-inside space-y-1 text-sm text-blue-800">
                    <li>응답자 기본 정보</li>
                    <li>각 페이지별 경험 피드백</li>
                    <li>페이지 전환 경험</li>
                    <li>입력 양식 사용성</li>
                    <li>종합 개선 의견</li>
                  </ul>
                </div>
              </div>
            </div>
            <ScenarioSelector onSelectScenario={setSelectedScenario} />
          </div>
        ) : (
          <SurveyForm 
            scenarioId={selectedScenario} 
            onBack={() => setSelectedScenario(null)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white/50 backdrop-blur-sm border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-slate-600">
            귀하의 소중한 피드백은 서비스 개선에 큰 도움이 됩니다. 감사합니다.
          </p>
        </div>
      </footer>
    </div>
  );
}