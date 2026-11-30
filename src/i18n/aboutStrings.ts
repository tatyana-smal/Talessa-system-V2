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
    description: 'Таня: дизайнерка, UX-інженерка і розробниця з бекграундом прикладної математики.',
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
    title: 'About me',
    description: 'Tanya: designer, UX engineer and developer with an applied mathematics background.',
    heroTitle: ['Designer,', 'UX engineer', 'and a bit of a'],
    heroAccent: 'mathematician',
    heroText: 'I create clear, beautiful and useful digital products where design, logic and care for people meet.',
    projects: 'My projects →',
    pauseVideo: 'Pause the video',
    playVideo: 'Play the video',
    whoTitle: 'Who am I?',
    whoLead:
      'Hi! I’m Tanya. A designer, UX engineer and developer with a technical background in applied mathematics. I love interesting problems, thoughtful interfaces and warm things.',
    whoText: 'I also knit. A lot. It is how I recharge, find ideas and keep my balance.',
    portraitAlt: 'Tanya with a cup of coffee on a summer terrace',
    pathTitle: 'My path',
    path: [
      { icon: 'math', title: 'Applied mathematics', text: 'The foundation: logic, analysis, systems thinking.' },
      {
        icon: 'business',
        title: 'Management and business',
        text: 'Leading teams and commercial areas in FMCG, industrial services and engineering. I have been on the other side of the interface and learned to understand business, people and why things sometimes don’t go to plan))',
      },
      { icon: 'design', title: 'UX/UI design', text: 'About people, their needs, ease of use and beautiful interfaces.' },
      { icon: 'engineering', title: 'UX engineering', text: 'Bringing design and technology together: from an idea to a working solution.' },
      { icon: 'development', title: 'Development', text: 'Turning ideas into code: prototypes, apps and my own products.' },
    ],
    directionsTitle: 'What I focus on',
    directions: [
      { icon: 'design', title: 'UX/UI design', text: 'User flows, prototypes and interfaces that make sense the first time.' },
      { icon: 'engineering', title: 'UX engineering', text: 'Design systems, tokens and components between Figma and code.' },
      { icon: 'development', title: 'Development', text: 'Prototypes, apps and my own products.' },
      { icon: 'analytics', title: 'Analytics and research', text: 'The questions, data and findings that design relies on.' },
    ],
    split: {
      title: 'From mockup to code',
      text: 'I design a component and build it myself. Drag the divider to see both sides.',
      design: 'Design',
      drag: 'Drag the divider',
      code: 'Code',
      rangeLabel: 'Divider between the mockup and the code',
      pause: 'Pause the animation',
      play: 'Play the animation',
      yarnName: 'Merino',
      yarnMeta: '3 skeins · for a sweater',
      yarnPurpose: 'for a sweater',
      yarnAction: 'Add to project',
    },
    strengthsTitle: 'My strengths',
    strengths: [
      'Systems and analytical thinking',
      'Understanding both users and technology',
      'Planning, designing and building solutions',
      'Attention to detail and quality',
      'Combining creativity with structure',
      'Empathy and love for a balanced life',
    ],
    approachTitle: 'My approach',
    approach: ['Design that works.', 'Technology that helps.', 'Products you want to stay in.'],
    ctaTitle: 'Shall we build something useful together?',
    ctaAction: 'Discuss a project →',
  },
}
