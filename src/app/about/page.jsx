export default function AboutPage() {
  return (
    <div className="space-y-16 py-10">
      {/* عنوان الصفحة ضخم وواضح جداً */}
      <div className="text-center space-y-8">
        <h1 className="text-8xl font-black text-[#4b2c5e] drop-shadow-md tracking-tight">
          عن المنصة التعليمية
        </h1>
        <div className="flex justify-center items-center gap-8">
          <span className="h-2 w-40 bg-[#b08d21]"></span>
          <span className="text-4xl text-[#6a4c93] font-black italic">رسالة العلم والتاريخ</span>
          <span className="h-2 w-40 bg-[#b08d21]"></span>
        </div>
      </div>

      {/* المحتوى النصي بمقاس خط كبير جداً وواضح */}
      <div className="max-w-6xl mx-auto space-y-12 px-8">
        
        {/* قسم الرؤية */}
        <section className="bg-[#fdfaf3] border-r-15 border-[#4b2c5e] p-12 shadow-md rounded-sm">
          <h2 className="text-5xl font-black text-[#4b2c5e] mb-8 underline decoration-[#b08d21] underline-offset-12">
            رؤيتنا:
          </h2>
          <p className="text-4xl font-bold text-gray-800 leading-[1.9]">
            تهدف هذه المنصة إلى تبسيط مادة التاريخ لطلابنا الأعزاء، وربطهم بماضي مصر العريق بأسلوب رقمي حديث وتفاعلي يسهل عملية التحصيل الدراسي.
          </p>
        </section>

        {/* قسم الأهداف */}
        <section className="bg-[#fdfaf3] border-r-15 border-[#b08d21] p-12 shadow-md rounded-sm">
          <h2 className="text-5xl font-black text-[#4b2c5e] mb-8 underline decoration-[#4b2c5e] underline-offset-12">
            أهداف الموقع:
          </h2>
          <ul className="text-4xl font-bold text-gray-800 space-y-8 leading-relaxed">
            <li className="flex items-start gap-5">
              <span className="text-[#b08d21] mt-1">●</span>
              <span>شرح وافي ومبسط لدروس الوحدة الثالثة (تاريخ مصر الحديث).</span>
            </li>
            <li className="flex items-start gap-5">
              <span className="text-[#b08d21] mt-1">●</span>
              <span>توفير اختبارات تفاعلية لقياس مدى استيعاب الطلاب.</span>
            </li>
            <li className="flex items-start gap-5">
              <span className="text-[#b08d21] mt-1">●</span>
              <span>تقديم المادة العلمية بصورة بصرية مريحة وجذابة تليق بعظمة تاريخنا.</span>
            </li>
          </ul>
        </section>
      </div>

      {/* عبارة ختامية بدلاً من الأسماء */}
      <div className="text-center pt-16">
        <p className="text-5xl font-black text-[#4b2c5e] italic drop-shadow-sm">
          مع تمنياتنا لجميع الطلاب بالنجاح والتفوق الباهر
        </p>
      </div>
    </div>
  );
}