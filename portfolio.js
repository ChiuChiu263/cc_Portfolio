// Paths are relative to index.html. Assign preview only when a short preview is ready.
const portfolio = {
  'project-01': {
    title: 'Motion Graphics',
    videos: [
      {
        title: 'Eye',
        description: 'A hand-drawn, frame-by-frame animation.',
        source: '01-motion/film-01.mp4',
        preview: '',
      },
      {
        title: 'Apple',
        description: 'A motion graphics film created in After Effects.',
        source: '01-motion/film-02.mp4',
        preview: '',
      },
      {
        title: 'Midsommar',
        description: 'A title sequence created in After Effects.',
        source: '01-motion/film-03.mp4',
        preview: '',
      },
    ],
  },
  'project-02': {
    title: 'hallucination',
    videos: [{title: 'hallucination', source: '02-unreal/film.mp4'}],
    sections: {'Project Overview': 'Presents a surreal journey in which the protagonist becomes trapped within an endless cycle of observation and illusion.'},
  },
  'project-03': {
    title: 'Skip',
    videos: [{title: 'Skip', source: '03-skip/skip.mp4'}],
    sections: {'Concept': 'A 3D animated short film about an overworked beaver who escapes the pressures of modern life in search of inner peace.'},
  },
  'project-04': {
    title: 'Smultronstället',
    subtitle: 'Wild Strawberry Land',
    status: 'Work in Progress',
    images: [
      {title: 'Key Image', source: '04-millie/main.png', alt: ''},
      {title: 'Character', source: '04-millie/character.png', alt: ''},
      {title: 'Environment', source: '04-millie/environment.png', alt: ''},
    ],
    videos: [],
    sections: {
      'Project Overview': 'A VR narrative adventure that follows a lonely little mouse on a magical journey of self-discovery, exploring social anxiety, acceptance, and genuine friendship.',
    },
  },
  about: {
    title: 'About Me',
    sections: {'Biography': 'Changchang Luo was born in China in 2005 and is currently studying digital media art at Xi’an Jiaotong-Liverpool University (XJTLU).'},
    email: 'lucy.chiuchiu@gmail.com',
  },
};
