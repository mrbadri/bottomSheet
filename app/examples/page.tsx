"use client";

import { BottomSheet, bottomSheetAPI } from "@/features/bottom-sheet";

export default function ExamplesPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            نمونه‌های استفاده از Bottom Sheet
          </h1>
          <p className="text-gray-600">
            مثال‌های مختلف برای استفاده در پروژه‌های واقعی
          </p>
        </div>

        {/* Examples Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Example 1: User Profile */}
          <ExampleCard
            title="پروفایل کاربر"
            description="نمایش اطلاعات کاربر"
            emoji="👤"
            onClick={() => openUserProfile()}
          />

          {/* Example 2: Product Details */}
          <ExampleCard
            title="جزئیات محصول"
            description="نمایش مشخصات کامل"
            emoji="🛍️"
            onClick={() => openProductDetails()}
          />

          {/* Example 3: Multi-step Form */}
          <ExampleCard
            title="فرم چند مرحله‌ای"
            description="ثبت‌نام به صورت wizard"
            emoji="📝"
            onClick={() => openMultiStepForm()}
          />

          {/* Example 4: Filters */}
          <ExampleCard
            title="فیلترها"
            description="فیلتر کردن لیست محصولات"
            emoji="🔍"
            onClick={() => openFilters()}
          />

          {/* Example 5: Settings */}
          <ExampleCard
            title="تنظیمات"
            description="منوی تنظیمات اپلیکیشن"
            emoji="⚙️"
            onClick={() => openSettings()}
          />

          {/* Example 6: Share */}
          <ExampleCard
            title="اشتراک‌گذاری"
            description="شبکه‌های اجتماعی"
            emoji="🔗"
            onClick={() => openShare()}
          />

          {/* Example 7: Comments */}
          <ExampleCard
            title="کامنت‌ها"
            description="نمایش نظرات"
            emoji="💬"
            onClick={() => openComments()}
          />

          {/* Example 8: Location Picker */}
          <ExampleCard
            title="انتخاب آدرس"
            description="انتخاب از نقشه"
            emoji="📍"
            onClick={() => openLocationPicker()}
          />

          {/* Example 9: Image Gallery */}
          <ExampleCard
            title="گالری تصاویر"
            description="نمایش تصاویر بیشتر"
            emoji="🖼️"
            onClick={() => openGallery()}
          />
        </div>

        {/* Code Examples */}
        <div className="mt-12 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">نمونه کدها</h2>

          <CodeExample
            title="1. باز کردن ساده"
            code={`import { bottomSheetAPI } from '@/features/bottom-sheet';

// در یک کامپوننت
const handleClick = () => {
  bottomSheetAPI.open('user-profile', {
    userId: 123,
    name: 'علی احمدی'
  });
};`}
          />

          <CodeExample
            title="2. فرم چند مرحله‌ای"
            code={`// مرحله اول
bottomSheetAPI.open('step1');

// در کامپوننت Step1، رفتن به مرحله بعد:
const goToStep2 = () => {
  const formData = { name: 'علی', email: 'ali@example.com' };
  bottomSheetAPI.open('step2', { formData });
};

// در Step2، رفتن به مرحله سوم:
const goToStep3 = () => {
  bottomSheetAPI.open('step3', { 
    ...previousData,
    phone: '09123456789'
  });
};

// بازگشت با دکمه Back مرورگر به مراحل قبل`}
          />

          <CodeExample
            title="3. استفاده از Hook"
            code={`import { useBottomSheetHistory } from '@/features/bottom-sheet';

function MyComponent() {
  const { pushState, goBack, canGoBack } = useBottomSheetHistory({
    onStateChange: (state) => {
      console.log('State changed:', state);
      // انجام عملیات دلخواه
    }
  });

  const openSheet = () => {
    pushState({
      isOpen: true,
      content: 'custom-content',
      data: { /* ... */ }
    });
  };

  return (
    <>
      <button onClick={openSheet}>Open</button>
      {canGoBack() && <button onClick={goBack}>Back</button>}
    </>
  );
}`}
          />
        </div>
      </div>

      {/* Bottom Sheet Component */}
      <BottomSheet />
    </div>
  );
}

// Helper Components
interface ExampleCardProps {
  title: string;
  description: string;
  emoji: string;
  onClick: () => void;
}

function ExampleCard({ title, description, emoji, onClick }: ExampleCardProps) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-left group"
    >
      <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
        {emoji}
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </button>
  );
}

interface CodeExampleProps {
  title: string;
  code: string;
}

function CodeExample({ title, code }: CodeExampleProps) {
  return (
    <div className="bg-gray-900 rounded-xl p-6">
      <h3 className="text-white font-bold mb-4">{title}</h3>
      <pre className="text-sm text-gray-300 overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// Example Functions
function openUserProfile() {
  bottomSheetAPI.open("user-profile", {
    user: {
      id: 1,
      name: "علی احمدی",
      email: "ali@example.com",
      phone: "09123456789",
      bio: "توسعه‌دهنده فرانت‌اند",
      location: "تهران، ایران",
    },
  });
}

function openProductDetails() {
  bottomSheetAPI.open("product-details", {
    product: {
      id: 101,
      name: "گوشی موبایل سامسونگ",
      price: "15,000,000 تومان",
      description: "گوشی هوشمند با بهترین امکانات",
      specs: [
        "حافظه داخلی 128GB",
        "رم 8GB",
        "دوربین 64 مگاپیکسل",
        "باتری 5000 میلی‌آمپر",
      ],
      colors: ["مشکی", "آبی", "سفید"],
      inStock: true,
    },
  });
}

function openMultiStepForm() {
  bottomSheetAPI.open("form-step1");
}

function openFilters() {
  bottomSheetAPI.open("filters", {
    categories: ["الکترونیک", "پوشاک", "کتاب", "خانه"],
    priceRange: { min: 0, max: 100000000 },
    brands: ["سامسونگ", "اپل", "ال جی", "شیائومی"],
  });
}

function openSettings() {
  bottomSheetAPI.open("settings", {
    sections: [
      {
        title: "عمومی",
        items: ["زبان", "تم", "اعلان‌ها"],
      },
      {
        title: "حساب کاربری",
        items: ["ویرایش پروفایل", "تغییر رمز عبور", "حریم خصوصی"],
      },
      {
        title: "درباره",
        items: ["نسخه اپلیکیشن", "شرایط استفاده", "تماس با ما"],
      },
    ],
  });
}

function openShare() {
  bottomSheetAPI.open("share", {
    url: "https://example.com/product/123",
    title: "محصول فوق‌العاده",
    networks: [
      { name: "تلگرام", icon: "📱" },
      { name: "واتساپ", icon: "💬" },
      { name: "توییتر", icon: "🐦" },
      { name: "لینکدین", icon: "💼" },
    ],
  });
}

function openComments() {
  bottomSheetAPI.open("comments", {
    comments: [
      {
        id: 1,
        user: "محمد رضایی",
        text: "محصول عالی بود، پیشنهاد می‌کنم",
        date: "2 ساعت پیش",
        likes: 12,
      },
      {
        id: 2,
        user: "سارا احمدی",
        text: "قیمت مناسبی داره",
        date: "5 ساعت پیش",
        likes: 8,
      },
      {
        id: 3,
        user: "رضا محمدی",
        text: "کیفیت ساخت خوبه",
        date: "1 روز پیش",
        likes: 15,
      },
    ],
  });
}

function openLocationPicker() {
  bottomSheetAPI.open("location-picker", {
    currentLocation: {
      lat: 35.6892,
      lng: 51.389,
      address: "تهران، خیابان ولیعصر",
    },
  });
}

function openGallery() {
  bottomSheetAPI.open("gallery", {
    images: [
      { id: 1, url: "/placeholder1.jpg", title: "تصویر 1" },
      { id: 2, url: "/placeholder2.jpg", title: "تصویر 2" },
      { id: 3, url: "/placeholder3.jpg", title: "تصویر 3" },
      { id: 4, url: "/placeholder4.jpg", title: "تصویر 4" },
    ],
  });
}
