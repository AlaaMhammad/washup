interface SettingsProps {
  onBack: () => void;
}

export function Settings({ onBack }: SettingsProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">الإعدادات</h2>
      </div>

      <div className="space-y-4">
        {/* Notifications */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الإشعارات</h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">إشعارات الطلبات</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">إشعارات العروض</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">إشعارات البريد الإلكتروني</span>
              <input type="checkbox" className="w-5 h-5 text-blue-600 rounded" />
            </label>
          </div>
        </div>

        {/* Language */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">اللغة</h3>
          <select className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-200 focus:border-blue-500 focus:outline-none">
            <option value="ar">العربية</option>
            <option value="en">English</option>
          </select>
        </div>

        {/* Privacy */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الخصوصية</h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">مشاركة الموقع</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">حفظ سجل الطلبات</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
            </label>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التطبيق</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">الإصدار</span>
              <span className="text-gray-800">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">آخر تحديث</span>
              <span className="text-gray-800">2024-11-27</span>
            </div>
          </div>
        </div>

        <button className="w-full bg-red-50 hover:bg-red-100 text-red-600 rounded-xl py-4 transition-all border border-red-200">
          مسح جميع البيانات
        </button>
      </div>
    </div>
  );
}
