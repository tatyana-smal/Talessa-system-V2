import type { Lang } from './config'

export type PathIcon = 'math' | 'business' | 'design' | 'engineering' | 'development'
export type DirectionIcon = 'design' | 'engineering' | 'development' | 'analytics'

interface AboutStrings {
  title: string
  description: string
  heroTitle: string[]
  heroAccent: string
  heroText: string
  projects: string
  pauseVideo: string
  playVideo: string
  whoTitle: string
  whoLead: string
  whoText: string
  portraitAlt: string
  pathTitle: string
  path: { icon: PathIcon; title: string; text: string }[]
  directionsTitle: string
  directions: { icon: DirectionIcon; title: string; text: string }[]
  split: {
    title: string
    text: string
    design: string
    drag: string
    code: string
    rangeLabel: string
    pause: string
    play: string
    yarnName: string
    yarnMeta: string
    yarnPurpose: string
    yarnAction: string
  }
  strengthsTitle: string
  strengths: string[]
  approachTitle: string
  approach: string[]
  ctaTitle: string
  ctaAction: string
}

export const about: Record<Lang, AboutStrings> = {
  uk: {
    title: 'Про мене',
    description: 'Смаль Тетяна: дизайнерка, UX-інженерка і розробниця з бекграундом прикладної математики.',
    heroTitle: ['Дизайнерка,', 'UX-інженерка', 'і трохи'],
    heroAccent: 'математики',
    heroText: 'Створюю зрозумілі, красиві та корисні цифрові продукти на перетині дизайну, логіки й любові до людей.',
    projects: 'Мої проєкти →',
    pauseVideo: 'Зупинити відео',
    playVideo: 'Увімкнути відео',
    whoTitle: 'Хто я?',
    whoLead:
      'Привіт! Я Таня. Дизайнерка, UX-інженерка і розробниця з технічним бекграундом прикладної математики. Люблю цікаві задачі, продумані інтерфейси і теплі речі.',
    whoText: 'А ще в’яжу. Багато в’яжу. Це мій спосіб перезавантаження, пошуку ідей і балансу.',
    portraitAlt: 'Таня з чашкою кави на літній терасі',
    pathTitle: 'Мій шлях',
    path: [
      { icon: 'math', title: 'Прикладна математика', text: 'Фундамент: логіка, аналіз, системне мислення.' },
      {
        icon: 'business',
        title: 'Управління та бізнес',
        text: 'Керування командами та комерційними напрямами у FMCG, промисловому сервісі та інженерії. Була по інший бік інтерфейсу й навчилася розуміти бізнес, людей і чому іноді все йде не за планом))',
      },
      { icon: 'design', title: 'UX/UI дизайн', text: 'Про людей, потреби, зручність і красу інтерфейсів.' },
      { icon: 'engineering', title: 'UX-інженерія', text: 'Поєднання дизайну та технологій: від ідеї до робочого рішення.' },
      { icon: 'development', title: 'Розробка', text: 'Реалізація ідей у коді: прототипи, застосунки, власні продукти.' },
    ],
    directionsTitle: 'Мої ключові напрямки',
    directions: [
      { icon: 'design', title: 'UX/UI дизайн', text: 'Сценарії, прототипи та інтерфейси, зрозумілі з першого разу.' },
      { icon: 'engineering', title: 'UX-інженерія', text: 'Дизайн-системи, токени й компоненти між Figma та кодом.' },
      { icon: 'development', title: 'Розробка', text: 'Прототипи, застосунки та власні продукти.' },
      { icon: 'analytics', title: 'Аналітика і дослідження', text: 'Питання, дані та висновки, на які спирається дизайн.' },
    ],
    split: {
      title: 'Від макета до коду',
      text: 'Малюю компонент і сама його збираю. Потягніть межу, щоб побачити обидва боки.',
      design: 'Дизайн',
      drag: 'Потягніть межу',
      code: 'Код',
      rangeLabel: 'Межа між макетом і кодом',
      pause: 'Зупинити анімацію',
      play: 'Увімкнути анімацію',
      yarnName: 'Меринос',
      yarnMeta: '3 мотки · для светра',
      yarnPurpose: 'для светра',
      yarnAction: 'Додати в проєкт',
    },
    strengthsTitle: 'Мої сильні сторони',
    strengths: [
      'Системне та аналітичне мислення',
      'Розуміння як користувачів, так і технологій',
      'Проєктування, дизайн та реалізація рішень',
      'Уважність до деталей і якості',
      'Вміння поєднувати креативність і структуру',
      'Емпатія та любов до життя в балансі',
    ],
    approachTitle: 'Мій підхід',
    approach: ['Дизайн, який працює.', 'Технології, які допомагають.', 'Продукти, у яких хочеться залишатися.'],
    ctaTitle: 'Давайте створимо щось корисне разом?',
    ctaAction: 'Обговорити проєкт →',
  },
  en: {
    title: 'About Me',
    description: 'Tanya: designer, UX engineer and developer with a background in applied mathematics.',
    heroTitle: ['Designer,', 'UX Engineer', '& a Bit of a'],
    heroAccent: 'Mathematician',
    heroText: 'I create thoughtful, beautiful and useful digital products where design, logic and a love for people come together',
    projects: 'View My Work →',
    pauseVideo: 'Pause the video',
    playVideo: 'Play the video',
    whoTitle: 'Who I Am',
    whoLead:
      "Hi! I'm Tanya. A designer, UX engineer and developer with a background in applied mathematics.\nI love interesting challenges, thoughtful interfaces and all things cosy.",
    whoText: "And yes, I knit. A lot. It's my way of recharging, finding inspiration and keeping a little balance in life.",
    portraitAlt: 'Tanya with a cup of coffee on a summer terrace',
    pathTitle: 'My Journey',
    path: [
      { icon: 'math', title: 'Applied Mathematics', text: 'My foundation: logic, analytical thinking and seeing the bigger picture' },
      {
        icon: 'business',
        title: 'Corporate Management',
        text: "Led teams and commercial functions across FMCG, industrial services and engineering.\nI've been on the business side of the interface, so I understand business, people and why things don't always go to plan.))",
      },
      { icon: 'design', title: 'UX/UI Design', text: 'People, user needs, usability and the beauty of well-crafted interfaces.' },
      { icon: 'engineering', title: 'UX Engineering', text: 'Bringing design and technology together — from the initial idea to a working solution.' },
      { icon: 'development', title: 'Development', text: 'Turning ideas into code: prototypes, apps and products of my own.' },
    ],
    directionsTitle: 'My Key Areas',
    directions: [
      { icon: 'design', title: 'UX/UI Design', text: 'User journeys, prototypes and interfaces that just make sense' },
      { icon: 'engineering', title: 'UX Engineering', text: 'Design systems, design tokens and components — bridging Figma and code' },
      { icon: 'development', title: 'Development', text: 'Prototypes, applications and digital products of my own' },
      { icon: 'analytics', title: 'Analytics & Research', text: 'Asking the right questions, exploring data and turning insights into design decisions' },
    ],
    split: {
      title: 'From Design to Code',
      text: 'I design a component — then bring it to life in code\nDrag the slider to explore both sides',
      design: 'Design',
      drag: 'Drag the slider',
      code: 'Code',
      rangeLabel: 'Slider between the design and the code',
      pause: 'Pause the animation',
      play: 'Play the animation',
      yarnName: 'Merino',
      yarnMeta: '3 skeins · for a sweater',
      yarnPurpose: 'for a sweater',
      yarnAction: 'Add to project',
    },
    strengthsTitle: 'My Strengths',
    strengths: [
      'Analytical and systems thinking',
      'Understanding both users and technology',
      'Turning ideas into thoughtful, working solutions',
      'Attention to detail and quality',
      'Combining creativity with structure',
      'Empathy and a love for life in balance',
    ],
    approachTitle: 'My Approach',
    approach: ['Design that works.', 'Technology that empowers.', 'Products people love to come back to.'],
    ctaTitle: "Let's Create Something Meaningful Together.",
    ctaAction: "Let's Talk About Your Project →",
  },
}
