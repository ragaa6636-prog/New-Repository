export default function UnitLessons() {
  // قائمة الدروس الثلاثة المعتمدة في السيناريو
  const lessons = [
    { id: "1", label: "الدرس الأول", title: "ثورة 23 يوليو 1952م", link: "/unit1/lesson1" },
    { id: "2", label: "الدرس الثاني", title: "مصر والقضية الفلسطينية", link: "/unit1/lesson2" },
    { id: "3", label: "الدرس الثالث", title: "حرب أكتوبر.. ملحمة التحرير", link: "/unit1/lesson3" },
  ];

  return (
    <div className="flex flex-col items-center space-y-20 py-10">
      
      {/* عنوان الوحدة ضخم وواضح جداً */}
      <div className="text-center space-y-6">
        <h1 className="text-9xl font-black text-[#4b2c5e] drop-shadow-2xl">
          دروس الوحدة الثالثة
        </h1>
        <div className="flex justify-center items-center gap-8">
          <span className="h-2 w-32 bg-[#b08d21] rounded-full"></span>
          <p className="text-5xl text-[#6a4c93] font-black italic">مصر والقضية العربية</p>
          <span className="h-2 w-32 bg-[#b08d21] rounded-full"></span>
        </div>
      </div>

      {/* حاوية المربعات: الرقم -> تسمية الدرس -> اسم الدرس */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-7xl px-6">
        {lessons.map((lesson) => (
          <a href={lesson.link} key={lesson.id} className="group">
            <div className="relative h-130 bg-[#fdfaf3] border-8 border-[#d4c9a8] shadow-[20px_20px_0px_#4b2c5e] group-hover:shadow-none group-hover:translate-x-3 group-hover:translate-y-3 transition-all flex flex-col items-center p-12 text-center rounded-sm overflow-hidden">
              
              {/* ١. الرقم في الأعلى بشكل ضخم جداً */}
              <div className="text-[#4b2c5e] text-[140px] font-black leading-none mb-4 drop-shadow-sm opacity-90 group-hover:text-[#b08d21] transition-colors">
                {lesson.id}
              </div>

              {/* ٢. تسمية الدرس (الدرس الأول/الثاني/الثالث) */}
              <div className="bg-[#b08d21] text-white px-8 py-2 text-3xl font-black rounded-full mb-8 shadow-md">
                {lesson.label}
              </div>

              {/* ٣. اسم الدرس في الأسفل بوضوح فائق */}
              <div className="grow flex items-center justify-center">
                <h2 className="text-5xl font-black text-[#4b2c5e] leading-[1.4] tracking-tight">
                  {lesson.title}
                </h2>
              </div>

              {/* زخارف أركان المربع الأثرية */}
              <div className="absolute top-0 right-0 w-20 h-20 border-t-12 border-r-12 border-[#4b2c5e] m-4 opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-20 h-20 border-b-12 border-l-12 border-[#b08d21] m-4 opacity-20"></div>

              {/* خلفية جمالية خفية للرقم في المربع */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[250px] font-black text-[#4b2c5e] opacity-[0.02] select-none pointer-events-none">
                {lesson.id}
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="pt-10"></div>
    </div>
  );
}