export default function HomePage() {
  return (
    <div className="text-center space-y-16 py-12">
      {/* عنوان ترحيبي ضخم باللون البنفسجي الملكي */}
      <div className="space-y-6">
        <h1 className="text-8xl font-black text-[#4b2c5e] leading-tight tracking-tighter drop-shadow-xl">
          أهلاً بكم في رحاب التاريخ
        </h1>
        <div className="flex justify-center items-center gap-6">
          <span className="h-2 w-32 bg-gold-accent"></span>
          <p className="text-4xl text-[#6a4c93] font-black italic">
            منصة RMS التعليمية
          </p>
          <span className="h-2 w-32 bg-gold-accent"></span>
        </div>
      </div>

      {/* نص وصفي عريض وواضح جداً للطلاب */}
      <div className="max-w-5xl mx-auto px-6">
        <p className="text-4xl text-gray-800 leading-[2.2] font-black text-center">
          "نستعرض معكم ملاحم النضال الوطني من ثورة 23 يوليو وحتى نصر أكتوبر العظيم بأسلوب تعليمي شيق"
        </p>
      </div>

      {/* صف الأزرار الجديدة بتصميم المخطوطة الفخمة */}
      <div className="flex flex-wrap justify-center gap-10 pt-10">
        {/* زر تعرف علينا */}
        <a 
          href="/about" 
          className="bg-white text-[#4b2c5e] px-16 py-8 rounded-sm border-4 border-[#4b2c5e] font-black text-4xl shadow-[12px_12px_0px_#4b2c5e] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all cursor-pointer inline-block"
        >
          تعرف علينا
        </a>

        {/* زر هيا بنا - يربط بصفحة الدروس */}
        <a 
          href="/unit1" 
          className="bg-[#4b2c5e] text-white px-20 py-8 rounded-sm border-4 border-gold-accent font-black text-4xl shadow-[12px_12px_0px_#d4af37] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all cursor-pointer inline-block"
        >
          هيا بنا
        </a>
      </div>

      {/* أيقونة جمالية تعبر عن المحتوى التاريخي */}
      <div className="opacity-10 text-9xl mt-20 select-none">
        📜
      </div>
    </div>
  );
}