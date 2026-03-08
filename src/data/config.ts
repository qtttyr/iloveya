export interface RoadmapItem {
  year: string;
  title: string;
  description: string;
}

interface Config {
  colors: {
    bg: string;
    pink: string;
    violet: string;
  };
  lyrics: { time: number; text: string }[];
  roadmap: RoadmapItem[];
  compliments: string[];
  finalMessage: {
    title: string;
    subtitle: string;
    description: string;
  };
  nyuSection: {
    fakeTitle: string;
    fakeContent: string;
    realMessage: string;
  };
  assets: {
    photos: string[];
    gifs: string[];
    song: string;
  };
}

export const config: Config = {
  colors: {
    bg: '#050505',
    pink: '#FF77FF',
    violet: '#8B5CF6',
  },
  // Lyrics are now disabled by the user request
  lyrics: [
    { time: 0, text: "" },
  ],
  roadmap: [
    {
      year: "2023",
      title: "8 Класс",
      description: "Я помню первый день в 8 классе, когда я у тебя попросил ластик, и ты мне его дала, и с этого все началось",
    },
    {
      year: "2024",
      title: "Развитие",
      description: "В этом году мы с тобой стали очень близки, понимали и смеялись со всего",
    },
    {
      year: "2025",
      title: "Настоящее",
      description: "В этом году, сквозь все трудности разделения классов на З, Ж, И, мы стали еще ближе, и я понял, что ты мой самый близкий человек",
    },
    {
      year: "2026",
      title: "Будущее",
      description: "Надеюсь это 8 марта будет не последним, и мы будем встречать их вместе еще много-много раз",
    }
  ],
  compliments: [
    "Ты вдохновляешь меня каждый день",
    "Твоя улыбка освещает всё вокруг",
    "Самая добрая и искренняя",
    "Невероятно талантливая",
    "Самая лучшая"
  ],
  finalMessage: {
    title: "Happy 8th of March",
    subtitle: "To my everything",
    description: "Спасибо, что делаешь каждый момент похожим на сцену из аниме. Продолжай сиять на всю вселенную. Годжо Сатору",
  },
  nyuSection: {
    fakeTitle: "Official Selection - NYU Abu Dhabi  2026",
    fakeContent: "Dear Applicant,\nWe are pleased to inform you that your profile has been selected for the final stage of evaluation. Your exceptional academic and creative journey has caught our eye...",
    realMessage: "Эээ, это был небольшой пранк за креатив! Но если честно, я на 1000% уверен, что тебя примут в NYU Abu Dhabi или любой другой топовый вуз мира. Ты самая умная, талантливая и целеустремленная. Верю в тебя всегда!"
  },
  assets: {
    photos: [
      "/assets/photo1.jpg",
      "/assets/photo2.jpg",
      "/assets/photo3.jpg",
      "/assets/photo4.jpg",
      "/assets/photo5.jpg",
      "/assets/photo6.jpg",
    ],
    gifs: [], // GIFs removed as requested
    song: "/assets/song.mp3"
  }
};
