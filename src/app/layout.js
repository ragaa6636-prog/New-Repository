import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-[#dfd7bf] text-[#2d1b36] min-h-screen flex flex-col antialiased">
        
        {/* الشريط العلوي: توزيع (أقصى اليمين - أقصى الشمال) بخطوط ضخمة */}
        <header className="bg-[#4b2c5e] text-[#f3e5f5] shadow-2xl border-b-8 border-[#b08d21] sticky top-0 z-50 w-full">
          <nav className="w-full px-12 py-8 flex justify-between items-center">
            
            {/* أقصى اليمين: عنوان المنصة العملاق */}
            <div className="flex items-center gap-6 shrink-0">
              <span className="text-6xl">📜</span>
              <div className="text-5xl font-black border-r-8 border-[#b08d21] pr-6 leading-none">
                 منصة RMS التعليمية
              </div>
            </div>
            
            {/* أقصى الشمال: الروابط الواضحة جداً (كلها شكل واحد) */}
            <ul className="flex gap-16 font-black text-3xl items-center shrink-0">
              <li><a href="/" className="hover:text-[#b08d21] transition-all">الرئيسية</a></li>
              <li><a href="/about" className="hover:text-[#b08d21] transition-all">عن الموقع</a></li>
              <li><a href="/unit1" className="hover:text-[#b08d21] transition-all">دروس الوحدة</a></li>
              <li><a href="/exam" className="hover:text-[#b08d21] transition-all">اختبر معلوماتك</a></li>
            </ul>
          </nav>
        </header>
        
        {/* المحتوى الرئيسي بتصميم المخطوطة الأثرية */}
        <main className="grow flex items-center justify-center p-8">
          <div className="w-full max-w-375 bg-[#f9f5eb] border-4 border-[#c2b697] shadow-2xl p-16 relative rounded-sm min-h-[80vh]">
            
            {/* زخارف الأركان الملكية العريضة */}
            <div className="absolute top-0 left-0 w-28 h-28 border-t-12 border-l-12 border-[#4b2c5e] m-6 opacity-50"></div>
            <div className="absolute top-0 right-0 w-28 h-28 border-t-12 border-r-12 border-[#4b2c5e] m-6 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-28 h-28 border-b-12 border-l-12 border-[#4b2c5e] m-6 opacity-50"></div>
            <div className="absolute bottom-0 right-0 w-28 h-28 border-b-12 border-r-12 border-[#4b2c5e] m-6 opacity-50"></div>

            <div className="relative z-10">
              {children}
            </div>
          </div>
        </main>

        {/* الشريط السفلي: مصغر وهادئ كالمطلوب */}
        <footer className="bg-[#2e1a39] text-[#f3e5f5] py-8 border-t-[6px] border-[#4b2c5e]">
          <div className="container mx-auto text-center">
            <div className="flex justify-center items-center gap-10">
              <p className="text-3xl font-black italic">إعداد: رجاء محمد سيد</p>
              <div className="h-8 w-0.5 bg-[#b08d21] opacity-40"></div>
              <p className="text-2xl font-bold opacity-80">تحت إشراف د/ أمل حسان</p>
            </div>
          </div>
        </footer>

      </body>
    </html>
  );
}