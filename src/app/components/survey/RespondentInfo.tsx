import { motion } from 'motion/react';
import { User } from 'lucide-react';

interface RespondentInfoProps {
  responses: Record<string, any>;
  onChange: (id: string, value: any) => void;
}

export function RespondentInfo({ responses, onChange }: RespondentInfoProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-2xl shadow-lg p-8"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
          <User className="w-6 h-6 text-blue-600" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900">
          응답자 정보
        </h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            이름 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={responses['respondent_name'] || ''}
            onChange={(e) => onChange('respondent_name', e.target.value)}
            placeholder="홍길동"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            이메일 <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={responses['respondent_email'] || ''}
            onChange={(e) => onChange('respondent_email', e.target.value)}
            placeholder="example@email.com"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            연락처 <span className="text-slate-400">(선택사항)</span>
          </label>
          <input
            type="tel"
            value={responses['respondent_phone'] || ''}
            onChange={(e) => onChange('respondent_phone', e.target.value)}
            placeholder="010-1234-5678"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            작성일
          </label>
          <input
            type="text"
            value={new Date().toLocaleDateString('ko-KR')}
            disabled
            className="w-full px-4 py-3 border border-slate-300 rounded-lg bg-slate-50 text-slate-600"
          />
        </div>
      </div>
    </motion.div>
  );
}
