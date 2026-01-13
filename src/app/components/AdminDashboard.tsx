import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { 
  ArrowLeft, 
  BarChart3, 
  Users, 
  TrendingUp, 
  MessageSquare,
  RefreshCw,
  Download,
  Trash2,
  Plus
} from 'lucide-react';
import { toast } from 'sonner';
import { 
  calculateOverallStats, 
  getAllSavedSurveys,
  getTextResponses,
  clearAllSurveys,
  addDemoData,
  type OverallStats 
} from '@/services/surveyAnalytics';

interface AdminDashboardProps {
  onBack: () => void;
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [stats, setStats] = useState<OverallStats | null>(null);
  const [textFeedback, setTextFeedback] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = () => {
    setIsLoading(true);
    const overallStats = calculateOverallStats();
    const feedback = getTextResponses('satisfied');
    setStats(overallStats);
    setTextFeedback(feedback);
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleExportData = () => {
    const surveys = getAllSavedSurveys();
    const dataStr = JSON.stringify(surveys, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `survey-responses-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('데이터가 다운로드되었습니다');
  };

  const handleClearData = () => {
    if (window.confirm('모든 설문 데이터를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
      clearAllSurveys();
      loadData();
      toast.success('모든 데이터가 삭제되었습니다');
    }
  };

  const handleAddDemoData = () => {
    addDemoData();
    loadData();
    toast.success('데모 데이터가 추가되었습니다');
  };

  if (isLoading || !stats) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>설문 화면으로 돌아가기</span>
        </button>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={handleAddDemoData}
            className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>데모 데이터</span>
          </button>
          <button
            onClick={handleExportData}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>내보내기</span>
          </button>
          <button
            onClick={handleClearData}
            className="flex items-center space-x-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>초기화</span>
          </button>
          <button
            onClick={loadData}
            className="flex items-center space-x-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>새로고침</span>
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-lg p-8 text-white"
      >
        <div className="flex items-center space-x-3 mb-2">
          <BarChart3 className="w-8 h-8" />
          <h1 className="text-3xl font-bold">설문 결과 대시보드</h1>
        </div>
        <p className="text-indigo-100">
          수집된 설문 응답을 분석하고 인사이트를 확인하세요
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">총 응답 수</p>
              <p className="text-3xl font-bold text-slate-900">{stats.totalResponses}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">시나리오 수</p>
              <p className="text-3xl font-bold text-slate-900">{stats.scenarioBreakdown.length}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-slate-600">텍스트 피드백</p>
              <p className="text-3xl font-bold text-slate-900">{textFeedback.length}</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold text-slate-900 mb-6">시나리오별 응답 분포</h3>
          {stats.scenarioBreakdown.length > 0 ? (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.scenarioBreakdown}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {stats.scenarioBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-slate-500">
              데이터가 없습니다
            </div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold text-slate-900 mb-6">평점 분포</h3>
          {stats.ratingDistribution.some(r => r.count > 0) ? (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.ratingDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="rating" 
                    tick={{ fill: '#64748b' }}
                    tickFormatter={(value) => `${value}점`}
                  />
                  <YAxis tick={{ fill: '#64748b' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`${value}개`, '응답 수']}
                    labelFormatter={(label) => `${label}점`}
                  />
                  <Bar 
                    dataKey="count" 
                    fill="#6366f1" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-slate-500">
              데이터가 없습니다
            </div>
          )}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-xl font-bold text-slate-900 mb-6">최근 제출된 피드백</h3>
        {textFeedback.length > 0 ? (
          <div className="space-y-4 max-h-[400px] overflow-y-auto">
            {textFeedback.slice(0, 10).map((feedback, index) => (
              <div 
                key={index}
                className="p-4 bg-slate-50 rounded-xl border border-slate-200"
              >
                <p className="text-slate-700">{feedback}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-slate-500">
            아직 수집된 텍스트 피드백이 없습니다
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white rounded-2xl shadow-lg p-6"
      >
        <h3 className="text-xl font-bold text-slate-900 mb-6">최근 응답 목록</h3>
        {stats.recentSubmissions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">응답자</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">이메일</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">시나리오</th>
                  <th className="text-left py-3 px-4 font-semibold text-slate-700">제출일</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentSubmissions.map((submission, index) => (
                  <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-3 px-4 text-slate-900">
                      {String(submission.responses['respondent_name'] || '익명')}
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {String(submission.responses['respondent_email'] || '-')}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                        {submission.scenarioTitle.replace('시나리오 ', 'S').split(':')[0]}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {new Date(submission.submittedAt).toLocaleDateString('ko-KR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center text-slate-500">
            아직 수집된 응답이 없습니다
          </div>
        )}
      </motion.div>
    </div>
  );
}
