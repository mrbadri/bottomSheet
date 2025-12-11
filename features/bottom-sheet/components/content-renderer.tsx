"use client";

import { bottomSheetAPI } from "../index";

interface ContentProps {
  data?: any;
}

export function UserProfileContent({ data }: ContentProps) {
  const user = data?.user;

  return (
    <div className="py-4">
      <div className="flex items-center mb-6">
        <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-3xl text-white font-bold">
          {user?.name?.[0]}
        </div>
        <div className="mr-4">
          <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
          <p className="text-gray-600">{user?.bio}</p>
        </div>
      </div>

      <div className="space-y-4">
        <InfoRow icon="📧" label="ایمیل" value={user?.email} />
        <InfoRow icon="📱" label="موبایل" value={user?.phone} />
        <InfoRow icon="📍" label="موقعیت" value={user?.location} />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button className="bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600">
          ویرایش پروفایل
        </button>
        <button className="bg-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-300">
          تنظیمات
        </button>
      </div>
    </div>
  );
}

export function ProductDetailsContent({ data }: ContentProps) {
  const product = data?.product;

  const handleBuyNow = () => {
    bottomSheetAPI.open("checkout", { product });
  };

  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">{product?.name}</h2>
      <p className="text-3xl font-bold text-blue-600 mb-4">{product?.price}</p>

      <p className="text-gray-600 mb-6">{product?.description}</p>

      <div className="mb-6">
        <h3 className="font-bold text-gray-900 mb-3">مشخصات:</h3>
        <div className="space-y-2">
          {product?.specs?.map((spec: string, index: number) => (
            <div key={index} className="flex items-center text-gray-700">
              <span className="text-green-500 ml-2">✓</span>
              {spec}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-bold text-gray-900 mb-3">رنگ‌های موجود:</h3>
        <div className="flex gap-2">
          {product?.colors?.map((color: string, index: number) => (
            <button
              key={index}
              className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-blue-500 transition-colors"
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleBuyNow}
        className="w-full bg-green-500 text-white py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors"
      >
        {product?.inStock ? "خرید محصول" : "ناموجود"}
      </button>
    </div>
  );
}

export function FormStep1Content() {
  const handleNext = () => {
    bottomSheetAPI.open("form-step2", {
      name: "علی احمدی",
      email: "ali@example.com",
    });
  };

  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">مرحله 1: اطلاعات شخصی</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            نام و نام خانوادگی
          </label>
          <input
            type="text"
            placeholder="نام خود را وارد کنید"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ایمیل
          </label>
          <input
            type="email"
            placeholder="email@example.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
      <button
        onClick={handleNext}
        className="w-full mt-6 bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600"
      >
        مرحله بعد
      </button>
    </div>
  );
}

export function FormStep2Content({ data }: ContentProps) {
  const handleNext = () => {
    bottomSheetAPI.open("form-step3", {
      ...data,
      phone: "09123456789",
    });
  };

  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">مرحله 2: اطلاعات تماس</h2>
      <div className="bg-gray-100 p-3 rounded-lg mb-4">
        <p className="text-sm text-gray-600">
          نام: <span className="font-medium">{data?.name}</span>
        </p>
        <p className="text-sm text-gray-600">
          ایمیل: <span className="font-medium">{data?.email}</span>
        </p>
      </div>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            شماره موبایل
          </label>
          <input
            type="tel"
            placeholder="09123456789"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            شماره ثابت
          </label>
          <input
            type="tel"
            placeholder="02112345678"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
      <button
        onClick={handleNext}
        className="w-full mt-6 bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600"
      >
        مرحله بعد
      </button>
    </div>
  );
}

export function FormStep3Content({ data }: ContentProps) {
  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">مرحله 3: تایید نهایی</h2>
      <div className="bg-gradient-to-br from-green-50 to-blue-50 p-4 rounded-lg mb-6">
        <h3 className="font-bold text-gray-900 mb-3">خلاصه اطلاعات:</h3>
        <div className="space-y-2 text-sm">
          <p>
            نام: <span className="font-medium">{data?.name}</span>
          </p>
          <p>
            ایمیل: <span className="font-medium">{data?.email}</span>
          </p>
          <p>
            موبایل: <span className="font-medium">{data?.phone}</span>
          </p>
        </div>
      </div>
      <button className="w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600">
        تایید و ثبت نهایی
      </button>
    </div>
  );
}

export function FiltersContent({ data }: ContentProps) {
  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">فیلترها</h2>

      <div className="mb-6">
        <h3 className="font-medium text-gray-900 mb-3">دسته‌بندی</h3>
        <div className="grid grid-cols-2 gap-2">
          {data?.categories?.map((cat: string, i: number) => (
            <button
              key={i}
              className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="font-medium text-gray-900 mb-3">برند</h3>
        <div className="space-y-2">
          {data?.brands?.map((brand: string, i: number) => (
            <label key={i} className="flex items-center">
              <input type="checkbox" className="ml-2" />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600">
        اعمال فیلتر
      </button>
    </div>
  );
}

export function SettingsContent({ data }: ContentProps) {
  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">تنظیمات</h2>
      <div className="space-y-4">
        {data?.sections?.map((section: any, i: number) => (
          <div key={i} className="border-b border-gray-200 pb-4">
            <h3 className="font-bold text-gray-900 mb-2">{section.title}</h3>
            <div className="space-y-1">
              {section.items?.map((item: string, j: number) => (
                <button
                  key={j}
                  className="block w-full text-right py-2 px-3 hover:bg-gray-100 rounded-lg text-gray-700"
                >
                  {item} ←
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ShareContent({ data }: ContentProps) {
  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">اشتراک‌گذاری</h2>
      <div className="bg-gray-100 p-4 rounded-lg mb-6">
        <p className="text-sm text-gray-600 mb-1">{data?.title}</p>
        <p className="text-xs text-gray-500 break-all">{data?.url}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {data?.networks?.map((network: any, i: number) => (
          <button
            key={i}
            className="flex items-center justify-center gap-2 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium"
          >
            <span className="text-2xl">{network.icon}</span>
            {network.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function CommentsContent({ data }: ContentProps) {
  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">
        نظرات ({data?.comments?.length})
      </h2>
      <div className="space-y-4 mb-6">
        {data?.comments?.map((comment: any) => (
          <div key={comment.id} className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900">{comment.user}</span>
              <span className="text-xs text-gray-500">{comment.date}</span>
            </div>
            <p className="text-gray-700 mb-2">{comment.text}</p>
            <div className="flex items-center text-sm text-gray-500">
              <button className="flex items-center hover:text-blue-500">
                ❤️ {comment.likes}
              </button>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600">
        افزودن نظر
      </button>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
      <span className="text-2xl ml-3">{icon}</span>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-gray-900 font-medium">{value}</p>
      </div>
    </div>
  );
}
