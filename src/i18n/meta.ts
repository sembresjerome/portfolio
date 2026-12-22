// Titres et descriptions SEO, repris des generateMetadata() de l'ancien site Next.
export type PageKey = 'home' | 'projects' | 'about';

export const pageMeta: Record<PageKey, Record<'en' | 'fr', { title: string; description: string }>> = {
  home: {
    en: {
      title: 'Jérôme Sembres ~ Fullstack Web Developer',
      description:
        "From classic showcase websites to fully custom software or mobile app, i'll help you conquer the web with my Fullstack Web Developer skills. Everything's possible so let's talk! ",
    },
    fr: {
      title: 'Jérôme Sembres ~ Développeur Web Fullstack',
      description:
        "Que ce soit pour un site web vitrine classique, un logiciel sur-mesure ou bien une application mobile, je mettrai mes compétences de développeur web fullstack au service de votre projet, n'hésitez pas à venir m'en parler!",
    },
  },
  projects: {
    en: {
      title: 'Projects ~ Jérôme Sembres, Fullstack Web Developer',
      description:
        "Through my 7+ years working in the digital world, i've worked on many different projects. Here is some of the recents & bests ones i've worked on, don't be shy and take a look at those!",
    },
    fr: {
      title: 'Projets ~ Jérôme Sembres, Développeur Web Fullstack',
      description:
        "Au cours de mes 7 années de travail dans le monde du digital, j’ai travaillé sur de nombreux projets très différents. Voici quelques-uns des plus récents et des meilleurs sur lesquels j’ai pu travailler, n'hésitez pas à y jetez un coup d'oeil!",
    },
  },
  about: {
    en: {
      title: 'About Me ~ Jérôme Sembres, Fullstack Web Developer',
      description:
        "Here you'll find the best résumé of how my professional career has been going. From project management to my actual Fullstack Developer job, take a look at what i'm capable of!",
    },
    fr: {
      title: 'À Propos De Moi ~ Jérôme Sembres, Développeur Web Fullstack',
      description:
        'Apprenez-en plus sur mon parcours professionnel, mes expériences, mais également sur moi-même. De la gestion de projet au développement web, découvrez de quoi je suis capable.',
    },
  },
};

export const hreflangs = {
  en: ['en-AU', 'en-CA', 'en-GB', 'en-NZ', 'en-US', 'en-ZA'],
  fr: ['fr-BE', 'fr-CA', 'fr-CH', 'fr-FR', 'fr-LU'],
};
