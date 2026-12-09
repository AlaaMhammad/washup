import { useState } from 'react';
import { Order } from '../App';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'in-progress':
        return 'جاري التنفيذ';
      case 'pending':
        return 'قيد الانتظار';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'car':
        return 'غسيل سيارة';
      case 'clothes':
        return 'غسيل ملابس';
      case 'home':
        return 'تنظيف منزل';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
      case 'car':
        return '🚗';
      case 'clothes':
        return '👔';
      case 'home':
        return '🏠';
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Filter orders based on active filter
  const filteredOrders = sortedOrders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">طلباتي</h2>
        <p className="text-gray-600">تاريخ جميع طلباتك</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
            activeFilter === 'all' 
              ? 'bg-blue-600 text-white shadow-sm' 
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          الكل ({orders.length})
        </button>
        <button 
          onClick={() => setActiveFilter('in-progress')}
          className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
            activeFilter === 'in-progress' 
              ? 'bg-blue-600 text-white shadow-sm' 
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          جاري التنفيذ ({orders.filter(o => o.status === 'in-progress' || o.status === 'pending').length})
        </button>
        <button 
          onClick={() => setActiveFilter('completed')}
          className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
            activeFilter === 'completed' 
              ? 'bg-blue-600 text-white shadow-sm' 
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          مكتمل ({orders.filter(o => o.status === 'completed').length})
        </button>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-12">
          <span className="text-6xl block mb-4">📋</span>
          <p className="text-gray-600 mb-2">لا توجد طلبات بعد</p>
          <p className="text-sm text-gray-500">ابدأ بطلب خدمة جديدة</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => (
            <div
              key={order.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-gray-100 p-3 rounded-xl">
                      <span className="text-2xl">{getServiceIcon(order.serviceType)}</span>
                    </div>
                    <div>
                      <p className="text-gray-800 mb-1">{getServiceName(order.serviceType)}</p>
                      <p className="text-sm text-gray-600">
                        {order.date} - {order.time}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <div className="flex items-start gap-2">
                    <span className="text-gray-500">📍</span>
                    <p className="text-sm text-gray-700 flex-1">{order.address}</p>
                  </div>
                </div>

                {order.details && (
                  <div className="mb-3">
                    <p className="text-xs text-gray-500 mb-1">التفاصيل:</p>
                    <p className="text-sm text-gray-700">{order.details}</p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <span className="text-blue-600">{order.price} ريال</span>
                    {order.status === 'completed' && (
                      <span className="text-xs text-gray-500">• مدفوع</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {order.status === 'completed' && (
                      <button className="text-sm text-blue-600 hover:text-blue-700 px-3 py-1 hover:bg-blue-50 rounded-lg transition-colors" onClick={() => onReorder(order)}>
                        إعادة الطلب
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary Card */}
      {orders.length > 0 && (
        <div className="mt-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-5 border border-purple-100">
          <p className="text-sm text-gray-700 mb-3">إحصائيات الطلبات</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-2xl text-purple-600 mb-1">
                {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)} ريال
              </p>
              <p className="text-xs text-gray-600">إجمالي الإنفاق</p>
            </div>
            <div>
              <p className="text-2xl text-blue-600 mb-1">
                {orders.filter(o => o.status === 'completed').length}
              </p>
              <p className="text-xs text-gray-600">طلبات مكتملة</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}