/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer 
} from 'recharts';

import { 
  ChevronRight, Sparkles, Shield, Heart, Eye, 
  CloudRain, Share2, RefreshCcw, Info, ArrowLeft
} from 'lucide-react';
import { cn } from './lib/utils';
import { QUESTIONS, DIMENSIONS, IDENTITY_TAGS, type Question } from './constants';

type Step = 'home' | 'quiz' | 'result';

export default function App() {
  const [step, setStep] = useState<Step>('home');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [aiInterpretation, setAiInterpretation] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleStart = () => setStep('quiz');

  const handleAnswer = (score: number) => {
    const question = QUESTIONS[currentQuestionIndex];
    setAnswers(prev => ({ ...prev, [question.id]: score }));

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setStep('result');
      generateAIInterpretation();
    }
  };

  const generateAIInterpretation = async () => {
    setIsGenerating(true);
    try {
      
      // Prepare data for prompt
      const dimensionScores = results.map(r => `${r.subject}: ${Math.round((r.value / 3) * 100)}%`).join(', ');
      const matchedTags = tags.map(t => t.name).join(', ');
      
      // Get detailed question-answer pairs
      const detailedAnswers = QUESTIONS.filter(q => answers[q.id] !== undefined)
        .map(q => {
          const selectedOption = q.options.find(o => o.score === answers[q.id]);
          return `问：${q.text}\n答：${selectedOption?.text || '未选择'}`;
        }).join('\n\n');

      const prompt = `你是一位资深的心理学与亲密关系专家，擅长以优雅、清透且高级的笔触剖析人类深层的欲望光谱（XP）。
      
      以下是用户的测试结果：
      维度得分：${dimensionScores}
      身份标签：${matchedTags}
      
      具体答题详情：
      ${detailedAnswers}
      
      请根据这些数据，撰写一段深度核心解读（不少于400字）。要求：
      1. 语气：专业、包容、富有诗意、高级感，避免低俗。
      2. 内容：
         - 深度分析得分最高的2-3个维度之间的内在联系。
         - **重点结合用户在具体题目中的选择**，分析其行为背后的心理动机。例如，用户对某个特定场景的强烈偏好反映了什么样的潜意识渴望？
         - 解释这些偏好如何反映了用户潜意识中的情感需求或安全感来源。
         - 对身份标签进行深度串联解读，形成一个完整的“XP人格画像”。
         - 给出一段富有哲理的寄语。
      3. 格式：纯文本，分段清晰，不要使用Markdown标题。
      
      请直接输出解读内容。`;

      const result = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      
      if (!result.ok) {
        throw new Error("Failed to fetch from backend");
      }
      
      const response = await result.json();
      setAiInterpretation(response.text);
    } catch (error) {
      console.error("AI Generation failed:", error);
      setAiInterpretation("AI 暂时无法连接，请参考下方维度解析。");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      setStep('home');
    }
  };

  const results = useMemo(() => {
    const dimensionScores: Record<string, number[]> = {};
    QUESTIONS.forEach(q => {
      const score = answers[q.id];
      if (score !== undefined) {
        if (!dimensionScores[q.dimension]) dimensionScores[q.dimension] = [];
        // Convert 1-4 scale to 0-3 scale for better sensitivity
        dimensionScores[q.dimension].push(score - 1);

        // Handle multi-dimensional options
        const selectedOption = q.options.find(o => o.score === score);
        if (selectedOption?.extraScores) {
          Object.entries(selectedOption.extraScores).forEach(([dimId, extraScore]) => {
            if (!dimensionScores[dimId]) dimensionScores[dimId] = [];
            dimensionScores[dimId].push(extraScore - 1);
          });
        }
      }
    });

    const baseResults = DIMENSIONS.map(d => {
      const scores = dimensionScores[d.id] || [];
      const avg = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
      return {
        id: d.id,
        subject: d.name,
        value: avg,
        fullMark: 3,
      };
    });

    return baseResults;
  }, [answers]);

  const topDimensionId = useMemo(() => {
    const sorted = [...results].sort((a, b) => b.value - a.value);
    return sorted[0]?.id;
  }, [results]);

  const radarColor = useMemo(() => {
    return DIMENSIONS.find(d => d.id === topDimensionId)?.color || "#8BA4B8";
  }, [topDimensionId]);

  const tags = useMemo(() => {
    const scoreMap: Record<string, number> = {};
    results.forEach(r => {
      scoreMap[r.id] = r.value;
    });
    
    // Find all matched tags
    let matchedTags = IDENTITY_TAGS.filter(tag => tag.condition(scoreMap));
    
    // If we have matched tags, sort them by the score of the dimension they represent (if applicable)
    // and take the top 4.
    if (matchedTags.length >= 2) {
      // Sort by score if possible, or just take the first 4
      return matchedTags.slice(0, 4);
    }

    // If fewer than 2 matched, we use the top dimensions to create fallback tags
    const sorted = [...results].sort((a, b) => b.value - a.value);
    const fallbacks = [
      { name: `${sorted[0].subject}探索者`, description: `你在${sorted[0].subject}维度表现出明显的偏好，这构成了你XP底色的核心部分。`, condition: () => true },
      { name: `${sorted[1].subject}爱好者`, description: `你在${sorted[1].subject}维度也有着不俗的探索欲，为你的偏好增添了丰富的层次。`, condition: () => true }
    ];

    // Combine matched tags with fallbacks to ensure at least 2, but no more than 4
    const combined = [...matchedTags];
    fallbacks.forEach(f => {
      if (combined.length < 4 && !combined.find(c => c.name === f.name)) {
        combined.push(f);
      }
    });

    return combined.slice(0, 4);
  }, [results]);

  const interpretation = useMemo(() => {
    const sorted = [...results].sort((a, b) => b.value - a.value);
    const top = sorted[0];
    const second = sorted[1];
    
    if (!top) return "正在生成解读...";

    const topDimension = DIMENSIONS.find(d => d.id === top.id);
    const secondDimension = DIMENSIONS.find(d => d.id === second?.id);

    let text = `通过对你18个维度的深度剖析，我们发现你的XP宇宙呈现出一种极其独特的分布。你的核心底色是“${top.subject}”，这表明你在亲密关系中，最本质的驱动力来源于${topDimension?.description}。这种偏好并非偶然，它反映了你内心深处对权力、情感或感官体验的独特理解。`;
    
    if (second && second.value > 2.5) {
      text += ` 紧随其后的是“${second.subject}”维度（${secondDimension?.description}），它与你的核心底色交织在一起，构成了你复杂的欲望光谱。这种双重驱动让你在互动中既有坚定的核心，又不乏灵活的变通。`;
    }

    text += "\n\n关于你的身份标签：\n";
    tags.forEach(tag => {
      text += `【${tag.name}】：${tag.description}\n`;
    });

    const highIntensityCount = results.filter(r => r.value >= 3.2).length;
    if (highIntensityCount >= 5) {
      text += "\n总的来说，你是一个“XP宇宙百科”式的探索者。你的偏好极其丰富且具有高度的独特性，这说明你对自我的欲望有着极高的诚实度与探索欲。你并不满足于常规的体验，而是渴望在每一个细微的角落挖掘快感的极致。";
    } else if (highIntensityCount <= 1) {
      text += "\n总的来说，你的偏好非常纯粹且专注。你更倾向于在自己熟悉的、深爱的领域深挖极致的体验，而非盲目扩张。这种专注让你在特定的互动模式中能够达到极高的沉浸度与共鸣感。";
    } else {
      text += "\n总的来说，你的偏好呈现出一种平衡的美感。你既拥有稳定的核心偏好，也对新鲜的感官刺激保持着适度的开放与好奇。这种平衡让你在亲密关系中既能提供安全感，又能不断创造惊喜。";
    }

    text += "\n\n记住，XP没有高低贵贱之分，它是你灵魂最真实的投射。拥抱它，理解它，你将开启一段更加清透、私密且高级的自我探索之旅。";

    return text;
  }, [results, tags]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-6 relative overflow-x-hidden overflow-y-auto">
      {/* Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-48 h-48 md:w-72 md:h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-48 h-48 md:w-72 md:h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700" />

      <AnimatePresence mode="wait">
        {step === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md z-10"
          >
            <div className="glass p-6 md:p-8 rounded-3xl text-center space-y-6 md:space-y-8 animate-float">
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-400 text-white shadow-lg mb-2 md:mb-4">
                  <Sparkles size={28} className="md:hidden" />
                  <Sparkles size={32} className="hidden md:block" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-800">
                  测测你的 <span className="text-blue-500">XP</span> 底色
                </h1>
                <p className="text-slate-500 text-base md:text-lg leading-relaxed">
                  清透、私密、高级的探索之旅<br />
                  敢来挑战你的内心深处吗？
                </p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-600 border border-green-100 text-xs font-medium animate-in fade-in zoom-in duration-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  AI 深度解析已就绪
                </div>
              </div>

              <button
                onClick={handleStart}
                className="group relative w-full py-4 px-6 rounded-2xl bg-slate-900 text-white font-semibold overflow-hidden transition-all hover:shadow-xl active:scale-95"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center justify-center gap-2">
                  开始探索 <ChevronRight size={20} />
                </span>
              </button>

              <div className="flex items-center justify-center gap-6 text-slate-400 text-sm">
                <div className="flex items-center gap-1">
                  <Shield size={14} /> 100% 匿名
                </div>
                <div className="flex items-center gap-1">
                  <Heart size={14} /> 专业维度
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'quiz' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-md space-y-4 md:space-y-6 z-10"
          >
            {/* Progress Bar */}
            <div className="w-full h-1.5 md:h-2 bg-white/30 rounded-full overflow-hidden glass">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-400 to-purple-400"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>

            <div className="glass p-6 md:p-8 rounded-3xl space-y-6 md:space-y-8">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-blue-500">
                    Question {currentQuestionIndex + 1} / {QUESTIONS.length}
                  </span>
                  <button 
                    onClick={handleBack}
                    className="flex items-center gap-1 text-[10px] md:text-xs font-bold text-slate-400 hover:text-blue-500 transition-colors"
                  >
                    <ArrowLeft size={12} /> 返回
                  </button>
                </div>
                <h2 className="text-xl md:text-2xl font-semibold text-slate-800 leading-snug">
                  {QUESTIONS[currentQuestionIndex].text}
                </h2>
              </div>

              <div className="space-y-2 md:space-y-3">
                {QUESTIONS[currentQuestionIndex].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option.score)}
                    className="w-full p-4 md:p-5 text-left rounded-2xl bg-white/40 border border-white/20 hover:bg-white/60 hover:border-blue-300/50 transition-all active:scale-[0.98] group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700 text-sm md:text-base font-medium">{option.text}</span>
                      <div className="w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-slate-200 group-hover:border-blue-400 transition-colors" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {step === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl space-y-6 z-10"
          >
            <div className="glass p-5 md:p-8 rounded-[2rem] md:rounded-[2.5rem] space-y-6 md:space-y-8">
              <div className="text-center space-y-1 md:space-y-2">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-800">你的 XP 报告已生成</h2>
                <p className="text-slate-500 text-sm md:text-base">基于 18 个维度的深度剖析</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
                {/* Radar Chart */}
                <div className="h-[280px] md:h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={results}>
                      <PolarGrid stroke="#e2e8f0" />
                      <PolarAngleAxis 
                        dataKey="subject" 
                        tick={{ fill: '#64748b', fontSize: 9 }} 
                      />
                      <PolarRadiusAxis domain={[0, 3]} tick={false} axisLine={false} />
                      <Radar
                        name="XP"
                        dataKey="value"
                        stroke={radarColor}
                        fill={radarColor}
                        fillOpacity={0.4}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                {/* Identity Tags */}
                <div className="space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Eye size={14} /> 身份标签
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag, i) => (
                        <span 
                          key={i}
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-bold shadow-md animate-in fade-in slide-in-from-bottom-2 duration-500"
                          style={{ animationDelay: `${i * 150}ms` }}
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Info size={14} /> 核心解读
                    </h3>
                    <div className="text-slate-600 text-sm leading-relaxed bg-white/30 p-4 rounded-2xl border border-white/20 whitespace-pre-wrap min-h-[100px] flex items-center justify-center">
                      {isGenerating ? (
                        <div className="flex flex-col items-center gap-2 text-blue-500">
                          <RefreshCcw className="animate-spin" size={20} />
                          <span className="text-xs font-medium">AI 正在深度剖析你的灵魂...</span>
                        </div>
                      ) : (
                        aiInterpretation || interpretation
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dimension Details & Interpretations */}
              <div className="space-y-6 pt-8 border-t border-white/20">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Sparkles size={20} className="text-blue-500" /> 维度深度解析
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[...results].sort((a, b) => b.value - a.value).map((r, i) => (
                    <div key={i} className="glass p-4 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-700">{r.subject}</span>
                        <span className="text-xs font-bold px-2 py-1 rounded-lg bg-blue-100 text-blue-600">
                          {Math.round((r.value / 3) * 100)}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${(r.value / 3) * 100}%` }}
                          transition={{ delay: 1 + i * 0.05 }}
                          className="h-full bg-gradient-to-r from-blue-400 to-purple-400"
                        />
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed italic">
                        {DIMENSIONS.find(d => d.id === r.id)?.interpretation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button 
                  onClick={() => {
                    setStep('home');
                    setCurrentQuestionIndex(0);
                    setAnswers({});
                  }}
                  className="flex-1 py-3 md:py-4 rounded-2xl bg-slate-100 text-slate-600 font-semibold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors text-sm md:text-base"
                >
                  <RefreshCcw size={18} /> 重新测试
                </button>
                <button className="flex-1 py-3 md:py-4 rounded-2xl bg-slate-900 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all text-sm md:text-base">
                  <Share2 size={18} /> 分享结果
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="mt-8 text-slate-400 text-xs flex items-center gap-4">
        <span>© 2026 XP Color Test</span>
        <span className="w-1 h-1 bg-slate-300 rounded-full" />
        <span>私密加密传输</span>
      </footer>
    </div>
  );
}
