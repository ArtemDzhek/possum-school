window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_EN_A1_14',
    course: 'en-a1',
    pakiet: 5,
    clusterIndex: 14,
    title: 'Кластер 14: Спільна робота у проєктній студії (Studio & Teamwork)',
    subtitle: 'Робота в команді, Present Simple (-s) та множина -ves • A1',
    duration: '25–35 хв',
    media: './media/b2_architectural_studio_teamwork.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'team',
          ipa: '[тім]',
          translation: 'команда',
          example: 'Our small team works together at a big table.'
        },
        {
          term: 'house',
          ipa: '[хаус]',
          translation: 'будинок, дім',
          example: 'There is a white house model on the table.'
        },
        {
          term: 'pencil',
          ipa: '[пенсл]',
          translation: 'олівець',
          example: 'The man holds a thin pencil in his hand.'
        },
        {
          term: 'ruler',
          ipa: '[рулер]',
          translation: 'лінійка',
          example: 'A wooden ruler is on the table.'
        },
        {
          term: 'point',
          ipa: '[пойнт]',
          translation: 'вказувати (пальцем)',
          example: 'She points at the plan on the table.'
        },
        {
          term: 'look at',
          ipa: '[лук ет]',
          translation: 'дивитися на',
          example: 'They look at the white house model.'
        },
        {
          term: 'together',
          ipa: '[тугезер]',
          translation: 'разом',
          example: 'We work together every day.'
        },
        {
          term: 'shelf',
          ipa: '[шелф]',
          translation: 'полиця',
          example: 'Many books are on the shelf behind them.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'Emma, Robert, and Anna work together in a bright studio. Today, they look at a house plan and a white house model on a large wooden table. Emma wears a striped shirt and an apron, and she points at the plan with her finger. Robert holds a pencil and listens to her ideas. Anna stands on the right and looks at the small house. On the table, there is a ruler, pencils, cups, and notebooks. Behind them, there are shelves with books and screens.',
      questions: [
        {
          statement: 'Emma, Robert, and Anna work together at a wooden table.',
          correctIndex: 0,
          explanation: 'True (Правда) — Емма, Роберт та Анна працюють разом за великим дерев\'яним столом.'
        },
        {
          statement: 'Robert has a big red guitar in his hands.',
          correctIndex: 1,
          explanation: 'False (Неправда) — він тримає олівець (holds a pencil).'
        },
        {
          statement: 'The studio is in Warsaw near the river.',
          correctIndex: 2,
          explanation: 'Not given — у тексті немає інформації про місто.'
        }
      ],
      openQuestion: {
        question: 'What is on the wooden table in the studio?',
        sampleAnswer: 'On the table, there is a house plan, a white house model, a ruler, pencils, cups, and notebooks.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Теперішній простий час (Present Simple): закінчення -s/-es для he / she / it:\n' +
        '• Коли підмет — одна людина або предмет (he / she / it, Emma, Robert), у стверджувальному реченні Present Simple додаємо -s: Emma points (Емма вказує), Robert holds (Роберт тримає).\n' +
        '• Для множини (we / they, Emma and Anna) закінчення -s НЕ додаємо: They work (Вони працюють), We look (Ми дивимося).\n\n' +
        '2) Множина іменників, що закінчуються на -f / -fe (shelf -> shelves):\n' +
        '• Якщо іменник в однині закінчується на -f або -fe, у множині часто міняємо f на v і додаємо -es: one shelf -> two shelves (одна полиця -> дві полиці).',
      step2a: {
        fillExercises: [
          {
            prompt: 'Emma ___ (point) at the plan on the table. (вставте правильну форму Present Simple)',
            answers: ['points']
          },
          {
            prompt: 'Robert and Anna ___ (work) in the studio together. (вставте правильну форму Present Simple)',
            answers: ['work']
          },
          {
            prompt: 'Robert ___ (hold) a pencil in his hand. (вставте правильну форму Present Simple)',
            answers: ['holds']
          },
          {
            prompt: 'We ___ (look) at the white house model. (вставте правильну форму Present Simple)',
            answers: ['look']
          }
        ],
        clozeExercises: [
          {
            before: 'Robert: Look at this plan, Emma. Where do you',
            options: ['point', 'points', 'pointing'],
            answer: 'point',
            after: '?'
          },
          {
            before: 'Emma: I',
            options: ['point', 'points', 'pointing'],
            answer: 'point',
            after: 'at the rooms here. Anna'
          },
          {
            before: '',
            options: ['looks', 'look', 'looking'],
            answer: 'looks',
            after: 'at the house model.'
          },
          {
            before: 'Robert: Let\'s work',
            options: ['together', 'alone', 'never'],
            answer: 'together',
            after: 'and finish this project today.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Вона дивиться на модель будинку»?',
            options: [
              'She looks at the house model.',
              'She watches on house model.',
              'She look to house model.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «На полицях багато книг»?',
            options: [
              'There are many books on the shelves.',
              'On shelfs is many book.',
              'There is many books in shelfs.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Вони працюють разом у студії»?',
            options: [
              'They work together in the studio.',
              'They works together at studio.',
              'They are work together in studio.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'In the studio, Emma', isError: false },
            {
              text: 'point',
              isError: true,
              options: ['points', 'pointing', 'are point'],
              correct: 'points',
              explanation: 'Для «Emma / she» у Present Simple додаємо закінчення -s: «points».'
            },
            { text: 'at the plan. Robert', isError: false },
            {
              text: 'hold',
              isError: true,
              options: ['holds', 'holding', 'is hold'],
              correct: 'holds',
              explanation: 'Для «Robert / he» у Present Simple потрібне закінчення -s: «holds».'
            },
            { text: 'a pencil and a ruler is on the table. Behind them, there are two', isError: false },
            {
              text: 'shelfs',
              isError: true,
              options: ['shelves', 'shelf', 'shelfes'],
              correct: 'shelves',
              explanation: 'Множина від іменника «shelf» утворюється шляхом заміни -f на -ves: «shelves».'
            },
            { text: 'with books.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there are three people in a studio.',
            'In the picture, there are five swimmers in a pool.',
            'In the picture, there is three people in a studio.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They stand at a big wooden table in a bright room.',
            'They sit on a train platform with suitcases.',
            'They stands at a big wooden table.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що вони роблять',
          options: [
            'One woman points at a plan, a man holds a pencil, and another woman looks at a model.',
            'They cook dinner on a stove and eat green salad.',
            'One woman point at a plan, and a man hold a pencil.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Предмети та атмосфера',
          options: [
            'There is a white house model and a ruler on the table, and the room is light.',
            'The room is dark, and there is no table or paper there.',
            'There are a white house model on the table.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The woman in a striped shirt stands',
          options: ['on the left', 'on the right', 'under'],
          answer: 'on the left',
          after: 'of the table.'
        },
        {
          before: 'The woman with a white house model stands',
          options: ['on the right', 'on the left', 'under'],
          answer: 'on the right',
          after: 'of the table.'
        },
        {
          before: 'A ruler, pencils, and a house model are',
          options: ['on', 'under', 'inside'],
          answer: 'on',
          after: 'the wooden table.'
        },
        {
          before: 'Shelves with books and big windows are',
          options: ['behind', 'in front of', 'under'],
          answer: 'behind',
          after: 'the people.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Do you like working with other people or alone?',
          cliche: 'I usually like working ___ (with other people / alone) because ___ (it is easy / I like ideas / I can focus).'
        },
        {
          question: 'What tools or objects do you use when you work or make something?',
          cliche: 'When I work, I use ___ (a ruler / a pencil / tools / a computer / my hands).'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_15',
    course: 'en-a1',
    pakiet: 5,
    clusterIndex: 15,
    title: 'Кластер 15: Урок у класі та навчання (Classroom & Learning)',
    subtitle: 'Шкільний клас, гаджети та слова many / other • A1',
    duration: '25–35 хв',
    media: './media/b2_classroom_vr_anatomy_heart.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'classroom',
          ipa: '[класрум]',
          translation: 'класна кімната, клас',
          example: 'The classroom is bright with a big window.'
        },
        {
          term: 'teacher',
          ipa: '[тічер]',
          translation: 'учитель / викладач',
          example: 'The teacher smiles and helps students in class.'
        },
        {
          term: 'pupil / student',
          ipa: '[п\'юпл / ст\'юдент]',
          translation: 'учень / студент',
          example: 'A boy in a light hoodie is a student.'
        },
        {
          term: 'hand',
          ipa: '[хенд]',
          translation: 'рука (кисть)',
          example: 'He raises both hands in the classroom.'
        },
        {
          term: 'screen',
          ipa: '[скрін]',
          translation: 'екран',
          example: 'There is a big screen on the wall.'
        },
        {
          term: 'tablet',
          ipa: '[теблет]',
          translation: 'планшет',
          example: 'A student uses a tablet at the desk.'
        },
        {
          term: 'listen',
          ipa: '[лісн]',
          translation: 'слухати',
          example: 'Students listen to the teacher in class.'
        },
        {
          term: 'smile',
          ipa: '[смайл]',
          translation: 'усміхатися',
          example: 'The teacher smiles at her class.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'It is a morning lesson in a bright classroom. A young boy in a light hoodie sits at his desk in the center and raises both hands. On the wall behind him, there is a large screen. On the right, a friendly teacher stands near a desk and smiles. Other students sit at small desks and use tablets or laptops. A big window on the left lets in light, and everyone is active during the lesson.',
      questions: [
        {
          statement: 'The lesson takes place in a bright classroom.',
          correctIndex: 0,
          explanation: 'True (Правда) — ранковий урок проходить у світлій класній кімнаті.'
        },
        {
          statement: 'The teacher sits on the floor and sleeps.',
          correctIndex: 1,
          explanation: 'False (Неправда) — вчителька стоїть біля парти та усміхається (stands near a desk and smiles).'
        },
        {
          statement: 'The lesson starts at nine o\'clock every day.',
          correctIndex: 2,
          explanation: 'Not given — у тексті не вказано точний час початку уроку.'
        }
      ],
      openQuestion: {
        question: 'What devices do students use at their desks in the classroom?',
        sampleAnswer: 'Students use tablets and laptops at their desks.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Займенники some / many / other у множині:\n' +
        '• many [мені] — багато (зі злічуваними іменниками в множині): many students (багато учнів), many desks (багато парт).\n' +
        '• other [азер] — інші: other students (інші учні), other books (інші книги).\n' +
        '• Увага: після many та other іменник завжди стоїть у множині (-s), без артикля a/an!\n\n' +
        '2) Прийменник at перед словом desk / school / home:\n' +
        '• at the desk (за партою / за столом), at school (у школі), at home (вдома).\n' +
        '• На стіні (вертикальна поверхня): on the wall.',
      step2a: {
        fillExercises: [
          {
            prompt: 'There are ___ students in the classroom today. (вставте many, other, at або on)',
            answers: ['many']
          },
          {
            prompt: 'Some ___ students use tablets at their desks. (вставте many, other, at або on)',
            answers: ['other']
          },
          {
            prompt: 'The boy sits ___ his desk in the center. (вставте many, other, at або on)',
            answers: ['at']
          },
          {
            prompt: 'There is a big screen ___ the wall. (вставте many, other, at або on)',
            answers: ['on']
          }
        ],
        clozeExercises: [
          {
            before: 'Teacher: Good morning, class! Are you ready for the',
            options: ['lesson', 'beach', 'train'],
            answer: 'lesson',
            after: '?'
          },
          {
            before: 'Leo: Yes,',
            options: ['teacher', 'waiter', 'doctor'],
            answer: 'teacher',
            after: '! I have my tablet on the desk.'
          },
          {
            before: 'Teacher: Great! Look at the big',
            options: ['screen', 'sofa', 'pillow'],
            answer: 'screen',
            after: 'on the wall, please.'
          },
          {
            before: 'Leo: We see it and',
            options: ['listen', 'listens', 'listening'],
            answer: 'listen',
            after: 'carefully.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Інші учні сидять за партами»?',
            options: [
              'Other students sit at their desks.',
              'Others student sit in desks.',
              'Other student is sit on desk.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «На стіні висить великий екран»?',
            options: [
              'There is a big screen on the wall.',
              'In wall is big screen.',
              'There are a big screen at wall.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Вчителька усміхається учням»?',
            options: [
              'The teacher smiles at the students.',
              'Teacher smile to students.',
              'The teacher is smile students.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'In the classroom, there are many', isError: false },
            {
              text: 'student',
              isError: true,
              options: ['students', 'studentes', 'a student'],
              correct: 'students',
              explanation: 'Після «many» потрібна множина іменника: «students».'
            },
            { text: '. A boy sits at his desk and', isError: false },
            {
              text: 'raise',
              isError: true,
              options: ['raises', 'raising', 'are raise'],
              correct: 'raises',
              explanation: 'Дієслово після «and» узгоджується з «A boy / he» і потребує закінчення -s: «raises».'
            },
            { text: 'his hands. A big screen hangs', isError: false },
            {
              text: 'in',
              isError: true,
              options: ['on', 'at', 'under'],
              correct: 'on',
              explanation: 'Екран висить на поверхні стіни, тому вживаємо прийменник «on»: «on the wall».'
            },
            { text: 'the wall.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there is a boy in the center, a teacher, and other students.',
            'In the picture, there are two passengers on a boat at sea.',
            'In the picture, there are a boy and a teacher in a room.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are in a bright classroom with desks and a large window.',
            'They are in a quiet kitchen cooking breakfast.',
            'They is in a bright classroom with desks.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що вони роблять',
          options: [
            'The boy raises both hands, the teacher smiles, and students use tablets.',
            'The boy sleeps on a sofa, and the teacher rides a bike.',
            'The boy raise both hands, and the teacher smile.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Предмети та атмосфера',
          options: [
            'There is a big screen with a heart on the wall, and the classroom is light.',
            'The room is dark, and there are no desks or chairs.',
            'There are a big screen on the wall.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'A big window is',
          options: ['on the left', 'on the right', 'under'],
          answer: 'on the left',
          after: 'of the classroom.'
        },
        {
          before: 'The smiling teacher stands',
          options: ['on the right', 'on the left', 'under'],
          answer: 'on the right',
          after: 'near a desk.'
        },
        {
          before: 'The boy with raised hands sits',
          options: ['in the center', 'under', 'behind'],
          answer: 'in the center',
          after: 'in the classroom.'
        },
        {
          before: 'The large screen is',
          options: ['on', 'under', 'inside'],
          answer: 'on',
          after: 'the wall behind the boy.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Do you like learning new things?',
          cliche: 'Yes, I like learning new things because ___ (it is interesting / it helps me at work / I like practice).'
        },
        {
          question: 'What do you use when you study or learn?',
          cliche: 'When I study, I use ___ (my phone / a laptop / a notebook / a book).'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_16',
    course: 'en-a1',
    pakiet: 5,
    clusterIndex: 16,
    title: 'Кластер 16: Вуличний ринок та свіжі продукти (Open-Air Market & Fresh Food)',
    subtitle: 'Овочі, множина -es та прийменники місця • A1',
    duration: '25–35 хв',
    media: './media/b2_open_air_market_meeting.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'market',
          ipa: '[маркет]',
          translation: 'ринок',
          example: 'We buy fresh vegetables at the open-air market.'
        },
        {
          term: 'carrot',
          ipa: '[керот]',
          translation: 'морква',
          example: 'Orange carrots are in the wooden box.'
        },
        {
          term: 'tomato',
          ipa: '[томатоу]',
          translation: 'помідор',
          example: 'Red tomatoes look fresh and ripe.'
        },
        {
          term: 'bag',
          ipa: '[бег]',
          translation: 'сумка, пакет',
          example: 'The woman and man hold light bags.'
        },
        {
          term: 'seller / vendor',
          ipa: '[селер / вендор]',
          translation: 'продавець',
          example: 'The seller stands on the right and weighs food.'
        },
        {
          term: 'fresh',
          ipa: '[фреш]',
          translation: 'свіжий',
          example: 'Fresh vegetables and fruit are healthy.'
        },
        {
          term: 'box / crate',
          ipa: '[бокс / крейт]',
          translation: 'ящик, коробка',
          example: 'Vegetables are in wooden boxes.'
        },
        {
          term: 'ride',
          ipa: '[райд]',
          translation: 'їхати (на велосипеді тощо)',
          example: 'A person rides a bike on the street behind them.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'It is a sunny morning at an open-air market on a city street. On the left, a man and a woman hold light shopping bags and smile. In front of them, there are wooden boxes with carrots, tomatoes, and green leaves. On the right, a seller in an apron puts food on a scale. Behind them, a person rides a bike along the street near buildings and trees. People enjoy the fresh air and buy good food outdoors.',
      questions: [
        {
          statement: 'The man and the woman are at an open-air market.',
          correctIndex: 0,
          explanation: 'True (Правда) — вони знаходяться на вуличному ринку просто неба.'
        },
        {
          statement: 'There are only winter coats and boots in the boxes.',
          correctIndex: 1,
          explanation: 'False (Неправда) — у дерев\'яних ящиках морква, помідори та зелень.'
        },
        {
          statement: 'The seller is from Italy and speaks Spanish.',
          correctIndex: 2,
          explanation: 'Not given — у тексті немає інформації про національність продавця.'
        }
      ],
      openQuestion: {
        question: 'What does the seller on the right do in the text?',
        sampleAnswer: 'The seller puts food on a scale.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Множина іменників на -o (tomato -> tomatoes) та загальне правило -s:\n' +
        '• Більшість злічуваних іменників у множині додають -s: carrot -> carrots (морква -> моркви), bag -> bags (сумки).\n' +
        '• Деякі іменники на -o додають -es: tomato -> tomatoes (помідор -> помідори).\n\n' +
        '2) Прийменники місця in front of / on the right / behind:\n' +
        '• in front of [ін франт ов] — перед чимось: Wooden boxes are in front of the man and woman.\n' +
        '• on the right [он зе райт] — праворуч: The seller stands on the right.\n' +
        '• behind [біхайнд] — позаду: A person on a bike is behind them.',
      step2a: {
        fillExercises: [
          {
            prompt: 'There are red ___ (tomato) in the wooden box. (утворіть множину)',
            answers: ['tomatoes']
          },
          {
            prompt: 'She holds two light ___ (bag) in her hands. (утворіть множину)',
            answers: ['bags']
          },
          {
            prompt: 'Fresh ___ (carrot) are good for health. (утворіть множину)',
            answers: ['carrots']
          },
          {
            prompt: 'There are green ___ (tree) along the street. (утворіть множину)',
            answers: ['trees']
          }
        ],
        clozeExercises: [
          {
            before: 'Mark: Good morning! Are these',
            options: ['carrots', 'carrot', 'carrotses'],
            answer: 'carrots',
            after: 'fresh?'
          },
          {
            before: 'Seller: Yes, very fresh! We also have red',
            options: ['tomatoes', 'tomatos', 'a tomato'],
            answer: 'tomatoes',
            after: 'today.'
          },
          {
            before: 'Mark: Great! Let\'s put them in our',
            options: ['bag', 'bike', 'clock'],
            answer: 'bag',
            after: '.'
          },
          {
            before: 'Lucy: Look! Someone is',
            options: ['riding', 'rides', 'ride'],
            answer: 'riding',
            after: 'a bike on the street behind us.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Свіжі овочі у дерев\'яних ящиках»?',
            options: [
              'Fresh vegetables are in wooden boxes.',
              'Fresh vegetable is in box wooden.',
              'Fresh vegetables are on boxes wood.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Попереду них стоять ящики з морквою та помідорами»?',
            options: [
              'In front of them, there are boxes with carrots and tomatoes.',
              'Before they are boxes with carrot and tomatos.',
              'In front they is boxes with carrots.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Він їде на велосипеді вулицею»?',
            options: [
              'He rides a bike along the street.',
              'He goes on bicycle by street.',
              'He is ride bike in street.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'At the market, a man and a woman hold light', isError: false },
            {
              text: 'bag',
              isError: true,
              options: ['bags', 'bagges', 'a bags'],
              correct: 'bags',
              explanation: 'Двоє людей тримають кілька сумок, тому потрібна множина: «bags».'
            },
            { text: '. In front of them, there are fresh', isError: false },
            {
              text: 'tomatos',
              isError: true,
              options: ['tomatoes', 'tomato', 'tomatoss'],
              correct: 'tomatoes',
              explanation: 'Множина від іменника «tomato» пишеться з закінченням -es: «tomatoes».'
            },
            { text: '. On the right, a seller', isError: false },
            {
              text: 'stand',
              isError: true,
              options: ['stands', 'standing', 'are stand'],
              correct: 'stands',
              explanation: 'Для «a seller / he» у Present Simple додаємо закінчення -s: «stands».'
            },
            { text: 'near a scale.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, two smiling women hug at a market.',
            'In the picture, there are two doctors in a hospital room.',
            'In the picture, two smiling women hugs at a market.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are outdoors at an open-air market on a sunny city street.',
            'They are inside a dark train tunnel underground.',
            'They is outdoors at a market on a street.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що вони роблять',
          options: [
            'The women hug each other and smile near boxes of fresh fruit and vegetables.',
            'They swim in the sea and wear winter coats.',
            'The women hugs each other and smile.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Предмети та атмосфера',
          options: [
            'There are boxes with carrots, tomatoes, and fruit, and the day is sunny.',
            'It is night, and there are no vegetables or boxes there.',
            'There is boxes with carrots and tomatoes.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Two smiling women hugging each other stand',
          options: ['in the center', 'under', 'behind'],
          answer: 'in the center',
          after: 'of the scene.'
        },
        {
          before: 'Boxes with fresh vegetables and fruit are',
          options: ['around', 'under', 'above'],
          answer: 'around',
          after: 'the women.'
        },
        {
          before: 'Wooden boxes with carrots and tomatoes are',
          options: ['in front of', 'behind', 'under'],
          answer: 'in front of',
          after: 'them.'
        },
        {
          before: 'A person riding a bike is',
          options: ['behind', 'in front of', 'inside'],
          answer: 'behind',
          after: 'the people on the street.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Where do you usually buy fresh vegetables and fruit?',
          cliche: 'I usually buy fresh vegetables and fruit ___ (at a market / in a supermarket / near my home).'
        },
        {
          question: 'What vegetables do you like to eat?',
          cliche: 'I like eating ___ (tomatoes / carrots / cucumbers / green salad).'
        }
      ]
    }
  }
);
