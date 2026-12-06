// Публічні контакти для підвалу й юридичних сторінок. Міняються тільки тут.
// (Заплановано: окрема пошта проєкту замість особистої.)
export const CONTACT_EMAIL = "tatyana.smal@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/tetiana-smal/";
export const DEVELOPER_NAME = "Talessa";
// Юридична особа: називаємо лише там, де питання юридичне (контакти, політика). Скрізь інде світиться бренд.
export const LEGAL_ENTITY = { uk: "ФОП Смаль Т.В.", en: "Sole proprietor T. V. Smal (FOP Smal T.V.)" };
// Поштова адреса для листування (індекс, а/с, місто). Поки порожня, на сторінці «Написати мені» рядок адреси не показується.
// Домашню адресу реєстрації тут не вказуємо.
export const POSTAL_ADDRESS = { uk: "", en: "" };
// Рік фіксований: поточна дата в серверному компоненті ламає статичну збірку (cacheComponents).
export const COPYRIGHT_YEAR = 2026;
export const LEGAL_UPDATED = { uk: "17 листопада 2026", en: "November 17, 2026" };
