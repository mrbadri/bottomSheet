# Bottom Sheet با پترن Memento

این کامپوننت یک Bottom Sheet کاربردی است که از **Memento Design Pattern** برای مدیریت تاریخچه state ها استفاده می‌کند و با **Browser History API** یکپارچه شده است.

## ویژگی‌های کلیدی

### ✨ پترن Memento

- **Originator**: مدیریت state فعلی bottom sheet
- **Memento**: ذخیره‌سازی snapshot های state
- **Caretaker**: مدیریت تاریخچه و undo/redo

### 🔄 اتصال با Browser History

- پشتیبانی کامل از دکمه Back/Forward مرورگر
- Push/Pop state اتوماتیک در history
- Sync بین Memento و Browser History

### 📚 مدیریت چند مرحله‌ای

- قابلیت باز کردن bottom sheet های تو در تو
- هر مرحله state جداگانه دارد
- بازگشت به مراحل قبلی با back button

## نحوه استفاده

### 1. اضافه کردن کامپوننت

```tsx
import { BottomSheet } from "@/features/bottom-sheet";

export default function Page() {
  return (
    <div>
      {/* محتوای صفحه */}

      <BottomSheet />
    </div>
  );
}
```

### 2. باز کردن Bottom Sheet

```tsx
import { bottomSheetAPI } from "@/features/bottom-sheet";

// باز کردن ساده
bottomSheetAPI.open("step1");

// باز کردن با داده
bottomSheetAPI.open("details", {
  title: "عنوان",
  description: "توضیحات",
  data: {
    /* ... */
  },
});
```

### 3. بستن Bottom Sheet

```tsx
// بستن با API
bottomSheetAPI.close();

// یا با دکمه Back مرورگر
window.history.back();
```

## معماری Memento

### کلاس‌ها و مسئولیت‌ها

#### 1. BottomSheetMemento

```typescript
class BottomSheetMemento {
  constructor(private state: BottomSheetState) {}

  getState(): BottomSheetState {
    return { ...this.state };
  }
}
```

**مسئولیت**: ذخیره یک snapshot از state

#### 2. BottomSheetOriginator

```typescript
class BottomSheetOriginator {
  private state: BottomSheetState;

  setState(state: Partial<BottomSheetState>): void;
  getState(): BottomSheetState;
  save(): BottomSheetMemento;
  restore(memento: BottomSheetMemento): void;
}
```

**مسئولیت**: مدیریت state فعلی و ایجاد/بازیابی memento

#### 3. BottomSheetCaretaker

```typescript
class BottomSheetCaretaker {
  private mementos: BottomSheetMemento[] = [];
  private currentIndex: number = -1;

  save(memento: BottomSheetMemento): void;
  undo(): BottomSheetMemento | null;
  redo(): BottomSheetMemento | null;
  canUndo(): boolean;
  canRedo(): boolean;
}
```

**مسئولیت**: مدیریت تاریخچه و عملیات undo/redo

## جریان کار (Flow)

```
1. User باز می‌کند Bottom Sheet
   ↓
2. bottomSheetAPI.open() صدا زده می‌شود
   ↓
3. Hook: pushState() فراخوانی می‌شود
   ↓
4. Originator: state جدید set می‌شود
   ↓
5. Memento: snapshot از state ایجاد می‌شود
   ↓
6. Caretaker: memento ذخیره می‌شود
   ↓
7. Browser History: state به history push می‌شود
   ↓
8. Component: re-render با state جدید

---

بازگشت با Back Button:

1. User دکمه Back را می‌زند
   ↓
2. Browser: popstate event تریگر می‌شود
   ↓
3. Hook: handlePopState فراخوانی می‌شود
   ↓
4. Caretaker: undo() صدا زده می‌شود
   ↓
5. Originator: state قبلی restore می‌شود
   ↓
6. Component: re-render با state قبلی
```

## State Structure

```typescript
interface BottomSheetState {
  isOpen: boolean; // وضعیت باز/بسته
  content: string; // نوع محتوا
  data?: any; // داده‌های اضافی
  timestamp: number; // زمان ایجاد state
}
```

## مثال‌های پیشرفته

### مثال 1: Bottom Sheet چند مرحله‌ای

```tsx
// مرحله اول
bottomSheetAPI.open('step1');

// رفتن به مرحله دوم
bottomSheetAPI.open('step2', { from: 'step1' });

// رفتن به مرحله سوم
bottomSheetAPI.open('step3', {
  from: 'step2',
  previousData: {...}
});

// بازگشت: step3 → step2 → step1 → close
```

### مثال 2: استفاده از Hook مستقیم

```tsx
import { useBottomSheetHistory } from "@/features/bottom-sheet";

function MyComponent() {
  const { pushState, goBack, getCurrentState, canGoBack } =
    useBottomSheetHistory({
      onStateChange: (state) => {
        console.log("State changed:", state);
      },
    });

  const openSheet = () => {
    pushState({
      isOpen: true,
      content: "custom",
      data: {
        /* ... */
      },
    });
  };

  return (
    <>
      <button onClick={openSheet}>Open</button>
      {canGoBack() && <button onClick={goBack}>Go Back</button>}
    </>
  );
}
```

## مزایای استفاده از Memento Pattern

1. **جداسازی مسئولیت‌ها**: هر کلاس یک وظیفه مشخص دارد
2. **History Management**: مدیریت آسان تاریخچه و undo/redo
3. **Encapsulation**: state ها به صورت ایزوله ذخیره می‌شوند
4. **Extensibility**: راحتی در اضافه کردن قابلیت‌های جدید
5. **Time Travel**: امکان جابجایی بین state های مختلف

## یکپارچگی با Browser History

پیاده‌سازی از **History API** استفاده می‌کند:

- `window.history.pushState()`: اضافه کردن state جدید
- `window.history.replaceState()`: جایگزینی state فعلی
- `popstate` event: شنیدن تغییرات history
- `window.history.back()`: بازگشت به عقب

## Customization

### اضافه کردن محتوای جدید

در فایل `bottom-sheet.tsx`:

```tsx
function renderContent(content: string, data?: any) {
  switch (content) {
    case "my-custom-content":
      return <MyCustomContent data={data} />;
    // ...
  }
}
```

### تنظیمات ظاهری

می‌توانید کلاس‌های Tailwind را تغییر دهید:

```tsx
<div className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl">
  {/* محتوا */}
</div>
```

## تست کردن

```bash
# اجرای dev server
pnpm dev

# باز کردن در مرورگر
http://localhost:3000

# تست کنید:
# 1. کلیک روی "باز کردن Bottom Sheet"
# 2. رفتن به مراحل بعدی
# 3. زدن دکمه Back مرورگر
# 4. مشاهده بازگشت به مراحل قبلی
```

## لایسنس

این کامپوننت برای استفاده آزاد در پروژه‌های شخصی و تجاری در دسترس است.
