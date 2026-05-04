"use client"; // سطر ضروري جداً ليعمل الاختبار التفاعلي

import React, { useState } from 'react';

export default function HistoryExme() {
  // الأسئلة مستوحاة من دروس الوحدة الثالثة في المنهج
  const questions = [
    {
      question: "من هو المؤسس الحقيقي لتنظيم الضباط الأحرار؟",
      options: ["محمد نجيب", "جمال عبد الناصر", "أنور السادات", "الملك فاروق"],
      answer: "جمال عبد الناصر",
    },
    {
      question: "في أي عام صدر قرار تقسيم فلسطين من الأمم المتحدة؟",
      options: ["1947م", "1948م", "1952م", "1967م"],
      answer: "1947م",
    },
    {
      question: "تم تحطيم خط بارليف في حرب أكتوبر خلال كم ساعة؟",
      options: ["3 ساعات", "6 ساعات", "12 ساعة", "24 ساعة"],
      answer: "6 ساعات",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswerClick = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
        <div className="bg-[#fdfaf3] border-12 border-[#b08d21] p-16 shadow-2xl text-center rounded-sm max-w-4xl w-full">
          <h2 className="text-8xl font-black text-[#4b2c5e] mb-12">النتيجة النهائية</h2>
          <div className="text-[180px] font-black text-[#b08d21] leading-none mb-12">
            {score} / {questions.length}
          </div>
          <p className="text-4xl font-bold text-[#4b2c5e] mb-12">
            {score === questions.length ? "أحسنت يا بطل! 🏆" : "أداء جيد، راجع الدروس مرة أخرى 📜"}
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-[#4b2c5e] text-white px-20 py-8 text-4xl font-black rounded-full border-b-8 border-[#b08d21] hover:bg-[#6a4c93] transition-all active:translate-y-2 shadow-lg"
          >
            إعادة الاختبار
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-full max-w-5xl bg-[#fdfaf3] border-10 border-[#4b2c5e] p-16 shadow-[25px_25px_0px_#b08d21] relative">
        
        {/* رقم السؤال العلوي بخط ضخم */}
        <div className="absolute -top-12 right-12 bg-[#4b2c5e] text-white px-10 py-4 text-4xl font-black rounded-sm border-b-8 border-[#b08d21]">
          السؤال {currentQuestion + 1} من {questions.length}
        </div>

        {/* السؤال بوضوح فائق */}
        <h2 className="text-6xl font-black text-[#4b2c5e] mb-16 leading-snug text-center pt-8">
          {questions[currentQuestion].question}
        </h2>

        {/* خيارات الإجابة كمربعات ملكية */}
        <div className="grid grid-cols-1 gap-8">
          {questions[currentQuestion].options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerClick(option)}
              className="w-full text-right p-10 text-4xl font-black bg-white border-4 border-[#d4c9a8] text-[#4b2c5e] hover:bg-[#4b2c5e] hover:text-white transition-all shadow-md active:translate-y-2 rounded-xl flex items-center"
            >
              <span className="ml-8 bg-[#b08d21] text-white w-12 h-12 flex items-center justify-center rounded-full text-2xl">{index + 1}</span>
              {option}
            </button>
          ))}
        </div>

        {/* زخارف أركان البطاقة */}
        <div className="absolute bottom-0 left-0 w-20 h-20 border-b-12 border-l-12 border-[#b08d21] m-4 opacity-20 pointer-events-none"></div>
      </div>
    </div>
  );
}