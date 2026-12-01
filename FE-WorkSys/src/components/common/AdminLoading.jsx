import React from 'react';

export default function AdminLoading({ message = 'Đang tải dữ liệu...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3 text-on-surface-variant">
      <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}
