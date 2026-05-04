export default function LessonThree() {
  return (
    <div className="space-y-16 py-10">
      {/* رأس الدرس: اسم الدرس بخط عريض ومهيب جداً */}
      <div className="text-center space-y-6">
        <h1 className="text-8xl font-black text-[#3e2723] leading-tight tracking-tighter drop-shadow-lg">
          حرب أكتوبر 1973م
        </h1>
        <div className="flex justify-center items-center gap-6">
          <span className="h-2 w-48 bg-[#8d6e63]"></span>
          <span className="text-4xl text-[#5d4037] font-black italic">الدرس الثالث</span>
          <span className="h-2 w-48 bg-[#8d6e63]"></span>
        </div>
      </div>

      {/* الصورة التعبيرية للدرس (لحظة العبور) داخل إطار خشبي ضخم */}
      <div className="max-w-5xl mx-auto border-12 border-[#5d4037] shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden">
        <img 
          src="/images/3.jpg" 
          alt="عبور القناة - حرب أكتوبر"
          className="w-full h-137.5 object-cover filter contrast-125 shadow-inner"
        />
        <div className="absolute bottom-0 inset-x-0 bg-[#3e2723]/90 text-[#d7ccc8] py-8 text-center border-t-4 border-[#8d6e63]">
          <p className="font-black text-3xl">ملحمة العبور: حينما تحطم خط بارليف في 6 ساعات فقط</p>
        </div>
      </div>

      {/* المحتوى التاريخي بخط عريض جداً وواضح */}
      <div className="max-w-5xl mx-auto space-y-12 px-6">
        
        {/* قسم أسباب الحرب */}
        <section className="border-r-12 border-[#8d6e63] pr-10">
          <h2 className="text-5xl font-black text-[#3e2723] mb-8">لماذا كانت الحرب؟</h2>
          <div className="text-4xl text-black leading-[2.4] font-bold text-justify space-y-6">
            <p>• رفض إسرائيل لكل نداءات السلام بالانسحاب من الأراضي المحتلة.</p>
            <p>• التصميم المصري السوري على إزالة آثار النكسة واسترداد الأرض.</p>
          </div>
        </section>

        {/* لوحة أحداث الجبهة المصرية البرونزية */}
        <section className="bg-[#efebe9] p-12 border-4 border-[#8d6e63] shadow-inner relative">
          <div className="absolute top-0 right-0 w-16 h-16 border-t-8 border-r-8 border-[#3e2723] opacity-20"></div>
          <h2 className="text-5xl font-black text-[#3e2723] mb-10 text-center">أحداث الجبهة المصرية</h2>
          <p className="text-4xl text-black leading-[2.4] font-bold text-center italic">
            قامت القوات الجوية بضربة مركزة، تلاها قصف مدفعي عنيف، مما مهد لعبور الدبابات والمشاة وتحطيم أسطورة خط بارليف المنيع.
          </p>
        </section>

        {/* النتائج والدروس المستفادة */}
        <section className="space-y-8">
          <h2 className="text-5xl font-black text-[#3e2723] border-b-4 border-[#8d6e63] inline-block pb-2">نتائج نصر أكتوبر</h2>
          <div className="text-3xl text-black leading-[2.2] font-bold space-y-6">
             <p>• تحطيم أسطورة الجيش الإسرائيلي الذي لا يقهر.</p>
             <p>• عودة الملاحة في قناة السويس للسيادة المصرية الكاملة.</p>
             <p>• إثبات أن منطق القوة لا يضمن سلاماً، وضرورة استعادة الحقوق العربية.</p>
          </div>
        </section>
      </div>

      {/* زر العودة للوحدة بتصميم الختم الملكي */}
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