interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">الشروط والأحكام</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div>
            <h3 className="text-gray-800 mb-2">1. قبول الشروط</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              باستخدامك لتطبيق غسيلي، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا لم توافق على هذه الشروط، يرجى عدم استخدام التطبيق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">2. الخدمات المقدمة</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نوفر منصة لربط العملاء بمقدمي خدمات الغسيل والتنظيف. نحن لا نقدم الخدمات بشكل مباشر ولسنا مسؤولين عن جودة الخدمة المقدمة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">3. التسجيل والحساب</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              يجب عليك تقديم معلومات دقيقة وكاملة عند التسجيل. أنت مسؤول عن الحفاظ على سرية حسابك وكلمة المرور.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">4. الحجز والإلغاء</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              يمكنك إلغاء طلبك قبل ساعة واحدة على الأقل من الموعد المحدد دون رسوم. الإلغاءات المتأخرة قد تخضع لرسوم إلغاء.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">5. الأسعار والدفع</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              جميع الأسعار المعروضة شاملة لضريبة القيمة المضافة. نحتفظ بالحق في تغيير الأسعار في أي وقت دون إشعار مسبق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">6. المسؤولية</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              لا نتحمل المسؤولية عن أي أضرار أو خسائر ناتجة عن استخدام خدماتنا. مسؤوليتنا محدودة بقيمة الخدمة المطلوبة.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">7. الاستخدام المقبول</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              يحظر استخدام التطبيق لأي أغراض غير قانونية أو محظورة. نحتفظ بالحق في تعليق أو إنهاء حسابك في حالة الانتهاك.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">8. التعديلات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">9. القانون الحاكم</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              تخضع هذه الشروط لقوانين المملكة العربية السعودية، وتحل أي نزاعات في المحاكم المختصة.
            </p>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 mt-6">
            <p className="text-sm text-gray-700">
              <span className="text-gray-800">آخر تحديث:</span> 27 نوفمبر 2024
            </p>
            <p className="text-sm text-gray-600 mt-2">
              للاستفسارات حول الشروط والأحكام، يرجى التواصل معنا على legal@wasily.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
