interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">المساعدة والدعم</h2>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-5 text-white shadow-lg">
          <h3 className="text-white mb-3">هل تحتاج مساعدة؟</h3>
          <p className="text-sm text-white/90 mb-4">نحن هنا لمساعدتك على مدار الساعة</p>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">📞</span>
              <span className="text-xs">اتصل بنا</span>
            </button>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">💬</span>
              <span className="text-xs">دردشة مباشرة</span>
            </button>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الأسئلة الشائعة</h3>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كيف أطلب خدمة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                يمكنك طلب الخدمة من خلال الضغط على زر "طلب جديد" في الشريط السفلي، ثم اختيار نوع الخدمة وملء البيانات المطلوبة.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كم تستغرق الخدمة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                تختلف المدة حسب نوع الخدمة. غسيل السيارة يستغرق 30-60 دقيقة، بينما تنظيف المنزل قد يستغرق 2-4 ساعات.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل يمكنني إلغاء الطلب؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، يمكنك إلغاء الطلب قبل وصول مقدم الخدمة بساعة على الأقل دون أي رسوم.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                ما هي طرق الدفع المتاحة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                حالياً نوفر الدفع النقدي عند الاستلام. قريباً سنضيف طرق دفع إلكترونية.
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التواصل</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📧</span>
              <div>
                <p className="text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-800">support@wasily.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📱</span>
              <div>
                <p className="text-gray-600">رقم الجوال</p>
                <p className="text-gray-800">920000000</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">⏰</span>
              <div>
                <p className="text-gray-600">ساعات العمل</p>
                <p className="text-gray-800">24/7 على مدار الساعة</p>
              </div>
            </div>
          </div>
        </div>

        {/* Report Issue */}
        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4 transition-all shadow-md">
          الإبلاغ عن مشكلة
        </button>
      </div>
    </div>
  );
}
