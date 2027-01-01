// Публічні контакти для підвалу й юридичних сторінок. Міняються тільки тут.
// (Заплановано: окрема пошта проєкту замість особистої.)
export const CONTACT_EMAIL = "tatyana.smal@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/tetiana-smal/";
// Адреса живого сайту без мови: з неї складаються повні адреси картинок для шерингу.
export const SITE_URL = "https://talessa-system-v2.vercel.app";
// Спільна картинка для шерингу, коли в сторінки немає власної.
export const OG_IMAGE = { url: "/og-default.jpg", width: 1200, height: 630 };
export const DEVELOPER_NAME = "Talessa";
// Юридична особа: називаємо лише там, де питання юридичне (контакти, політика). Скрізь інде світиться бренд.
export const LEGAL_ENTITY = { uk: "ФОП Смаль Т.В.", en: "Sole proprietor T. V. Smal (FOP Smal T.V.)", ru: "ФЛП Смаль Т.В." };
// Поштова адреса для листування (індекс, а/с, місто). Поки порожня, на сторінці «Написати мені» рядок адреси не показується.
// Домашню адресу реєстрації тут не вказуємо.
export const POSTAL_ADDRESS = { uk: "", en: "", ru: "" };
// Рік фіксований: поточна дата в серверному компоненті ламає статичну збірку (cacheComponents).
export const COPYRIGHT_YEAR = 2026;
export const LEGAL_UPDATED = { uk: "17 листопада 2026", en: "November 17, 2026", ru: "17 ноября 2026" };
