import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Monitor, Server, CheckCircle2, XCircle } from 'lucide-react';
import type { FlowStepData } from '../data/scenarios';

interface FlowStepProps {
  step: FlowStepData;
  index: number;
  isLast: boolean;
}

export function FlowStep({ step, index, isLast }: FlowStepProps) {
  const [showFrontend, setShowFrontend] = useState(true);
  const [showBackend, setShowBackend] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.2 }}
      className="relative"
    >
      {/* Step Number Badge */}
      <div className="absolute -left-4 top-8 z-10">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-lg">{index + 1}</span>
        </div>
      </div>

      <div className="ml-12 bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-slate-100 hover:border-blue-200 transition-colors">
        {/* Step Header */}
        <div className="bg-gradient-to-r from-slate-50 to-blue-50 p-6 border-b border-slate-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-slate-600 text-sm">
                {step.route}
              </p>
            </div>
          </div>
        </div>

        {/* Mockup Preview */}
        <div className="p-6 bg-gradient-to-br from-slate-100 to-slate-50">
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
                  {step.route}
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
        </div>

        {/* Toggle Buttons */}
        <div className="flex border-t border-slate-200">
          <button
            onClick={() => setShowFrontend(!showFrontend)}
            className={`flex-1 px-6 py-3 flex items-center justify-center space-x-2 transition-colors ${
              showFrontend 
                ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-500' 
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Monitor className="w-5 h-5" />
            <span className="font-medium">프론트엔드</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showFrontend ? 'rotate-180' : ''}`} />
          </button>
          <div className="w-px bg-slate-200"></div>
          <button
            onClick={() => setShowBackend(!showBackend)}
            className={`flex-1 px-6 py-3 flex items-center justify-center space-x-2 transition-colors ${
              showBackend 
                ? 'bg-purple-50 text-purple-700 border-b-2 border-purple-500' 
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Server className="w-5 h-5" />
            <span className="font-medium">백엔드</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showBackend ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Frontend Details */}
        {showFrontend && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="border-t border-slate-200 bg-blue-50/50"
          >
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Monitor className="w-5 h-5 text-blue-600" />
                <h4 className="font-bold text-slate-900">프론트엔드 동작</h4>
              </div>
              <ul className="space-y-2">
                {step.frontend.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-start space-x-2 text-sm text-slate-700"
                  >
                    <div className="mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                    </div>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}

        {/* Backend Details */}
        {showBackend && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="border-t border-slate-200 bg-purple-50/50"
          >
            <div className="p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Server className="w-5 h-5 text-purple-600" />
                <h4 className="font-bold text-slate-900">백엔드 동작</h4>
              </div>
              <ul className="space-y-3">
                {step.backend.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="text-sm"
                  >
                    {item.api ? (
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          {item.status === '✅' && (
                            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                          )}
                          {item.status === '⚠️' && (
                            <XCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                          )}
                          <code className="font-mono text-xs bg-purple-100 px-2 py-1 rounded text-purple-800">
                            {item.api}
                          </code>
                          {item.status && (
                            <span className="text-xs text-slate-500">
                              {item.status === '✅' ? '구현됨' : '미확인'}
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="text-slate-600 ml-6">{item.description}</p>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-start space-x-2 text-slate-700">
                        <div className="mt-0.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                        </div>
                        <span>{item.description}</span>
                      </div>
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
