export default function LessonOne() {
  return (
    <div className="space-y-16 py-10">
      {/* رأس الدرس: اسم الدرس بخط عريض جداً ومهيب */}
      <div className="text-center space-y-6">
        <h1 className="text-8xl font-black text-[#4b2c5e] leading-tight tracking-tighter drop-shadow-lg">
          ثورة 23 يوليو 1952م
        </h1>
        <div className="flex justify-center items-center gap-6">
          <span className="h-2 w-48 bg-gold-accent"></span>
          <span className="text-4xl text-[#6a4c93] font-black italic">الدرس الأول</span>
          <span className="h-2 w-48 bg-gold-accent"></span>
        </div>
      </div>

      {/* إطار الصورة التاريخية (صورة أعضاء مجلس قيادة الثورة) */}
      <div className="max-w-5xl mx-auto border-12 border-[#4b2c5e] shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative group overflow-hidden rounded-lg">
        <img 
          src="/images/1.jpg" 
          alt="ثورة يوليو المجيدة"
          className="w-full h-137.5 object-cover filter sepia-[0.3] brightness-90 shadow-inner"
        />
        <div className="absolute bottom-0 inset-x-0 bg-[#4b2c5e]/90 text-[#f3e5f5] py-8 text-center border-t-4 border-gold-accent">
          <p className="font-black text-3xl">مجلس قيادة الثورة: فجر جديد لمصر الحديثة</p>
        </div>
      </div>

      {/* المحتوى التاريخي بخط ضخم وعريض جداً */}
      <div className="max-w-5xl mx-auto space-y-12 px-6">
        
        {/* تنظيم الضباط الأحرار في لوحة ذهبية */}
        <section className="border-r-12 border-gold-accent pr-10">
          <h2 className="text-5xl font-black text-[#4b2c5e] mb-8">تنظيم الضباط الأحرار</h2>
          <div className="text-4xl text-black leading-[2.4] font-bold text-justify space-y-6">
            <p>• أسسه البطل جمال عبد الناصر من مجموعة من ضباط الجيش المصري.</p>
            <p>• هدفه التخلص من الفساد وتحرير مصر من الاحتلال البريطاني.</p>
          </div>
        </section>

        {/* أهداف الثورة في لوحة بنفسجية ملكية */}
        <section className="bg-[#f3e5f5] p-12 border-4 border-[#4b2c5e] shadow-inner relative rounded-xl">
          <div className="absolute top-0 left-0 w-16 h-16 border-t-8 border-l-8 border-gold-accent opacity-40"></div>
          <h2 className="text-5xl font-black text-[#4b2c5e] mb-10 text-center">أهداف الثورة الستة</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-3xl font-black text-[#2e1a39]">
            <p>1. القضاء على الاستعمار.</p>
            <p>2. القضاء على الإقطاع.</p>
            <p>3. القضاء على الاحتكار.</p>
            <p>4. إقامة جيش وطني قوي.</p>
            <p>5. إقامة عدالة اجتماعية.</p>
            <p>6. إقامة حياة ديمقراطية سليمة.</p>
          </div>
        </section>

        {/* إنجازات الثورة */}
        <section className="space-y-8">
          <h2 className="text-5xl font-black text-[#4b2c5e] border-b-4 border-gold-accent inline-block pb-2">أهم الإنجازات</h2>
          <div className="text-3xl text-black leading-[2.2] font-bold space-y-6">
             <p>• <span className="text-[#4b2c5e]">اجتماعياً:</span> صدور قانون الإصلاح الزراعي الأول.</p>
             <p>• <span className="text-[#4b2c5e]">سياسياً:</span> تأميم شركة قناة السويس وإلغاء الملكية وإعلان الجمهورية.</p>
             <p>• <span className="text-[#4b2c5e]">عسكرياً:</span> بناء السد العالي وتطوير القوات المسلحة.</p>
          </div>
        </section>
      </div>

      {/* أزرار التنقل التاريخية */}
      <div className="flex justify-center gap-10 pt-16">
        <a 
          href="/unit1" 
          className="bg-[#4b2c5e] text-white px-16 py-6 border-4 border-gold-accent font-black text-3xl shadow-[10px_10px_0px_#d4af37] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all cursor-pointer"
        >
          العودة للوحدة
        </a>
      </div>
    </div>
  );
}