export default function LessonTwo() {
  return (
    <div className="space-y-16 py-10">
      {/* عنوان الدرس: ضخم وعريض جداً باللون البني الخشبي */}
      <div className="text-center space-y-6">
        <h1 className="text-8xl font-black text-[#3e2723] leading-tight tracking-tighter drop-shadow-lg">
          مصر والقضية الفلسطينية
        </h1>
        <div className="flex justify-center items-center gap-6">
          <span className="h-2 w-48 bg-[#8d6e63]"></span>
          <span className="text-4xl text-[#5d4037] font-black italic">الدرس الثاني</span>
          <span className="h-2 w-48 bg-[#8d6e63]"></span>
        </div>
      </div>

      {/* الصورة التعبيرية للدرس (قبة الصخرة/المسجد الأقصى) داخل إطار خشبي ضخم */}
      <div className="max-w-5xl mx-auto border-12 border-[#5d4037] shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden">
        <img 
          src="/images/2.jpg" 
          alt="المسجد الأقصى - فلسطين"
          className="w-full h-137.5 object-cover filter brightness-90 shadow-inner"
        />
        <div className="absolute bottom-0 inset-x-0 bg-[#3e2723]/90 text-[#d7ccc8] py-8 text-center border-t-4 border-[#8d6e63]">
          <p className="font-black text-3xl">المسجد الأقصى: أولى القبلتين وثالث الحرمين</p>
        </div>
      </div>

      {/* المحتوى التاريخي بخط عريض وواضح جداً */}
      <div className="max-w-5xl mx-auto space-y-12 px-6">
        
        {/* قسم الأهمية التاريخية */}
        <section className="border-r-12 border-[#8d6e63] pr-10">
          <h2 className="text-5xl font-black text-[#3e2723] mb-8">أهمية فلسطين الغالية</h2>
          <div className="text-4xl text-black leading-[2.4] font-bold text-justify space-y-6">
            <p>• ولد فيها السيد المسيح عليه السلام.</p>
            <p>• أُسري إليها بالنبي محمد ﷺ من المسجد الحرام.</p>
            <p>• موقعها الجغرافي المتميز الذي جعلها مطمعاً للغزاة عبر التاريخ.</p>
          </div>
        </section>

        {/* وعد بلفور في لوحة برونزية معتمة */}
        <section className="bg-[#efebe9] p-12 border-4 border-[#8d6e63] shadow-inner relative">
          <div className="absolute top-0 right-0 w-16 h-16 border-t-8 border-r-8 border-[#3e2723] opacity-20"></div>
          <h2 className="text-5xl font-black text-[#3e2723] mb-10 text-center">وعد بلفور 1917م</h2>
          <p className="text-4xl text-black leading-[2.4] font-bold text-center italic">
            "وعد من لا يملك لمن لا يستحق".. تعهدت فيه بريطانيا ببذل مساعيها لإنشاء وطن قومي لليهود في فلسطين.
          </p>
        </section>

        {/* موقف بريطانيا والتقسيم */}
        <section className="space-y-8">
          <h2 className="text-5xl font-black text-[#3e2723] border-b-4 border-[#8d6e63] inline-block pb-2">قرار تقسيم فلسطين 1947م</h2>
          <div className="text-3xl text-black leading-[2.2] font-bold space-y-6">
             <p>• وافقت هيئة الأمم المتحدة على تقسيم فلسطين إلى دولتين (عربية ويهودية).</p>
             <p>• تدويل منطقة القدس لتكون تحت إدارة دولية.</p>
             <p>• أعلنت بريطانيا انسحابها من فلسطين في 14 مايو 1948م.</p>
          </div>
        </section>
      </div>

      {/* زر العودة فقط (بدون زر الدرس الثالث) */}
      <div className="flex justify-center pt-16">
        <a 
          href="/unit1" 
          className="bg-[#3e2723] text-white px-20 py-8 border-[6px] border-[#8d6e63] font-black text-4xl shadow-[12px_12px_0px_#8d6e63] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all cursor-pointer"
        >
          العودة لقائمة الدروس
        </a>
      </div>
    </div>
  );
}