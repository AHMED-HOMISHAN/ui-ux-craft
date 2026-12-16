// What every demo shares: the words, the rules, and the theme and language taken from the address.
const ask = new URLSearchParams(location.search);
export const lang = ask.get('lang') ?? 'en';
export const theme = ask.get('theme');

document.documentElement.lang = lang;
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
document.title = 'Parts';
if (theme) document.documentElement.dataset.theme = theme;

export const t = {
  en: {
    title: 'Book a visit', name: 'Your name', nameHelp: 'As it should appear on the receipt', time: 'When should we come?',
    am: 'Morning', amDetail: '8 to 12', pm: 'Evening', pmDetail: '4 to 8', terms: 'Terms', accept: 'I accept the terms',
    send: 'Book', sent: 'Booked', open: 'Cancel the booking', ask: 'Cancel this booking?', said: 'You won’t be charged.',
    subject: 'Friday 8 January, morning', yes: 'Cancel booking', no: 'Keep it', gone: 'Cancelled', required: 'Required',
    noName: 'Enter your name', noTime: 'Choose a time', noTerms: 'Accept the terms to continue',
  },
  ar: {
    title: 'احجز زيارة', name: 'الاسم', nameHelp: 'كما تريده أن يظهر في الإيصال', time: 'متى نأتيك؟',
    am: 'صباحاً', amDetail: 'من 8 إلى 12', pm: 'مساءً', pmDetail: 'من 4 إلى 8', terms: 'الشروط', accept: 'أوافق على الشروط',
    send: 'احجز', sent: 'تم الحجز', open: 'إلغاء الحجز', ask: 'تلغي هذا الحجز؟', said: 'لن تدفع شيئاً.',
    subject: 'الجمعة 8 يناير، صباحاً', yes: 'ألغِ الحجز', no: 'أبقِ الحجز', gone: 'أُلغي الحجز', required: 'مطلوب',
    noName: 'اكتب اسمك', noTime: 'اختر وقتاً', noTerms: 'وافق على الشروط للمتابعة',
  },
}[lang];

/** One rule per field; nothing means it is fine. */
export const check = ({ name, time, terms }) => ({
  name: name.trim() ? undefined : t.noName,
  time: time ? undefined : t.noTime,
  terms: terms ? undefined : t.noTerms,
});
export const isFine = (errors) => Object.values(errors).every((error) => !error);
