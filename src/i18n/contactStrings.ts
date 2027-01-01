import type { Lang } from './config'
import { CONTACT_EMAIL } from '../config'

/* Тексти форми взято дослівно з таблиці «Тексти форми зворотного зв'язку». */
export interface ContactTexts {
  title: string
  intro: string
  name: string
  email: string
  app: string
  apps: { value: string; label: string }[]
  topic: string
  topics: { value: string; label: string }[]
  message: string
  messageHint: string
  submit: string
  sending: string
  afterSubmit: string
  summaryTitle: string
  errorPrefix: string
  emailEmpty: string
  emailInvalid: string
  messageEmpty: string
  messageTooLong: string
  consent: string
  needConsent: string
  success: string
  failure: string
  trapLabel: string
  or: string
  developerTitle: string
  developerEntity: string
  developerAddressLabel: string
  developerAddressNote: string
}

export const contact: Record<Lang, ContactTexts> = {
  uk: {
    title: 'Написати мені',
    intro: 'Маєте питання, ідею чи хочете співпрацювати? Залиште повідомлення, і я відповім на вашу пошту.',
    name: "Ім'я (необов'язково)",
    email: 'Пошта',
    app: "Застосунок (необов'язково)",
    apps: [
      { value: '', label: '' },
      { value: 'My Yarn', label: 'My Yarn' },
      { value: 'Health & Wellness Tracker', label: 'Health & Wellness Tracker' },
      { value: 'Не про застосунок', label: 'Не про застосунок' },
    ],
    topic: "Тема (необов'язково)",
    topics: [
      { value: '', label: '' },
      { value: 'Питання про застосунок', label: 'Питання про застосунок' },
      { value: 'Повідомлення про помилку', label: 'Повідомлення про помилку' },
      { value: 'Ідея або пропозиція', label: 'Ідея або пропозиція' },
      { value: 'Співпраця', label: 'Співпраця' },
      { value: 'Інше', label: 'Інше' },
    ],
    message: 'Повідомлення',
    messageHint: 'Введіть не більше 1000 символів',
    submit: 'Надіслати повідомлення',
    sending: 'Надсилання…',
    afterSubmit: 'Відповім вам на пошту протягом 3 робочих днів.',
    summaryTitle: 'Перевірте форму',
    errorPrefix: 'Помилка:',
    emailEmpty: 'Введіть пошту',
    emailInvalid: 'Пошта має бути у форматі name@example.com',
    messageEmpty: 'Введіть повідомлення',
    messageTooLong: 'Повідомлення має бути не довшим за 1000 символів',
    consent:
      'Я погоджуюсь, що моє імʼя, email і повідомлення буде оброблено, щоб відповісти мені. Докладніше в [Політиці конфіденційності](/privacy).',
    needConsent: 'Потрібна ваша згода на обробку даних.',
    success: 'Повідомлення надіслано. Я відповім вам на вказану пошту протягом 3 робочих днів.',
    failure:
      'Повідомлення не надіслано через збій на сайті. Спробуйте надіслати ще раз або напишіть мені на tatyana.smal@gmail.com',
    trapLabel: 'Не заповнюйте це поле',
    or: 'Або напишіть напряму на',
    developerTitle: 'Про розробника',
    developerEntity: 'Юридична особа',
    developerAddressLabel: 'Поштова адреса',
    developerAddressNote: 'Це адреса для листування, а не для особистих візитів.',
  },
  en: {
    title: 'Contact me',
    intro: 'Have a question, an idea or want to collaborate? Leave a message and I will reply to your email.',
    name: 'Name (optional)',
    email: 'Email',
    app: 'App (optional)',
    apps: [
      { value: '', label: '' },
      { value: 'My Yarn', label: 'My Yarn' },
      { value: 'Health & Wellness Tracker', label: 'Health & Wellness Tracker' },
      { value: 'Not about an app', label: 'Not about an app' },
    ],
    topic: 'Topic (optional)',
    topics: [
      { value: '', label: '' },
      { value: 'Question about the app', label: 'Question about the app' },
      { value: 'Bug report', label: 'Bug report' },
      { value: 'Idea or suggestion', label: 'Idea or suggestion' },
      { value: 'Collaboration', label: 'Collaboration' },
      { value: 'Other', label: 'Other' },
    ],
    message: 'Message',
    messageHint: 'Enter no more than 1000 characters',
    submit: 'Send message',
    sending: 'Sending…',
    afterSubmit: "I'll reply to your email within 3 business days.",
    summaryTitle: 'Check the form',
    errorPrefix: 'Error:',
    emailEmpty: 'Enter your email',
    emailInvalid: 'Email must be in the format name@example.com',
    messageEmpty: 'Enter your message',
    messageTooLong: 'Message must be 1,000 characters or fewer',
    consent:
      'I agree that my name, email and message will be processed in order to reply to me. More in the [Privacy Policy](/privacy).',
    needConsent: 'Your consent to data processing is required.',
    success: "Your message has been sent. I'll reply to the email you entered within 3 business days.",
    failure:
      "Your message wasn't sent because of a problem on the site. Try sending it again or email me at tatyana.smal@gmail.com",
    trapLabel: 'Do not fill in this field',
    or: 'Or write directly to',
    developerTitle: 'About the developer',
    developerEntity: 'Legal entity',
    developerAddressLabel: 'Mailing address',
    developerAddressNote: 'This is a mailing address, not a place for visits.',
  },
  ru: {
    title: 'Написать мне',
    intro: 'Есть вопрос, идея или хотите сотрудничать? Оставьте сообщение, и я отвечу на вашу почту.',
    name: 'Имя (необязательно)',
    email: 'Почта',
    app: 'Приложение (необязательно)',
    apps: [
      { value: '', label: '' },
      { value: 'My Yarn', label: 'My Yarn' },
      { value: 'Health & Wellness Tracker', label: 'Health & Wellness Tracker' },
      { value: 'Не о приложении', label: 'Не о приложении' },
    ],
    topic: 'Тема (необязательно)',
    topics: [
      { value: '', label: '' },
      { value: 'Вопрос о приложении', label: 'Вопрос о приложении' },
      { value: 'Сообщение об ошибке', label: 'Сообщение об ошибке' },
      { value: 'Идея или предложение', label: 'Идея или предложение' },
      { value: 'Сотрудничество', label: 'Сотрудничество' },
      { value: 'Другое', label: 'Другое' },
    ],
    message: 'Сообщение',
    messageHint: 'Введите не более 1000 символов',
    submit: 'Отправить сообщение',
    sending: 'Отправка…',
    afterSubmit: 'Отвечу вам на почту в течение 3 рабочих дней.',
    summaryTitle: 'Проверьте форму',
    errorPrefix: 'Ошибка:',
    emailEmpty: 'Введите почту',
    emailInvalid: 'Почта должна быть в формате name@example.com',
    messageEmpty: 'Введите сообщение',
    messageTooLong: 'Сообщение должно быть не длиннее 1000 символов',
    consent:
      'Я соглашаюсь, что моё имя, email и сообщение будут обработаны, чтобы ответить мне. Подробнее в [Политике конфиденциальности](/privacy).',
    needConsent: 'Нужно ваше согласие на обработку данных.',
    success: 'Сообщение отправлено. Я отвечу вам на указанную почту в течение 3 рабочих дней.',
    failure:
      `Сообщение не отправлено из-за сбоя на сайте. Попробуйте отправить ещё раз или напишите мне на ${CONTACT_EMAIL}`,
    trapLabel: 'Не заполняйте это поле',
    or: 'Или напишите напрямую на',
    developerTitle: 'О разработчике',
    developerEntity: 'Юридическое лицо',
    developerAddressLabel: 'Почтовый адрес',
    developerAddressNote: 'Это адрес для переписки, а не для личных визитов.',
  },
}
