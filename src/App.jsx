import React from 'react'

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        className="relative w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-[#064e3b] to-[#10b981] text-white"
        style={{
          background: 'linear-gradient(135deg, #064e3b 0%, #10b981 100%)',
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              دوره جامع AI Coding ایران
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl md:text-3xl mb-12 text-gray-100 leading-relaxed">
              بدون کدنویسی سنتی | فقط با هوش مصنوعی | درآمد دلاری در ۱۰۰ روز
            </p>

            {/* Buttons Container */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button className="btn-primary w-full sm:w-auto">
                شروع کنید
              </button>
              <button className="btn-secondary w-full sm:w-auto">
                اطلاعات بیشتر
              </button>
            </div>

            {/* WhatsApp Button */}
            <div className="mt-8">
              <a
                href="https://wa.me/989123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-block"
              >
                تماس مستقیم در واتس‌اپ
              </a>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            className="w-full h-24 text-white"
            fill="currentColor"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" />
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" />
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" />
          </svg>
        </div>
      </section>

      {/* Additional Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">
              چرا دوره ما؟
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="p-6 rounded-lg border-2 border-[#10b981] hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  یادگیری سریع
                </h3>
                <p className="text-gray-600">
                  بدون نیاز به کدنویسی سنتی، با هوش مصنوعی کد بنویسید
                </p>
              </div>
              <div className="p-6 rounded-lg border-2 border-[#10b981] hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  درآمد دلاری
                </h3>
                <p className="text-gray-600">
                  در ۱۰۰ روز به درآمد دلاری برسید
                </p>
              </div>
              <div className="p-6 rounded-lg border-2 border-[#10b981] hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  جامع و کامل
                </h3>
                <p className="text-gray-600">
                  دوره‌ای کامل برای تبدیل شدن به AI Developer
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#064e3b] text-white py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-300">
            © ۱۴۰۳ دوره جامع AI Coding ایران. تمامی حقوق محفوظ است.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

