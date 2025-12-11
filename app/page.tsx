"use client";

import { BottomSheet, bottomSheetAPI } from "@/features/bottom-sheet";
import Link from "next/link";

export default function Home() {
  const openBottomSheet = () => {
    bottomSheetAPI.open("step1");
  };

  const openDetails = () => {
    bottomSheetAPI.open("details", {
      title: "نمونه داده",
      description: "این یک نمونه از داده‌های ارسالی است",
      timestamp: new Date().toISOString(),
      items: ["آیتم ۱", "آیتم ۲", "آیتم ۳"],
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Bottom Sheet با پترن Memento
          </h1>
          <p className="text-gray-600 text-lg mb-4">
            این کامپوننت از پترن Memento برای مدیریت تاریخچه state ها استفاده
            می‌کند
          </p>
          <Link
            href="/examples"
            className="inline-block bg-purple-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-600 transition-colors"
          >
            مشاهده نمونه‌های بیشتر →
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              پترن Memento
            </h3>
            <p className="text-gray-600">
              ذخیره‌سازی و بازیابی state های مختلف به صورت خودکار
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-3xl mb-3">⬅️</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Browser History
            </h3>
            <p className="text-gray-600">
              اتصال با تاریخچه مرورگر و پشتیبانی از دکمه Back
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-3xl mb-3">📚</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              چند مرحله‌ای
            </h3>
            <p className="text-gray-600">
              قابلیت مدیریت bottom sheet های متعدد به صورت پشته‌ای
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-3xl mb-3">💾</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              State Management
            </h3>
            <p className="text-gray-600">
              مدیریت هوشمند state با امکان undo و redo
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">امتحان کنید</h2>
          <div className="space-y-4">
            <button
              onClick={openBottomSheet}
              className="w-full bg-linear-to-r from-blue-500 to-indigo-600 text-white py-4 px-6 rounded-lg font-medium text-lg hover:from-blue-600 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
            >
              باز کردن Bottom Sheet (چند مرحله‌ای)
            </button>

            <button
              onClick={openDetails}
              className="w-full bg-linear-to-r from-purple-500 to-pink-600 text-white py-4 px-6 rounded-lg font-medium text-lg hover:from-purple-600 hover:to-pink-700 transition-all shadow-md hover:shadow-lg"
            >
              باز کردن جزئیات (با داده)
            </button>
          </div>

          {/* Instructions */}
          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-bold text-blue-900 mb-2">📝 راهنما:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• روی دکمه‌ها کلیک کنید تا bottom sheet باز شود</li>
              <li>• در حالت چند مرحله‌ای، به مراحل بعدی بروید</li>
              <li>• با دکمه Back مرورگر به مراحل قبلی برگردید</li>
              <li>• تمام state ها با پترن Memento مدیریت می‌شوند</li>
            </ul>
          </div>
        </div>

        {/* Code Example */}
        <div className="mt-8 bg-gray-900 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-lg font-bold mb-4">نحوه استفاده:</h3>
          <pre className="text-sm overflow-x-auto">
            {`import { bottomSheetAPI } from '@/features/bottom-sheet';

// باز کردن bottom sheet
bottomSheetAPI.open('step1');

// باز کردن با داده
bottomSheetAPI.open('details', { 
  title: 'عنوان',
  data: {...}
});

// بستن
bottomSheetAPI.close();`}
          </pre>
        </div>
      </div>

      {/* Bottom Sheet Component */}
      <BottomSheet />
    </div>
  );
}
