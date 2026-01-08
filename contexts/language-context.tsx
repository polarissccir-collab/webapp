"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

type Language = "en" | "fa"

interface Translations {
  [key: string]: {
    en: string
    fa: string
  }
}

const translations: Translations = {
  // Navigation
  home: { en: "Home", fa: "صفحه اصلی" },
  posts: { en: "Posts", fa: "پست‌ها" },
  newPost: { en: "New Post", fa: "پست جدید" },
  statistics: { en: "Visit Statistics", fa: "آمار بازدید" },

  // Header
  appName: { en: "Dashboard Pro", fa: "داشبورد پرو" },
  back: { en: "Back", fa: "بازگشت" },

  // Posts page
  postsTitle: { en: "Posts Management", fa: "مدیریت پست‌ها" },
  search: { en: "Search...", fa: "جستجو..." },
  row: { en: "Row", fa: "ردیف" },
  title: { en: "Title", fa: "عنوان" },
  body: { en: "Body", fa: "متن" },
  actions: { en: "Actions", fa: "عملیات" },
  viewComments: { en: "View Comments", fa: "مشاهده نظرات" },
  edit: { en: "Edit", fa: "ویرایش" },
  delete: { en: "Delete", fa: "حذف" },
  comments: { en: "Comments", fa: "نظرات" },
  noComments: { en: "No comments found", fa: "نظری یافت نشد" },
  editPost: { en: "Edit Post", fa: "ویرایش پست" },
  deletePost: { en: "Delete Post", fa: "حذف پست" },
  deleteConfirm: { en: "Are you sure you want to delete this post?", fa: "آیا از حذف این پست اطمینان دارید؟" },
  cancel: { en: "Cancel", fa: "لغو" },
  save: { en: "Save", fa: "ذخیره" },
  confirm: { en: "Confirm", fa: "تأیید" },
  id: { en: "ID", fa: "شناسه" },
  exportExcel: { en: "Export Excel", fa: "خروجی اکسل" },

  // New Post
  newPostTitle: { en: "Create New Post", fa: "ایجاد پست جدید" },
  titlePlaceholder: { en: "Enter title (English only)", fa: "عنوان را وارد کنید (فقط انگلیسی)" },
  bodyPlaceholder: { en: "Enter post content", fa: "متن پست را وارد کنید" },
  submit: { en: "Submit", fa: "ثبت" },
  persianNotAllowed: { en: "Persian characters are not allowed in title", fa: "حروف فارسی در عنوان مجاز نیست" },

  // Statistics
  statisticsTitle: { en: "Visit Statistics", fa: "آمار بازدید" },
  weeklyVisits: { en: "Weekly Visits", fa: "بازدید هفتگی" },
  visitsByCountry: { en: "Visits by Country", fa: "بازدید بر اساس کشور" },
  exportPdf: { en: "Export PDF", fa: "خروجی PDF" },

  // Days
  saturday: { en: "Saturday", fa: "شنبه" },
  sunday: { en: "Sunday", fa: "یکشنبه" },
  monday: { en: "Monday", fa: "دوشنبه" },
  tuesday: { en: "Tuesday", fa: "سه‌شنبه" },
  wednesday: { en: "Wednesday", fa: "چهارشنبه" },
  thursday: { en: "Thursday", fa: "پنجشنبه" },
  friday: { en: "Friday", fa: "جمعه" },

  // Countries
  iran: { en: "Iran", fa: "ایران" },
  usa: { en: "USA", fa: "آمریکا" },
  germany: { en: "Germany", fa: "آلمان" },
  france: { en: "France", fa: "فرانسه" },
  uk: { en: "UK", fa: "انگلستان" },

  // Toast messages
  postCreated: { en: "Post created successfully", fa: "پست با موفقیت ایجاد شد" },
  postUpdated: { en: "Post updated successfully", fa: "پست با موفقیت ویرایش شد" },
  postDeleted: { en: "Post deleted successfully", fa: "پست با موفقیت حذف شد" },
  errorOccurred: { en: "An error occurred", fa: "خطایی رخ داد" },

  // Home
  homeTitle: { en: "Welcome", fa: "خوش آمدید" },
  homeSubtitle: { en: "Explore our featured content", fa: "محتوای ویژه ما را کاوش کنید" },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  dir: "ltr" | "rtl"
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = useCallback(
    (key: string) => {
      return translations[key]?.[language] || key
    },
    [language],
  )

  const dir = language === "fa" ? "rtl" : "ltr"

  return <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
