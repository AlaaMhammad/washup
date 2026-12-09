interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">سياسة الخصوصية</h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="space-y-6">
          <div>
            <h3 className="text-gray-800 mb-2">1. جمع المعلومات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نقوم بجمع المعلومات التي تقدمها لنا عند التسجيل أو طلب الخدمات، مثل الاسم والبريد الإلكتروني ورقم الجوال والعنوان.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">2. استخدام المعلومات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم المعلومات المجمعة لتقديم وتحسين خدماتنا، والتواصل معك بشأن طلباتك، وإرسال العروض الترويجية.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">3. مشاركة المعلومات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              لا نقوم ببيع أو تأجير معلوماتك الشخصية لأطراف ثالثة. نشارك المعلومات فقط مع مقدمي الخدمات المعتمدين لدينا.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">4. حماية البيانات</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم إجراءات أمنية متقدمة لحماية معلوماتك من الوصول غير المصرح به أو التعديل أو الإفصاح أو التدمير.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">5. الكوكيز</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              نستخدم الكوكيز وتقنيات مشابهة لتحسين تجربتك وتحليل استخدام التطبيق. يمكنك التحكم في الكوكيز من إعدادات المتصفح.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">6. حقوقك</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              لديك الحق في الوصول إلى معلوماتك الشخصية وتصحيحها أو حذفها. يمكنك الاتصال بنا في أي وقت لممارسة هذه الحقوق.
            </p>
          </div>

          <div>
            <h3 className="text-gray-800 mb-2">7. تحديثات السياسة</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              قد نقوم بتحديث هذه السياسة من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو إشعار في التطبيق.
            </p>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 mt-6">
            <p className="text-sm text-gray-700">
              <span className="text-gray-800">آخر تحديث:</span> 27 نوفمبر 2024
            </p>
            <p className="text-sm text-gray-600 mt-2">
              للاستفسارات حول سياسة الخصوصية، يرجى التواصل معنا على privacy@wasily.com
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
