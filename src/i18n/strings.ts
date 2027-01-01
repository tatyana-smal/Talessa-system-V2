import type { Lang } from './config'

export const header: Record<
  Lang,
  { apps: string; design: string; blog: string; about: string; contact: string; switchTo: string; language: string; theme: string; menu: string; close: string; home: string; breadcrumbs: string }
> = {
  uk: {
    apps: 'Застосунки',
    design: 'Дизайн',
    blog: 'Блог',
    about: 'Про мене',
    contact: 'Написати мені',
    switchTo: 'Switch to English',
    language: 'Language',
    theme: 'Light / dark theme',
    menu: 'Меню',
    close: 'Закрити',
    home: 'Головна',
    breadcrumbs: 'Шлях по сайту',
  },
  en: {
    apps: 'Apps',
    design: 'Design',
    blog: 'Blog',
    about: 'About Me',
    contact: 'Contact me',
    switchTo: 'Переключить на русский',
    language: 'Мова',
    theme: 'Світла / темна тема',
    menu: 'Menu',
    close: 'Close',
    home: 'Home',
    breadcrumbs: 'Breadcrumbs',
  },
  ru: {
    apps: 'Приложения',
    design: 'Дизайн',
    blog: 'Блог',
    about: 'Обо мне',
    contact: 'Написать мне',
    switchTo: 'Перемкнути на українську',
    language: 'Язык',
    theme: 'Светлая / тёмная тема',
    menu: 'Меню',
    close: 'Закрыть',
    home: 'Главная',
    breadcrumbs: 'Путь по сайту',
  },
}

export const footer: Record<
  Lang,
  {
    tagline: string
    pages: string
    apps: string
    help: string
    appsLinks: { yarn: string; health: string; plants: string }
    inDevelopment: string
    support: string
    privacy: string
    write: string
    rights: string
  }
> = {
  uk: {
    tagline: 'Застосунки, що турбуються про те, що для нас важливе',
    pages: 'Сторінки',
    apps: 'Застосунки',
    help: 'Допомога',
    appsLinks: { yarn: 'Моя колекція пряжі', health: 'Підтримка здоров’я', plants: 'Мій календар рослин' },
    inDevelopment: 'у розробці',
    support: 'Підтримка',
    privacy: 'Політика конфіденційності',
    write: 'Написати нам',
    rights: 'Усі права захищено.',
  },
  en: {
    tagline: 'Apps that care about what matters to us',
    pages: 'Pages',
    apps: 'Apps',
    help: 'Help',
    appsLinks: { yarn: 'My yarn collection', health: 'New Parent Wellness', plants: 'My Plant Calendar' },
    inDevelopment: 'in development',
    support: 'Support',
    privacy: 'Privacy Policy',
    write: 'Contact us',
    rights: 'All rights reserved.',
  },
  ru: {
    tagline: 'Приложения, которые заботятся о том, что для нас важно',
    pages: 'Страницы',
    apps: 'Приложения',
    help: 'Помощь',
    appsLinks: { yarn: 'Моя коллекция пряжи', health: 'Поддержка здоровья', plants: 'Мой календарь растений' },
    inDevelopment: 'в разработке',
    support: 'Поддержка',
    privacy: 'Политика конфиденциальности',
    write: 'Написать нам',
    rights: 'Все права защищены.',
  },
}

export const home: Record<
  Lang,
  {
    heroTitle: string[]
    heroText: string
    heroPause: string
    heroPlay: string
    exploreApps: string
    exploreAppsShort: string
    about: string
    myApps: string
    apps: { yarn: string; health: string; plants: string }
    inDevelopment: string
    designTitle: string
    designText: string
    blogTitle: string
    blogText: string
  }
> = {
  uk: {
    heroTitle: ['Застосунки,', 'що турбуються про те, що для нас важливе'],
    heroText:
      'Люблю перетворювати ідеї на щось корисне і цікаве: створюю власні застосунки, проєктую інтерфейси та ділюся тим, чим живу, що мене захоплює і надихає',
    heroPause: 'Зупинити анімацію',
    heroPlay: 'Увімкнути анімацію',
    exploreApps: 'Переглянути застосунки',
    exploreAppsShort: 'Застосунки',
    about: 'Про мене',
    myApps: 'Мої застосунки',
    apps: {
      yarn: 'Моя колекція пряжі',
      health: 'Підтримка здоров’я батьків немовляти',
      plants: 'Мій календар рослин',
    },
    inDevelopment: 'У розробці',
    designTitle: 'Дизайн',
    designText: 'Розробка, дизайн, програмування цифрових продуктів та підтримка їх на різних етапах',
    blogTitle: 'Блог',
    blogText: 'Про творчість, в’язання, навчання, дизайн, рослини і життя у балансі (наскільки це можливо)))',
  },
  en: {
    heroTitle: ['Apps that care about what matters to us'],
    heroText:
      'I love turning ideas into something useful and inspiring. I create my own apps, design user interfaces, and share the things I’m passionate about, what I love, and what inspires me',
    heroPause: 'Pause the animation',
    heroPlay: 'Play the animation',
    exploreApps: 'Explore Apps',
    exploreAppsShort: 'Apps',
    about: 'About me',
    myApps: 'My apps',
    apps: {
      yarn: 'My yarn collection',
      health: 'New Parent Wellness',
      plants: 'My Plant Calendar',
    },
    inDevelopment: 'In Development',
    designTitle: 'Design',
    designText:
      'Development, design, and programming of digital products, with support throughout every stage of their lifecycle',
    blogTitle: 'Blog',
    blogText:
      'A little bit of creativity, knitting, learning, design, plants, and finding balance in everyday life (as much as possible, anyway!)))',
  },
  ru: {
    heroTitle: ['Приложения,', 'которые заботятся о том, что для\u00a0нас\u00a0важно'],
    heroText:
      'Люблю превращать идеи во что-то полезное и интересное: создаю собственные приложения, проектирую интерфейсы и делюсь тем, чем живу, что меня увлекает и вдохновляет',
    heroPause: 'Остановить анимацию',
    heroPlay: 'Включить анимацию',
    exploreApps: 'Посмотреть приложения',
    exploreAppsShort: 'Приложения',
    about: 'Обо мне',
    myApps: 'Мои приложения',
    apps: {
      yarn: 'Моя коллекция пряжи',
      health: 'Поддержка здоровья родителей младенца',
      plants: 'Мой календарь растений',
    },
    inDevelopment: 'В разработке',
    designTitle: 'Дизайн',
    designText: 'Разработка, дизайн, программирование цифровых продуктов и их поддержка на разных этапах',
    blogTitle: 'Блог',
    blogText: 'О творчестве, вязании, учёбе, дизайне, растениях и жизни в балансе (насколько это возможно)))',
  },
}
