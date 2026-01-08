"use client"

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react"

type Language = "en" | "fa"

interface Translations {
  [key: string]: {
    en: string
    fa: string
  }
}

const translations: Translations = {
  // Navigation
  home: { en: "Home", fa: "خانه" },
  posts: { en: "Posts", fa: "پست‌ها" },
  newPost: { en: "New Post", fa: "پست جدید" },
  statistics: { en: "Statistics", fa: "آمار و ارقام" },
  settings: { en: "Settings", fa: "تنظیمات" },

  // Header
  appName: { en: "Dashboard Pro", fa: "داشبورد پرو" },
  back: { en: "Back", fa: "بازگشت" },

  greeting: { en: "Welcome back! Here's what's happening", fa: "خوش برگشتید! این وضعیت فعلی است" },
  quickStats: { en: "Quick Stats", fa: "آمار سریع" },
  totalPosts: { en: "Total Posts", fa: "مجموع پست‌ها" },
  totalComments: { en: "Total Comments", fa: "مجموع نظرات" },
  totalViews: { en: "Total Views", fa: "مجموع بازدیدها" },
  activeUsers: { en: "Active Users", fa: "کاربران آنلاین" },
  recentActivity: { en: "Recent Activity", fa: "فعالیت‌های اخیر" },
  viewAll: { en: "View All", fa: "مشاهده همه" },

  // Posts page
  postsTitle: { en: "Posts Management", fa: "مدیریت پست‌ها" },
  search: { en: "Search posts...", fa: "جستجو در پست‌ها..." },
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
  deleteWarning: { en: "This action cannot be undone.", fa: "این عملیات غیرقابل بازگشت است." },
  cancel: { en: "Cancel", fa: "انصراف" },
  save: { en: "Save Changes", fa: "ذخیره تغییرات" },
  confirm: { en: "Confirm Delete", fa: "تأیید حذف" },
  id: { en: "User ID", fa: "شناسه کاربر" },
  exportExcel: { en: "Export to Excel", fa: "خروجی اکسل" },
  selected: { en: "selected", fa: "انتخاب شده" },
  page: { en: "Page", fa: "صفحه" },
  of: { en: "of", fa: "از" },
  noResults: { en: "No posts found", fa: "پستی یافت نشد" },
  loading: { en: "Loading...", fa: "در حال بارگذاری..." },

  // New Post
  newPostTitle: { en: "Create New Post", fa: "ایجاد پست جدید" },
  newPostDesc: {
    en: "Fill in the details below to create a new post",
    fa: "جزئیات زیر را برای ایجاد پست جدید تکمیل کنید",
  },
  titlePlaceholder: { en: "Enter title (English only)", fa: "عنوان را وارد کنید (فقط انگلیسی)" },
  bodyPlaceholder: { en: "Enter post content...", fa: "محتوای پست را وارد کنید..." },
  submit: { en: "Create Post", fa: "ایجاد پست" },
  persianNotAllowed: { en: "Persian characters are not allowed in title", fa: "حروف فارسی در عنوان مجاز نیست" },
  requiredField: { en: "This field is required", fa: "این فیلد الزامی است" },

  // Statistics
  statisticsTitle: { en: "Visit Statistics", fa: "آمار بازدید" },
  weeklyVisits: { en: "Weekly Visits", fa: "بازدید هفتگی" },
  visitsByCountry: { en: "Visits by Country", fa: "بازدید بر اساس کشور" },
  exportPdf: { en: "Export to PDF", fa: "خروجی PDF" },
  visits: { en: "Visits", fa: "بازدید" },
  country: { en: "Country", fa: "کشور" },
  percentage: { en: "Percentage", fa: "درصد" },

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
  turkey: { en: "Turkey", fa: "ترکیه" },
  uae: { en: "UAE", fa: "امارات" },

  // Toast messages
  postCreated: { en: "Post created successfully!", fa: "پست با موفقیت ایجاد شد!" },
  postUpdated: { en: "Post updated successfully!", fa: "پست با موفقیت ویرایش شد!" },
  postDeleted: { en: "Post deleted successfully!", fa: "پست با موفقیت حذف شد!" },
  errorOccurred: { en: "An error occurred. Please try again.", fa: "خطایی رخ داد. لطفاً دوباره تلاش کنید." },
  exportSuccess: { en: "Exported successfully!", fa: "با موفقیت خروجی گرفته شد!" },

  // Home
  homeTitle: { en: "Welcome Back", fa: "خوش آمدید" },
  homeSubtitle: {
    en: "Explore our featured content and manage your dashboard with powerful tools",
    fa: "محتوای ویژه را کاوش کنید و داشبورد خود را با ابزارهای قدرتمند مدیریت کنید",
  },
  featuredContent: { en: "Featured Content", fa: "محتوای ویژه" },

  // Footer / misc
  copyright: { en: "All rights reserved", fa: "تمامی حقوق محفوظ است" },
  version: { en: "Version", fa: "نسخه" },

  // Language
  language: { en: "Language", fa: "زبان" },
  english: { en: "English", fa: "انگلیسی" },
  persian: { en: "Persian", fa: "فارسی" },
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

  useEffect(() => {
    document.documentElement.dir = dir
    document.documentElement.lang = language

    // Update font family based on language
    const fontFamily = language === "fa" ? "var(--font-vazirmatn)" : "var(--font-inter)"
    document.body.style.setProperty("--font-family", fontFamily)

    // Add smooth transition for language change
    document.body.style.transition = "font-family 0.3s ease"
  }, [language, dir])

  return <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
