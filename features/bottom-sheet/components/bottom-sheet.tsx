"use client";

import { useEffect, useState } from "react";
import { useBottomSheetHistory } from "../hooks/use-bottom-sheet-history";
import { BottomSheetState } from "../memento/bottom-sheet-memento";
import {
  UserProfileContent,
  ProductDetailsContent,
  FormStep1Content,
  FormStep2Content,
  FormStep3Content,
  FiltersContent,
  SettingsContent,
  ShareContent,
  CommentsContent,
} from "./content-renderer";

interface BottomSheetProps {
  onClose?: () => void;
}

export function BottomSheet({ onClose }: BottomSheetProps) {
  const [currentState, setCurrentState] = useState<BottomSheetState>({
    isOpen: false,
    content: "",
    data: null,
    timestamp: Date.now(),
  });

  const { pushState, getCurrentState } = useBottomSheetHistory({
    onStateChange: (state) => {
      setCurrentState(state);
      if (!state.isOpen && onClose) {
        onClose();
      }
    },
  });

  const open = (content: string, data?: any) => {
    pushState({
      isOpen: true,
      content,
      data,
    });
  };

  const close = () => {
    window.history.back();
  };

  useEffect(() => {
    (window as any).__bottomSheet = {
      open,
      close,
      getState: getCurrentState,
    };
  }, [getCurrentState]);

  if (!currentState.isOpen) {
    return null;
  }

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={close}
      />

      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl transform transition-transform duration-300 ease-out animate-slide-up">
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-1 bg-gray-300 rounded-full" />
        </div>

        <div className="px-6 pb-6 max-h-[80vh] overflow-y-auto">
          {renderContent(currentState.content, currentState.data)}
        </div>

        <button
          onClick={close}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <svg
            className="w-6 h-6 text-gray-600"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </>
  );
}

function renderContent(content: string, data?: any) {
  switch (content) {
    case "step1":
      return <Step1Content />;
    case "step2":
      return <Step2Content data={data} />;
    case "step3":
      return <Step3Content data={data} />;
    case "details":
      return <DetailsContent data={data} />;

    case "user-profile":
      return <UserProfileContent data={data} />;
    case "product-details":
      return <ProductDetailsContent data={data} />;
    case "checkout":
      return <CheckoutContent data={data} />;
    case "form-step1":
      return <FormStep1Content />;
    case "form-step2":
      return <FormStep2Content data={data} />;
    case "form-step3":
      return <FormStep3Content data={data} />;
    case "filters":
      return <FiltersContent data={data} />;
    case "settings":
      return <SettingsContent data={data} />;
    case "share":
      return <ShareContent data={data} />;
    case "comments":
      return <CommentsContent data={data} />;
    case "location-picker":
      return <LocationPickerContent data={data} />;
    case "gallery":
      return <GalleryContent data={data} />;

    default:
      return (
        <div className="py-8">
          <p className="text-gray-600">No content available</p>
        </div>
      );
  }
}

function Step1Content() {
  const openNext = () => {
    (window as any).__bottomSheet?.open("step2", { from: "step1" });
  };

  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">مرحله اول</h2>
      <p className="text-gray-600 mb-6">
        این اولین مرحله از bottom sheet است. می‌توانید به مرحله بعدی بروید.
      </p>
      <button
        onClick={openNext}
        className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
      >
        رفتن به مرحله بعد
      </button>
    </div>
  );
}

function Step2Content({ data }: { data?: any }) {
  const openNext = () => {
    (window as any).__bottomSheet?.open("step3", {
      from: "step2",
      previousData: data,
    });
  };

  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">مرحله دوم</h2>
      <p className="text-gray-600 mb-4">شما در مرحله دوم هستید.</p>
      {data && (
        <div className="bg-gray-100 p-4 rounded-lg mb-4">
          <p className="text-sm text-gray-600">
            آمده از: <span className="font-medium">{data.from}</span>
          </p>
        </div>
      )}
      <button
        onClick={openNext}
        className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
      >
        رفتن به مرحله سوم
      </button>
    </div>
  );
}

function Step3Content({ data }: { data?: any }) {
  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">مرحله سوم (آخر)</h2>
      <p className="text-gray-600 mb-4">
        شما به مرحله آخر رسیدید! با دکمه back مرورگر می‌توانید به مراحل قبل
        برگردید.
      </p>
      {data && (
        <div className="bg-gray-100 p-4 rounded-lg mb-4">
          <p className="text-sm text-gray-600 mb-2">
            آمده از: <span className="font-medium">{data.from}</span>
          </p>
          {data.previousData && (
            <p className="text-sm text-gray-600">
              داده قبلی:{" "}
              <span className="font-medium">
                {JSON.stringify(data.previousData)}
              </span>
            </p>
          )}
        </div>
      )}
      <div className="bg-green-100 border border-green-300 p-4 rounded-lg">
        <p className="text-green-800 text-sm">
          ✓ با زدن دکمه back مرورگر به مراحل قبلی برمی‌گردید
        </p>
      </div>
    </div>
  );
}

function DetailsContent({ data }: { data?: any }) {
  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">جزئیات</h2>
      <div className="space-y-4">
        {data ? (
          <div className="bg-gray-50 p-4 rounded-lg">
            <pre className="text-sm text-gray-700 whitespace-pre-wrap">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        ) : (
          <p className="text-gray-600">هیچ داده‌ای وجود ندارد.</p>
        )}
      </div>
    </div>
  );
}

function CheckoutContent({ data }: { data?: any }) {
  const product = data?.product;
  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">تسویه حساب</h2>
      <div className="bg-gray-50 p-4 rounded-lg mb-4">
        <p className="font-medium text-gray-900">{product?.name}</p>
        <p className="text-blue-600 font-bold">{product?.price}</p>
      </div>
      <button className="w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600">
        پرداخت
      </button>
    </div>
  );
}

function LocationPickerContent({ data }: { data?: any }) {
  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">انتخاب آدرس</h2>
      <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
        <p className="text-gray-600">🗺️ نقشه اینجا نمایش داده می‌شود</p>
      </div>
      <p className="text-sm text-gray-700 mb-4">
        {data?.currentLocation?.address}
      </p>
      <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600">
        تایید موقعیت
      </button>
    </div>
  );
}

function GalleryContent({ data }: { data?: any }) {
  return (
    <div className="py-4">
      <h2 className="text-2xl font-bold mb-4">گالری تصاویر</h2>
      <div className="grid grid-cols-2 gap-3">
        {data?.images?.map((img: any) => (
          <div
            key={img.id}
            className="bg-gray-200 h-32 rounded-lg flex items-center justify-center"
          >
            <span className="text-4xl">🖼️</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export const bottomSheetAPI = {
  open: (content: string, data?: any) => {
    (window as any).__bottomSheet?.open(content, data);
  },
  close: () => {
    (window as any).__bottomSheet?.close();
  },
  getState: () => {
    return (window as any).__bottomSheet?.getState();
  },
};
