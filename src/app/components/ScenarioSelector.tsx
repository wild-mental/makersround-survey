import { motion } from 'motion/react';
import { 
  PlayCircle, 
  CreditCard, 
  Share2, 
  Gift, 
  LogIn 
} from 'lucide-react';

interface ScenarioSelectorProps {
  onSelectScenario: (scenarioId: number) => void;
}

const scenarios = [
  {
    id: 1,
    title: '시나리오 1: 무료 데모 체험',
    description: '랜딩페이지에서 무료 데모 버튼을 클릭하여 인증 없이 사업계획서 작성 데모 또는 AI 평가 데모를 체험',
    icon: PlayCircle,
    color: 'from-blue-500 to-cyan-500',
    steps: 4,
  },
  {
    id: 2,
    title: '시나리오 2: 유료 요금제 회원가입 후 데모 체험',
    description: '랜딩페이지에서 유료 요금제(플러스/프로/프리미엄)를 선택하고 회원가입을 완료한 후 데모를 체험',
    icon: CreditCard,
    color: 'from-purple-500 to-pink-500',
    steps: 6,
  },
  {
    id: 3,
    title: '시나리오 3: 소셜 로그인 후 데모 체험',
    description: '랜딩페이지에서 소셜 로그인(Google/Kakao/Naver)을 통해 로그인한 후 데모를 체험',
    icon: Share2,
    color: 'from-green-500 to-emerald-500',
    steps: 5,
  },
  {
    id: 4,
    title: '시나리오 4: 사전등록 후 회원가입 및 데모 체험',
    description: '랜딩페이지에서 사전등록 프로모션에 참여하여 할인코드를 받은 후, 회원가입 시 할인코드를 적용하여 가입하고 데모를 체험',
    icon: Gift,
    color: 'from-orange-500 to-red-500',
    steps: 6,
  },
  {
    id: 5,
    title: '시나리오 5: 기존 사용자 로그인 후 데모 체험',
    description: '랜딩페이지에서 기존 사용자가 이메일/비밀번호 또는 소셜 로그인을 통해 로그인한 후 데모를 체험',
    icon: LogIn,
    color: 'from-indigo-500 to-blue-500',
    steps: 5,
  },
];

export function ScenarioSelector({ onSelectScenario }: ScenarioSelectorProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          체험하신 시나리오를 선택해주세요
        </h2>
        <p className="text-slate-600">
          해당 시나리오에 대한 설문 문항에 응답하실 수 있습니다
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {scenarios.map((scenario, index) => {
          const Icon = scenario.icon;
          return (
            <motion.button
              key={scenario.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSelectScenario(scenario.id)}
              className="relative group overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-left"
            >
              {/* Gradient Header */}
              <div className={`h-32 bg-gradient-to-br ${scenario.color} p-6 relative`}>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                <Icon className="w-12 h-12 text-white relative z-10" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {scenario.title}
                </h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                  {scenario.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    {scenario.steps}단계 흐름
                  </span>
                  <span className="text-sm text-blue-600 group-hover:text-blue-700 font-medium">
                    설문 시작하기 →
                  </span>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-500 rounded-2xl transition-colors pointer-events-none"></div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}