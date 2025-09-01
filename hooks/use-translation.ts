'use client';

import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

// Translation keys and values
const translations = {
  en: {
    // Navigation
    'navigation.home': 'Home',
    'navigation.about': 'About',
    'navigation.cuisines': 'Cuisines',
    'navigation.chefs': 'Chefs',
    'navigation.favorites': 'Favorites',
    'navigation.cart': 'Cart',
    'navigation.profile': 'Profile',
    
    // Auth
    'auth.login': 'Login',
    'auth.signup': 'Sign Up',
    'auth.logout': 'Logout',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.fullName': 'Full Name',
    'auth.phone': 'Phone Number',
    'auth.city': 'City',
    'auth.birthdate': 'Birthdate',
    'auth.ageGroup': 'Age Group',
    'auth.cateringName': 'Catering Name',
    'auth.specialty': 'Specialty',
    'auth.experience': 'Experience',
    'auth.areas': 'Service Areas',
    'auth.certifications': 'Certifications',
    'auth.socialMedia': 'Social Media',
    'auth.chooseRole': 'Choose Your Role',
    'auth.roleDescription': 'Select how you want to use Flavourista',
    'auth.customer': 'Customer',
    'auth.customerDesc': 'Order delicious meals',
    'auth.chef': 'Chef',
    'auth.chefDesc': 'Share your culinary skills',
    'auth.customerSignup': 'Customer Registration',
    'auth.chefSignup': 'Chef Registration',
    'auth.selectAgeGroup': 'Select Age Group',
    'auth.selectExperience': 'Select Experience',
    'auth.certificationsPlaceholder': 'List your culinary certifications and courses...',
    'auth.createAccount': 'Create Account',
    'auth.creatingAccount': 'Creating Account...',
    'auth.signingIn': 'Signing In...',
    'auth.loginSuccess': 'Welcome back!',
    'auth.loginError': 'Login failed. Please try again.',
    'auth.signupSuccess': 'Account created successfully!',
    'auth.signupError': 'Registration failed. Please try again.',
    
    // Age Groups
    'auth.ageGroups.childhood': 'Childhood (0-12 years)',
    'auth.ageGroups.teenagers': 'Teenagers (13-19 years)',
    'auth.ageGroups.youth': 'Youth (20-35 years)',
    'auth.ageGroups.middleAge': 'Middle Age (36-59 years)',
    'auth.ageGroups.senior': 'Senior (60+ years)',
    
    // Experience Levels
    'auth.experienceLevels.lessThan1': 'Less than 1 year',
    'auth.experienceLevels.oneToFive': '1-5 years',
    'auth.experienceLevels.moreThan5': '5+ years',
    
    // Hero Section
    'hero.title1': 'Delicious Moments',
    'hero.title2': 'Delivered',
    'hero.title3': 'Flavourista Makes It Easy',
    'hero.subtitle': 'Connect with passionate chefs and trusted catering services across the country',
    'hero.getStarted': 'Get Started',
    'hero.watchDemo': 'Watch Demo',
    'hero.scrollDown': 'Scroll Down',
    'hero.feature1Title': 'Local Chefs',
    'hero.feature1Desc': 'Discover talented chefs in your area',
    'hero.feature2Title': 'Age-Based Recommendations',
    'hero.feature2Desc': 'Meals tailored to your age group',
    'hero.feature3Title': 'Real-Time Tracking',
    'hero.feature3Desc': 'Track your order from kitchen to doorstep',
    
    // About Section
    'about.title': 'About Flavourista',
    'about.subtitle': 'Connecting food lovers with passionate chefs across the country',
    'about.mission.title': 'Our Mission',
    'about.mission.description': 'To create a seamless platform that connects food enthusiasts with talented local chefs, making quality catering accessible to everyone.',
    'about.vision.title': 'Our Vision',
    'about.vision.description': 'To become the leading food delivery platform that celebrates culinary diversity and supports local chef communities.',
    'about.values.title': 'Our Values',
    'about.values.description': 'Quality, authenticity, community support, and exceptional customer experience are at the heart of everything we do.',
    'about.experience': 'Serving Communities',
    'about.stats.customers': 'Happy Customers',
    'about.stats.chefs': 'Partner Chefs',
    'about.stats.orders': 'Orders Delivered',
    'about.stats.rating': 'Average Rating',
    
    // Features Section
    'features.title': 'Why Choose Flavourista?',
    'features.subtitle': 'Experience the future of food delivery with our innovative features',
    'features.mobile.title': 'Mobile Optimized',
    'features.mobile.description': 'Seamless experience across all devices',
    'features.security.title': 'Secure Payments',
    'features.security.description': 'Your transactions are safe and protected',
    'features.realtime.title': 'Real-Time Updates',
    'features.realtime.description': 'Track your order every step of the way',
    'features.chat.title': 'AI Assistant',
    'features.chat.description': 'Get instant help with our smart chatbot',
    'features.reviews.title': 'Chef Reviews',
    'features.reviews.description': 'Read authentic reviews from other customers',
    'features.location.title': 'Location-Based',
    'features.location.description': 'Find chefs and restaurants near you',
    'features.variety.title': 'Diverse Cuisines',
    'features.variety.description': 'Explore flavors from around the world',
    'features.payment.title': 'Flexible Payment',
    'features.payment.description': 'Multiple payment options for your convenience',
    
    // Dashboard
    'dashboard.welcome': 'Welcome back, {{name}}!',
    'dashboard.subtitle': 'Discover amazing flavors from talented local chefs',
    
    // Chef Dashboard
    'chef.welcome': 'Welcome, Chef {{name}}!',
    'chef.subtitle': 'Manage your kitchen and delight your customers',
    
    // Search
    'search.placeholder': 'What do you like to eat?',
    'search.filters': 'Filters',
    'search.cuisine': 'Cuisine',
    'search.category': 'Category',
    'search.priceRange': 'Price Range',
    'search.rating': 'Rating',
    'search.dietary': 'Dietary',
    'search.vegetarian': 'Vegetarian',
    'search.vegan': 'Vegan',
    'search.glutenFree': 'Gluten Free',
    
    // Chat
    'chat.title': 'Flavourista Bot',
    'chat.subtitle': 'How can I help you?',
    'chat.inputPlaceholder': 'Type your message...',
    'chat.errorMessage': 'Sorry, I\'m having trouble right now. Please try again!',
    'chat.quickActions.browseMeals': 'Browse Meals',
    'chat.quickActions.orderHelp': 'Order Help',
    'chat.quickActions.requestDish': 'Request Dish',
    'chat.quickActions.browse': 'I want to browse available meals',
    'chat.quickActions.order_help': 'I need help with my order',
    'chat.quickActions.contact': 'I want to contact support',
    'chat.quickActions.request_dish': 'I want to request a specific dish',
    
    // Common
    'common.back': 'Back',
    'common.next': 'Next',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.viewAll': 'View All',
    'common.showMore': 'Show More',
    'common.showLess': 'Show Less',
    
    // Theme
    'theme.light': 'Light Mode',
    'theme.dark': 'Dark Mode',
    
    // Footer
    'footer.description': 'Connecting food lovers with passionate chefs across the country',
    'footer.quickLinks': 'Quick Links',
    'footer.about': 'About Us',
    'footer.cuisines': 'Cuisines',
    'footer.chefs': 'Our Chefs',
    'footer.help': 'Help Center',
    'footer.forChefs': 'For Chefs',
    'footer.joinAsChef': 'Join as Chef',
    'footer.resources': 'Resources',
    'footer.support': 'Support',
    'footer.guidelines': 'Guidelines',
    'footer.contact': 'Contact Us',
    'footer.address': 'Cairo, Egypt',
    'footer.allRights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.cookies': 'Cookie Policy',
  },
  ar: {
    // Navigation
    'navigation.home': 'الرئيسية',
    'navigation.about': 'عنا',
    'navigation.cuisines': 'المطابخ',
    'navigation.chefs': 'الطهاة',
    'navigation.favorites': 'المفضلة',
    'navigation.cart': 'السلة',
    'navigation.profile': 'الملف الشخصي',
    
    // Auth
    'auth.login': 'تسجيل الدخول',
    'auth.signup': 'إنشاء حساب',
    'auth.logout': 'تسجيل الخروج',
    'auth.email': 'البريد الإلكتروني',
    'auth.password': 'كلمة المرور',
    'auth.fullName': 'الاسم الكامل',
    'auth.phone': 'رقم الهاتف',
    'auth.city': 'المدينة',
    'auth.birthdate': 'تاريخ الميلاد',
    'auth.ageGroup': 'الفئة العمرية',
    'auth.cateringName': 'اسم خدمة التموين',
    'auth.specialty': 'التخصص',
    'auth.experience': 'الخبرة',
    'auth.areas': 'مناطق الخدمة',
    'auth.certifications': 'الشهادات',
    'auth.socialMedia': 'وسائل التواصل',
    'auth.chooseRole': 'اختر دورك',
    'auth.roleDescription': 'حدد كيف تريد استخدام فلافوريستا',
    'auth.customer': 'عميل',
    'auth.customerDesc': 'اطلب وجبات لذيذة',
    'auth.chef': 'طاهي',
    'auth.chefDesc': 'شارك مهاراتك في الطبخ',
    'auth.customerSignup': 'تسجيل العميل',
    'auth.chefSignup': 'تسجيل الطاهي',
    'auth.selectAgeGroup': 'اختر الفئة العمرية',
    'auth.selectExperience': 'اختر مستوى الخبرة',
    'auth.certificationsPlaceholder': 'اذكر شهاداتك ودوراتك في الطبخ...',
    'auth.createAccount': 'إنشاء الحساب',
    'auth.creatingAccount': 'جاري إنشاء الحساب...',
    'auth.signingIn': 'جاري تسجيل الدخول...',
    'auth.loginSuccess': 'مرحباً بعودتك!',
    'auth.loginError': 'فشل تسجيل الدخول. حاول مرة أخرى.',
    'auth.signupSuccess': 'تم إنشاء الحساب بنجاح!',
    'auth.signupError': 'فشل التسجيل. حاول مرة أخرى.',
    
    // Age Groups
    'auth.ageGroups.childhood': 'الطفولة (0-12 سنة)',
    'auth.ageGroups.teenagers': 'المراهقة (13-19 سنة)',
    'auth.ageGroups.youth': 'الشباب (20-35 سنة)',
    'auth.ageGroups.middleAge': 'منتصف العمر (36-59 سنة)',
    'auth.ageGroups.senior': 'كبار السن (60+ سنة)',
    
    // Experience Levels
    'auth.experienceLevels.lessThan1': 'أقل من سنة',
    'auth.experienceLevels.oneToFive': '1-5 سنوات',
    'auth.experienceLevels.moreThan5': '5+ سنوات',
    
    // Hero Section
    'hero.title1': 'لحظات شهية',
    'hero.title2': 'تصلك',
    'hero.title3': 'فلافوريستا تجعل الأمر سهلاً',
    'hero.subtitle': 'تواصل مع طهاة شغوفين وخدمات تموين موثوقة في جميع أنحاء البلاد',
    'hero.getStarted': 'ابدأ الآن',
    'hero.watchDemo': 'شاهد العرض',
    'hero.scrollDown': 'مرر لأسفل',
    'hero.feature1Title': 'طهاة محليون',
    'hero.feature1Desc': 'اكتشف طهاة موهوبين في منطقتك',
    'hero.feature2Title': 'توصيات حسب العمر',
    'hero.feature2Desc': 'وجبات مناسبة لفئتك العمرية',
    'hero.feature3Title': 'تتبع فوري',
    'hero.feature3Desc': 'تتبع طلبك من المطبخ إلى بابك',
    
    // About Section
    'about.title': 'عن فلافوريستا',
    'about.subtitle': 'ربط محبي الطعام بالطهاة الشغوفين في جميع أنحاء البلاد',
    'about.mission.title': 'مهمتنا',
    'about.mission.description': 'إنشاء منصة سلسة تربط عشاق الطعام بالطهاة المحليين الموهوبين، مما يجعل خدمات التموين عالية الجودة متاحة للجميع.',
    'about.vision.title': 'رؤيتنا',
    'about.vision.description': 'أن نصبح منصة توصيل الطعام الرائدة التي تحتفي بالتنوع الطهوي وتدعم مجتمعات الطهاة المحليين.',
    'about.values.title': 'قيمنا',
    'about.values.description': 'الجودة والأصالة ودعم المجتمع وتجربة العملاء الاستثنائية هي في قلب كل ما نقوم به.',
    'about.experience': 'خدمة المجتمعات',
    'about.stats.customers': 'عميل سعيد',
    'about.stats.chefs': 'طاهي شريك',
    'about.stats.orders': 'طلب تم توصيله',
    'about.stats.rating': 'متوسط التقييم',
    
    // Features Section
    'features.title': 'لماذا تختار فلافوريستا؟',
    'features.subtitle': 'اختبر مستقبل توصيل الطعام مع ميزاتنا المبتكرة',
    'features.mobile.title': 'محسن للجوال',
    'features.mobile.description': 'تجربة سلسة عبر جميع الأجهزة',
    'features.security.title': 'دفع آمن',
    'features.security.description': 'معاملاتك آمنة ومحمية',
    'features.realtime.title': 'تحديثات فورية',
    'features.realtime.description': 'تتبع طلبك في كل خطوة',
    'features.chat.title': 'مساعد ذكي',
    'features.chat.description': 'احصل على مساعدة فورية مع روبوت الدردشة الذكي',
    'features.reviews.title': 'تقييمات الطهاة',
    'features.reviews.description': 'اقرأ تقييمات حقيقية من عملاء آخرين',
    'features.location.title': 'حسب الموقع',
    'features.location.description': 'اعثر على طهاة ومطاعم بالقرب منك',
    'features.variety.title': 'مطابخ متنوعة',
    'features.variety.description': 'استكشف نكهات من جميع أنحاء العالم',
    'features.payment.title': 'دفع مرن',
    'features.payment.description': 'خيارات دفع متعددة لراحتك',
    
    // Dashboard
    'dashboard.welcome': 'مرحباً بعودتك، {{name}}!',
    'dashboard.subtitle': 'اكتشف نكهات رائعة من طهاة محليين موهوبين',
    
    // Chef Dashboard
    'chef.welcome': 'مرحباً، الشيف {{name}}!',
    'chef.subtitle': 'أدر مطبخك وأسعد عملاءك',
    
    // Search
    'search.placeholder': 'ماذا تحب أن تأكل؟',
    'search.filters': 'التصفية',
    'search.cuisine': 'المطبخ',
    'search.category': 'الفئة',
    'search.priceRange': 'نطاق السعر',
    'search.rating': 'التقييم',
    'search.dietary': 'النظام الغذائي',
    'search.vegetarian': 'نباتي',
    'search.vegan': 'نباتي صرف',
    'search.glutenFree': 'خالي من الجلوتين',
    
    // Chat
    'chat.title': 'مساعد فلافوريستا',
    'chat.subtitle': 'كيف يمكنني مساعدتك؟',
    'chat.inputPlaceholder': 'اكتب رسالتك...',
    'chat.errorMessage': 'عذراً، أواجه مشكلة الآن. حاول مرة أخرى!',
    'chat.quickActions.browseMeals': 'تصفح الوجبات',
    'chat.quickActions.orderHelp': 'مساعدة الطلب',
    'chat.quickActions.requestDish': 'طلب طبق',
    'chat.quickActions.browse': 'أريد تصفح الوجبات المتاحة',
    'chat.quickActions.order_help': 'أحتاج مساعدة مع طلبي',
    'chat.quickActions.contact': 'أريد التواصل مع الدعم',
    'chat.quickActions.request_dish': 'أريد طلب طبق معين',
    
    // Common
    'common.back': 'رجوع',
    'common.next': 'التالي',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.loading': 'جاري التحميل...',
    'common.error': 'خطأ',
    'common.success': 'نجح',
    'common.viewAll': 'عرض الكل',
    'common.showMore': 'عرض المزيد',
    'common.showLess': 'عرض أقل',
    
    // Theme
    'theme.light': 'الوضع الفاتح',
    'theme.dark': 'الوضع الداكن',
    
    // Footer
    'footer.description': 'ربط محبي الطعام بالطهاة الشغوفين في جميع أنحاء البلاد',
    'footer.quickLinks': 'روابط سريعة',
    'footer.about': 'عنا',
    'footer.cuisines': 'المطابخ',
    'footer.chefs': 'طهاتنا',
    'footer.help': 'مركز المساعدة',
    'footer.forChefs': 'للطهاة',
    'footer.joinAsChef': 'انضم كطاهي',
    'footer.resources': 'الموارد',
    'footer.support': 'الدعم',
    'footer.guidelines': 'الإرشادات',
    'footer.contact': 'اتصل بنا',
    'footer.address': 'القاهرة، مصر',
    'footer.allRights': 'جميع الحقوق محفوظة.',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الخدمة',
    'footer.cookies': 'سياسة ملفات تعريف الارتباط',
  },
};

export function useTranslation() {
  const { currentLanguage } = useSelector((state: RootState) => state.language);

  const t = (key: string, params?: Record<string, string>) => {
    const translation =
  (translations[currentLanguage] as Record<string, string>)?.[key] ||
  (translations.en as Record<string, string>)[key] ||
  key;
    
    if (params) {
      return Object.entries(params).reduce(
        (str, [paramKey, paramValue]) => str.replace(`{{${paramKey}}}`, paramValue),
        translation
      );
    }
    
    return translation;
  };

  return { t, currentLanguage };
}