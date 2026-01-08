import { motion } from 'motion/react';
import { FlowStep } from './FlowStep';
import { ArrowRight } from 'lucide-react';
import { scenarioData } from '../data/scenarios';

interface ScenarioFlowProps {
  scenarioId: number;
}

export function ScenarioFlow({ scenarioId }: ScenarioFlowProps) {
  const scenario = scenarioData[scenarioId];

  if (!scenario) {
    return <div>시나리오를 찾을 수 없습니다.</div>;
  }

  return (
    <div className="space-y-8">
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

      {/* Flow Steps */}
      <div className="relative">
        <div className="space-y-6">
          {scenario.steps.map((step, index) => (
            <div key={index}>
              <FlowStep
                step={step}
                index={index}
                isLast={index === scenario.steps.length - 1}
              />
              
              {/* Arrow between steps */}
              {index < scenario.steps.length - 1 && (
                <div className="flex justify-center py-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.2 + 0.3 }}
                    className="flex flex-col items-center"
                  >
                    <ArrowRight className="w-6 h-6 text-blue-500 rotate-90" />
                    <div className="w-0.5 h-8 bg-gradient-to-b from-blue-500 to-transparent"></div>
                  </motion.div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
