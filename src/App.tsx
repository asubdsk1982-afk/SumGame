/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  RotateCcw, 
  BookOpen, 
  ExternalLink,
  Trophy,
  Filter,
  GraduationCap,
  AlertCircle
} from 'lucide-react';
import { questions } from './data/questions';
import { Question, Difficulty, GrammarPoint, UserAnswer } from './types';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [filterDifficulty, setFilterDifficulty] = useState<Difficulty | '全部'>('全部');
  const [filterCategory, setFilterCategory] = useState<GrammarPoint | '全部'>('全部');

  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      const matchDifficulty = filterDifficulty === '全部' || q.difficulty === filterDifficulty;
      const matchCategory = filterCategory === '全部' || q.category === filterCategory;
      return matchDifficulty && matchCategory;
    });
  }, [filterDifficulty, filterCategory]);

  const currentQuestion = filteredQuestions[currentIndex];

  const handleSelect = (optionId: string) => {
    if (showExplanation) return;
    setSelectedOptionId(optionId);
  };

  const handleSubmit = () => {
    if (!selectedOptionId || !currentQuestion) return;

    const isCorrect = selectedOptionId === currentQuestion.correctAnswerId;
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedOptionId,
      isCorrect,
    };

    setAnswers([...answers, newAnswer]);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOptionId(null);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setShowExplanation(false);
    setAnswers([]);
    setIsFinished(false);
  };

  const score = answers.filter(a => a.isCorrect).length;

  const getEncouragement = (score: number, total: number) => {
    const ratio = score / total;
    if (ratio === 1) return "太棒了！你是语法大师！🌟";
    if (ratio >= 0.8) return "做得好！继续保持！💪";
    if (ratio >= 0.6) return "不错，再加把劲！📚";
    return "别灰心，多练习一定会进步的！🌱";
  };

  if (filteredQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6 font-sans">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center max-w-md w-full">
          <AlertCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-slate-800 mb-2">未找到符合条件的题目</h2>
          <p className="text-slate-500 mb-6">请尝试调整筛选条件</p>
          <button 
            onClick={() => { setFilterDifficulty('全部'); setFilterCategory('全部'); }}
            className="px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
          >
            重置筛选
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">GrammarMaster</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-500">
              <span>进度:</span>
              <span className="text-indigo-600">{currentIndex + 1} / {filteredQuestions.length}</span>
            </div>
            <button 
              onClick={handleReset}
              className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400 hover:text-slate-600"
              title="重新开始"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              {/* Filters */}
              <div className="flex flex-wrap gap-3 items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 text-slate-400 mr-2">
                  <Filter className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">筛选</span>
                </div>
                <select 
                  value={filterDifficulty}
                  onChange={(e) => { setFilterDifficulty(e.target.value as any); setCurrentIndex(0); setAnswers([]); }}
                  className="text-sm bg-slate-50 border-none rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
                >
                  <option value="全部">所有难度</option>
                  {Object.values(Difficulty).map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                <select 
                  value={filterCategory}
                  onChange={(e) => { setFilterCategory(e.target.value as any); setCurrentIndex(0); setAnswers([]); }}
                  className="text-sm bg-slate-50 border-none rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
                >
                  <option value="全部">所有语法点</option>
                  {Object.values(GrammarPoint).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Question Card */}
              <div className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600" />
                
                <div className="flex items-center gap-3 mb-8">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    currentQuestion.difficulty === Difficulty.Beginner ? 'bg-emerald-50 text-emerald-600' :
                    currentQuestion.difficulty === Difficulty.Intermediate ? 'bg-amber-50 text-amber-600' :
                    'bg-rose-50 text-rose-600'
                  }`}>
                    {currentQuestion.difficulty}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                    {currentQuestion.category}
                  </span>
                </div>

                <div className="mb-12">
                  <h2 className="text-2xl sm:text-3xl font-medium leading-relaxed text-slate-800">
                    {currentQuestion.sentence.split('______').map((part, i, arr) => (
                      <React.Fragment key={i}>
                        {part}
                        {i < arr.length - 1 && (
                          <span className={`inline-flex items-center justify-center min-w-[120px] h-10 border-b-2 mx-2 transition-all duration-300 ${
                            showExplanation 
                              ? (selectedOptionId === currentQuestion.correctAnswerId ? 'border-emerald-500 text-emerald-600' : 'border-rose-500 text-rose-600')
                              : (selectedOptionId ? 'border-indigo-500 text-indigo-600' : 'border-slate-300 text-slate-300')
                          }`}>
                            {selectedOptionId ? currentQuestion.options.find(o => o.id === selectedOptionId)?.text : '______'}
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option.id}
                      disabled={showExplanation}
                      onClick={() => handleSelect(option.id)}
                      className={`group relative p-5 rounded-2xl text-left transition-all duration-200 border-2 ${
                        selectedOptionId === option.id
                          ? (showExplanation 
                              ? (option.id === currentQuestion.correctAnswerId ? 'border-emerald-500 bg-emerald-50' : 'border-rose-500 bg-rose-50')
                              : 'border-indigo-600 bg-indigo-50')
                          : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-lg font-medium ${
                          selectedOptionId === option.id ? 'text-indigo-900' : 'text-slate-600'
                        }`}>
                          {option.text}
                        </span>
                        {showExplanation && option.id === currentQuestion.correctAnswerId && (
                          <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                        )}
                        {showExplanation && selectedOptionId === option.id && option.id !== currentQuestion.correctAnswerId && (
                          <XCircle className="w-6 h-6 text-rose-500" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-end">
                  {!showExplanation ? (
                    <button
                      disabled={!selectedOptionId}
                      onClick={handleSubmit}
                      className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-semibold hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-slate-900/20"
                    >
                      提交答案
                    </button>
                  ) : (
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-2 px-10 py-4 bg-indigo-600 text-white rounded-2xl font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20"
                    >
                      {currentIndex === filteredQuestions.length - 1 ? '查看结果' : '下一题'}
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Explanation Card */}
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm"
                  >
                    <div className="flex items-center gap-2 mb-6 text-indigo-600">
                      <BookOpen className="w-5 h-5" />
                      <h3 className="font-bold uppercase tracking-wider text-sm">详解卡片</h3>
                    </div>
                    
                    <div className="space-y-6">
                      <section>
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">语法规则</h4>
                        <p className="text-slate-700 leading-relaxed">{currentQuestion.explanation.rule}</p>
                      </section>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <section className="bg-emerald-50/50 p-4 rounded-2xl">
                          <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">例句</h4>
                          <p className="text-slate-800 italic">"{currentQuestion.explanation.example}"</p>
                        </section>
                        <section className="bg-rose-50/50 p-4 rounded-2xl">
                          <h4 className="text-xs font-bold text-rose-600 uppercase tracking-widest mb-2">常见错误</h4>
                          <p className="text-slate-800">{currentQuestion.explanation.commonMistake}</p>
                        </section>
                      </div>

                      {currentQuestion.explanation.reviewLink && (
                        <a 
                          href={currentQuestion.explanation.reviewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                        >
                          <ExternalLink className="w-4 h-4" />
                          查看相关语法复习
                        </a>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-xl mx-auto text-center py-12"
            >
              <div className="bg-white rounded-[3rem] p-12 shadow-2xl shadow-slate-200/50 border border-slate-100">
                <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Trophy className="w-12 h-12 text-indigo-600" />
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-4">练习完成！</h2>
                <div className="flex items-center justify-center gap-4 mb-8">
                  <div className="text-center">
                    <div className="text-5xl font-black text-indigo-600">{score}</div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">得分</div>
                  </div>
                  <div className="w-px h-12 bg-slate-100" />
                  <div className="text-center">
                    <div className="text-5xl font-black text-slate-300">{filteredQuestions.length}</div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">总题数</div>
                  </div>
                </div>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                  {getEncouragement(score, filteredQuestions.length)}
                </p>
                <button
                  onClick={handleReset}
                  className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-3"
                >
                  <RotateCcw className="w-6 h-6" />
                  再练一次
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-slate-400 text-sm">
          &copy; 2024 GrammarMaster. 助力小学生快乐学习英语基础语法。
        </p>
      </footer>
    </div>
  );
}
