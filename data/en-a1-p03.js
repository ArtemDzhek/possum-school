window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_EN_A1_07',
    course: 'en-a1',
    pakiet: 3,
    clusterIndex: 7,
    title: 'Кластер 7: Подорож поїздом і вокзал (Transport & Travel)',
    subtitle: 'Вокзал, транспорт і модальне дієслово can • A1',
    duration: '25–35 хв',
    media: './media/a1_train_station_platform.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'train',
          ipa: '[трейн]',
          translation: 'поїзд',
          example: 'The fast train stands at the platform.'
        },
        {
          term: 'station',
          ipa: '[стейшн]',
          translation: 'станція, вокзал',
          example: 'Many people are at the train station.'
        },
        {
          term: 'platform',
          ipa: '[плетформ]',
          translation: 'перон, платформа',
          example: 'Passengers wait on the clean platform.'
        },
        {
          term: 'ticket',
          ipa: '[тікет]',
          translation: 'квиток',
          example: 'I have a train ticket in my pocket.'
        },
        {
          term: 'suitcase',
          ipa: '[с\'юткейс]',
          translation: 'валіза',
          example: 'She pulls a black suitcase with wheels.'
        },
        {
          term: 'passenger',
          ipa: '[песенджер]',
          translation: 'пасажир',
          example: 'Every passenger has a bag or a suitcase.'
        },
        {
          term: 'watch',
          ipa: '[воч]',
          translation: 'наручний годинник',
          example: 'The man looks at his watch.'
        },
        {
          term: 'travel',
          ipa: '[тревел]',
          translation: 'подорожувати',
          example: 'We like to travel by train.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'Today is Friday morning, and many passengers are at the central train station. On the left side of the platform, there is a modern white and red train. A young woman in a blue jacket walks on the platform with her black suitcase. Next to her, a man in a grey shirt looks at his watch because he wants to be on time. Behind them, another passenger carries a black backpack. Everyone has a ticket and is ready to travel to another city.',
      questions: [
        {
          statement: 'The modern white and red train is on the left side of the platform.',
          correctIndex: 0,
          explanation: 'True (Правда) — сучасний біло-червоний поїзд стоїть зліва біля платформи.'
        },
        {
          statement: 'The woman in a blue jacket carries a big yellow box.',
          correctIndex: 1,
          explanation: 'False (Неправда) — вона йде по перону з чорною валізою (black suitcase).'
        },
        {
          statement: 'The passengers are going to Berlin by train.',
          correctIndex: 2,
          explanation: 'Not given — у тексті не вказано, до якого саме міста їдуть пасажири.'
        }
      ],
      openQuestion: {
        question: 'Why does the man in a grey shirt look at his watch?',
        sampleAnswer: 'He looks at his watch because he wants to be on time for the train.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Прийменники транспорту (by + вид транспорту) та місця (at / on):\n' +
        '• Коли говоримо, чим ми їдемо або подорожуємо, вживаємо by БЕЗ артикля: by train (поїздом), by car (машиною), by bus (автобусом), by plane (літаком). Виняток: on foot (пішки).\n' +
        '• На вокзалі / на станції: at the train station. На пероні: on the platform. У поїзді: on the train.\n\n' +
        '2) Модальне дієслово can (могти, вміти):\n' +
        '• Дієслово can не змінюється за особами (ніколи не додаємо -s для he/she!) і після нього ставимо дієслово без частки to:\n' +
        '• You can buy a ticket online. (Ти можеш купити квиток онлайн.)\n' +
        '• Can we go by train? (Ми можемо поїхати поїздом?)',
      step2a: {
        fillExercises: [
          {
            prompt: 'My sister likes to travel ___ train. (вставте by, at або on)',
            answers: ['by']
          },
          {
            prompt: 'We are waiting for our friends ___ the train station. (вставте by, at або on)',
            answers: ['at']
          },
          {
            prompt: 'There are many passengers ___ the platform. (вставте by, at або on)',
            answers: ['on']
          },
          {
            prompt: 'He goes to work ___ car every morning. (вставте by, at або on)',
            answers: ['by']
          }
        ],
        clozeExercises: [
          {
            before: 'Olga: Excuse me! Where',
            options: ['can', 'cans', 'to can'],
            answer: 'can',
            after: 'I buy a train ticket?'
          },
          {
            before: 'Clerk: You can',
            options: ['buy', 'buys', 'buying'],
            answer: 'buy',
            after: 'a ticket at the machine over there.'
          },
          {
            before: 'Olga: Thank you! Is the train to Poznan on',
            options: ['platform', 'suitcase', 'watch'],
            answer: 'platform',
            after: 'two?'
          },
          {
            before: 'Clerk: Yes, it is. Have a nice trip',
            options: ['by', 'in', 'on'],
            answer: 'by',
            after: 'train!'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Я люблю подорожувати поїздом»?',
            options: [
              'I like to travel by train.',
              'I like travel on a train by.',
              'I am like to travel with train.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як запитати «Котра година?» (коли дивимося на годинник)?',
            options: [
              'What time is it?',
              'How many hours is now?',
              'Which time are it?'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «У мене є два квитки та чорна валіза»?',
            options: [
              'I have two tickets and a black suitcase.',
              'I has two ticket and suitcase black.',
              'In me are two tickets and black suitcase.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Many people travel', isError: false },
            {
              text: 'on',
              isError: true,
              options: ['by', 'at', 'under'],
              correct: 'by',
              explanation: 'Із видом транспорту без артикля вживаємо прийменник «by»: «by train».'
            },
            { text: 'train every week. At the station, a woman pulls a', isError: false },
            {
              text: 'suitcase black',
              isError: true,
              options: ['black suitcase', 'suitcases black', 'black suitcases'],
              correct: 'black suitcase',
              explanation: 'Прикметник кольору в англійській мові ставимо перед іменником: «black suitcase».'
            },
            { text: '. A young man can', isError: false },
            {
              text: 'sees',
              isError: true,
              options: ['see', 'seeing', 'to see'],
              correct: 'see',
              explanation: 'Після модального дієслова «can» вживаємо початкову форму без закінчення -s: «see».'
            },
            { text: 'the train on the platform.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто і що на картинці',
          options: [
            'In the picture, there is a train and several passengers with luggage.',
            'In the picture, there is a big yellow bus in a park.',
            'In the picture, there are a train and passengers.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are on a bright platform at a train station.',
            'They are in a small kitchen at home.',
            'They is on a platform at a station.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що роблять люди',
          options: [
            'A woman pulls a black suitcase, and a man looks at his watch.',
            'A woman eats an apple, and a man reads a newspaper.',
            'A woman pull a black suitcase, and a man look at watch.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Загальна атмосфера',
          options: [
            'The station is clean and bright, and people are ready to travel.',
            'It is raining inside the station, and nobody has luggage.',
            'The station are clean and bright.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The white and red passenger train stands',
          options: ['on the left', 'on the right', 'above'],
          answer: 'on the left',
          after: 'of the platform.'
        },
        {
          before: 'The woman with a black suitcase and the man walk',
          options: ['on the right', 'on the left', 'under'],
          answer: 'on the right',
          after: 'of the picture.'
        },
        {
          before: 'The black backpack is',
          options: ['on', 'under', 'in front of'],
          answer: 'on',
          after: 'the passenger\'s back.'
        },
        {
          before: 'The glass roof of the train station is',
          options: ['above', 'under', 'inside'],
          answer: 'above',
          after: 'the platform and the train.'
        }
      ],
      opinionQuestions: [
        {
          question: 'How do you usually travel to another city?',
          cliche: 'I usually travel ___ (by train / by car / by bus).'
        },
        {
          question: 'What do you take with you when you travel?',
          cliche: 'When I travel, I usually take ___ (a black suitcase / a backpack / my phone and tickets).'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_08',
    course: 'en-a1',
    pakiet: 3,
    clusterIndex: 8,
    title: 'Кластер 8: Хобі та творча майстерня (Hobbies & Art Studio)',
    subtitle: 'Захоплення, малювання та конструкція like + -ing • A1',
    duration: '25–35 хв',
    media: './media/a1_art_studio_painting.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'studio',
          ipa: '[ст\'юдіоу]',
          translation: 'студія, майстерня',
          example: 'This art studio is big and sunny.'
        },
        {
          term: 'paint',
          ipa: '[пейнт]',
          translation: 'малювати фарбами / фарба',
          example: 'Artists paint beautiful pictures here.'
        },
        {
          term: 'brush',
          ipa: '[браш]',
          translation: 'пензель',
          example: 'She holds a thin brush in her right hand.'
        },
        {
          term: 'picture / painting',
          ipa: '[пікчер / пейнтінг]',
          translation: 'картина',
          example: 'There is a green landscape in her painting.'
        },
        {
          term: 'color',
          ipa: '[калер]',
          translation: 'колір',
          example: 'Blue, green, and yellow are bright colors.'
        },
        {
          term: 'hobby',
          ipa: '[хобі]',
          translation: 'хобі, захоплення',
          example: 'Painting is my favorite hobby.'
        },
        {
          term: 'artist',
          ipa: '[артіст]',
          translation: 'художник',
          example: 'Four artists work in the studio today.'
        },
        {
          term: 'creative',
          ipa: '[кріейтів]',
          translation: 'творчий',
          example: 'People feel happy and creative here.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'On weekends, Helen goes to a bright art studio in the city center. Painting is her favorite hobby because it is calm and creative. In the studio, there are large windows and lots of sunlight. Helen stands near a wooden easel and paints a green nature picture with a brush. Other artists also paint their pictures in the room. On the wooden table on the right, there are many brushes and bright colors of paint.',
      questions: [
        {
          statement: 'Helen goes to the art studio on weekends.',
          correctIndex: 0,
          explanation: 'True (Правда) — на вихідних Гелен ходить до світлої художньої студії.'
        },
        {
          statement: 'Helen paints a picture of a big red car.',
          correctIndex: 1,
          explanation: 'False (Неправда) — вона малює зелений пейзаж природи (green nature picture).'
        },
        {
          statement: 'Helen pays twenty euros for each lesson.',
          correctIndex: 2,
          explanation: 'Not given — у тексті немає інформації про вартість занять.'
        }
      ],
      openQuestion: {
        question: 'Why does Helen like painting as a hobby?',
        sampleAnswer: 'Helen likes painting because it is calm and creative.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Конструкція like / love + дієслово-ing (любити щось робити):\n' +
        '• Коли ми говоримо про хобі та вподобання, після дієслів like (подобатися) або love (дуже любити) ставимо дієслово із закінченням -ing (або to + дієслово):\n' +
        '• I like painting. (Мені подобається малювати.)\n' +
        '• He loves reading books. (Він обожнює читати книги.)\n' +
        '• We like walking in the park. (Нам подобається гуляти в парку.)\n\n' +
        '2) Множина іменників із закінченням -es (після -s, -sh, -ch, -x, -o):\n' +
        '• Якщо слово закінчується на шиплячий звук (-sh, -ch, -s, -x), у множині додаємо -es:\n' +
        '• one brush -> many brushes (один пензель -> багато пензлів).\n' +
        '• one glass -> two glasses (одна склянка -> дві склянки).',
      step2a: {
        fillExercises: [
          {
            prompt: 'Helen likes ___ (paint) nature pictures in the studio. (вставте форму -ing)',
            answers: ['painting']
          },
          {
            prompt: 'Do you like ___ (draw) with pencils or brushes? (вставте форму -ing)',
            answers: ['drawing']
          },
          {
            prompt: 'My friends love ___ (visit) art galleries on Sunday. (вставте форму -ing)',
            answers: ['visiting']
          },
          {
            prompt: 'There are ten clean ___ (brush) in the glass on the table. (вставте множину)',
            answers: ['brushes']
          }
        ],
        clozeExercises: [
          {
            before: 'Mia: Hi, Sam! What is your favorite',
            options: ['hobby', 'desk', 'street'],
            answer: 'hobby',
            after: '?'
          },
          {
            before: 'Sam: I really like',
            options: ['painting', 'paint', 'paints'],
            answer: 'painting',
            after: 'in a small art studio.'
          },
          {
            before: 'Mia: That sounds very',
            options: ['creative', 'hungry', 'cold'],
            answer: 'creative',
            after: '! What colors do you use?'
          },
          {
            before: 'Sam: I love green, blue, and yellow. Look, there are many',
            options: ['brushes', 'brush', 'brushs'],
            answer: 'brushes',
            after: 'on that table!'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Моє улюблене хобі — малювання»?',
            options: [
              'My favorite hobby is painting.',
              'My lovely hobby paint.',
              'Hobby favorite my is to paint.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як запитати «Який твій улюблений колір?»',
            options: [
              'What is your favorite color?',
              'Which color you love most of all?',
              'What are your favorite colors is?'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «На столі стоять баночки з фарбою та пензлі»?',
            options: [
              'There are jars of paint and brushes on the table.',
              'On table stand paints and brushs.',
              'There is jars of paint and brushes.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'In the art studio, four', isError: false },
            {
              text: 'artist',
              isError: true,
              options: ['artists', 'artistes', 'an artist'],
              correct: 'artists',
              explanation: 'Після числівника «four» іменник має стояти в множині: «artists».'
            },
            { text: 'paint colorful pictures. A woman in an apron', isError: false },
            {
              text: 'like',
              isError: true,
              options: ['likes', 'liking', 'are like'],
              correct: 'likes',
              explanation: 'Для «a woman / she» у Present Simple додаємо закінчення -s: «likes».'
            },
            { text: 'painting trees and sky. On the wooden table, there are many', isError: false },
            {
              text: 'brushs',
              isError: true,
              options: ['brushes', 'brush', 'brushies'],
              correct: 'brushes',
              explanation: 'Після шиплячого -sh у множині додаємо закінчення -es: «brushes».'
            },
            { text: '.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there are four artists painting in a studio.',
            'In the picture, there are two swimmers in a swimming pool.',
            'In the picture, there is four artists in a studio.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are in a bright, spacious art studio with large windows.',
            'They are in a crowded subway station underground.',
            'They are in a bright studio with a large windows.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що вони роблять',
          options: [
            'A woman in an apron paints a landscape picture with a brush.',
            'A woman in an apron cooks soup on a big stove.',
            'A woman in an apron paint a picture with brush.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Предмети та атмосфера',
          options: [
            'There are brushes and paints on the table, and the room is sunny.',
            'The room has no windows, and there are no colors in the studio.',
            'There is brushes and paints on the table.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The woman painting a landscape stands',
          options: ['on the left', 'on the right', 'under'],
          answer: 'on the left',
          after: 'of the picture.'
        },
        {
          before: 'The wooden table with paints and brushes is',
          options: ['on the right', 'on the left', 'above'],
          answer: 'on the right',
          after: 'of the studio.'
        },
        {
          before: 'Many brushes and jars of paint are',
          options: ['on', 'under', 'behind'],
          answer: 'on',
          after: 'the wooden table.'
        },
        {
          before: 'Colorful paint spots and large windows are',
          options: ['behind', 'in front of', 'under'],
          answer: 'behind',
          after: 'the artists on the wall.'
        }
      ],
      opinionQuestions: [
        {
          question: 'What is your favorite hobby in your free time?',
          cliche: 'In my free time, I like ___ (painting / reading / walking / playing music / fixing things).'
        },
        {
          question: 'What colors do you like most?',
          cliche: 'My favorite colors are ___ (blue and green / black and white / yellow and red).'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_09',
    course: 'en-a1',
    pakiet: 3,
    clusterIndex: 9,
    title: 'Кластер 9: Навчання у бібліотеці (Education & Library)',
    subtitle: 'Бібліотека, навчання та заперечення don\'t / doesn\'t • A1',
    duration: '25–35 хв',
    media: './media/a1_library_reading_studying.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'library',
          ipa: '[лайбрері]',
          translation: 'бібліотека',
          example: 'The city library is quiet and comfortable.'
        },
        {
          term: 'student',
          ipa: '[ст\'юдент]',
          translation: 'студент / учень',
          example: 'A young student sits at the wooden desk.'
        },
        {
          term: 'study',
          ipa: '[стаді]',
          translation: 'вчитися, вивчати',
          example: 'I study English every day.'
        },
        {
          term: 'read',
          ipa: '[рід]',
          translation: 'читати',
          example: 'She reads an interesting book at the table.'
        },
        {
          term: 'write',
          ipa: '[райт]',
          translation: 'писати',
          example: 'He writes new English words in his notebook.'
        },
        {
          term: 'lamp',
          ipa: '[лемп]',
          translation: 'лампа',
          example: 'There is a green desk lamp on the left.'
        },
        {
          term: 'quiet',
          ipa: '[квайет]',
          translation: 'тихий, спокійний',
          example: 'People are very quiet in the library.'
        },
        {
          term: 'learn',
          ipa: '[льорн]',
          translation: 'вчити, дізнаватися нове',
          example: 'We learn new grammar rules in class.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'Sophia is a university student. Every afternoon, she goes to the library to study and learn English. The reading room is very quiet and warm. Sophia sits at a wooden table with a small desk lamp on the left. She reads a thick book and writes important notes in her notebook. Next to her notebook, there is an open laptop. Behind Sophia, there are tall wooden shelves with hundreds of books, and another student studies quietly at a table.',
      questions: [
        {
          statement: 'Sophia goes to the library every afternoon to study English.',
          correctIndex: 0,
          explanation: 'True (Правда) — щодня по обіді Софія ходить до бібліотеки вчити англійську.'
        },
        {
          statement: 'The reading room in the library is loud and noisy.',
          correctIndex: 1,
          explanation: 'False (Неправда) — читальна зала дуже тиха і тепла (very quiet and warm).'
        },
        {
          statement: 'Sophia studies medicine and biology at the university.',
          correctIndex: 2,
          explanation: 'Not given — у тексті не вказано, яку саме спеціальність вона вивчає.'
        }
      ],
      openQuestion: {
        question: 'What is on the table next to Sophia in the library?',
        sampleAnswer: 'On the table, there is a desk lamp, a stack of books, an open book, a notebook, a pen, and an open laptop.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Заперечення у Present Simple (don\'t / doesn\'t):\n' +
        '• Щоб сказати «не» у теперішньому простому часі, використовуємо допоміжне дієслово do not (don\'t) або does not (doesn\'t):\n' +
        '• Для I / you / we / they: don\'t + дієслово без закінчень: We don\'t talk loudly in the library. (Ми не розмовляємо голосно в бібліотеці.)\n' +
        '• Для he / she / it: doesn\'t + дієслово БЕЗ закінчення -s: She doesn\'t drink coffee here. (Вона не п\'є тут каву — закінчення -s забрало слово doesn\'t!).\n\n' +
        '2) Прийменники місця in / on / next to (в / на / поруч із):\n' +
        '• in the library (у бібліотеці), on the table (на столі), next to the laptop (поруч із ноутбуком).',
      step2a: {
        fillExercises: [
          {
            prompt: 'Students ___ talk loudly in the quiet library. (вставте don\'t або doesn\'t)',
            answers: ['don\'t', 'do not']
          },
          {
            prompt: 'Sophia ___ study at home in the afternoon; she goes to the library. (вставте don\'t або doesn\'t)',
            answers: ['doesn\'t', 'does not']
          },
          {
            prompt: 'I ___ have a red pen, I have a blue pen. (вставте don\'t або doesn\'t)',
            answers: ['don\'t', 'do not']
          },
          {
            prompt: 'That student ___ use a phone during the lesson. (вставте don\'t або doesn\'t)',
            answers: ['doesn\'t', 'does not']
          }
        ],
        clozeExercises: [
          {
            before: 'Leo: Hi, Sophia! Do you',
            options: ['study', 'studies', 'studying'],
            answer: 'study',
            after: 'here every day?'
          },
          {
            before: 'Sophia: No, I',
            options: ['don\'t', 'doesn\'t', 'am not'],
            answer: 'don\'t',
            after: 'come here on Sundays because the library is closed.'
          },
          {
            before: 'Leo: What language are you',
            options: ['learning', 'learn', 'learns'],
            answer: 'learning',
            after: 'now?'
          },
          {
            before: 'Sophia: I am learning English. It is',
            options: ['quiet', 'noisy', 'cold'],
            answer: 'quiet',
            after: 'here, so it is easy to read!'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Вона вивчає англійську в бібліотеці»?',
            options: [
              'She studies English in the library.',
              'She is learn English at library.',
              'She study English in a library.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Він не дивиться телевізор увечері»?',
            options: [
              'He doesn\'t watch TV in the evening.',
              'He don\'t watches TV at evening.',
              'He not watch TV in evening.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «На столі стоїть настільна лампа поруч із книгами»?',
            options: [
              'There is a desk lamp next to the books on the table.',
              'On table stand lamp near book.',
              'There are a desk lamp next to books.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'In the library, Anna', isError: false },
            {
              text: 'don\'t',
              isError: true,
              options: ['doesn\'t', 'isn\'t', 'not'],
              correct: 'doesn\'t',
              explanation: '«Anna / she» — третя особа однини, тому вживаємо «doesn\'t».'
            },
            { text: 'use her phone. She reads a book and writes new', isError: false },
            {
              text: 'word',
              isError: true,
              options: ['words', 'wordes', 'a words'],
              correct: 'words',
              explanation: 'Після «new» без артикля потрібна множина іменника: «words».'
            },
            { text: 'in her notebook. Behind her, there', isError: false },
            {
              text: 'is',
              isError: true,
              options: ['are', 'am', 'be'],
              correct: 'are',
              explanation: '«Many tall bookshelves» — це множина, тому ставимо «are».'
            },
            { text: 'many tall bookshelves.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there is a young female student at a desk.',
            'In the picture, there are two football players on a green field.',
            'In the picture, there are a young student at a desk.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вона знаходиться',
          options: [
            'She is in a quiet library with tall wooden bookshelves behind her.',
            'She is in a noisy supermarket near a shopping cart.',
            'She are in a quiet library with bookshelves.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що вона робить',
          options: [
            'She is reading an open book and writing notes in her notebook.',
            'She is eating a big croissant and talking on the phone.',
            'She reading an open book and write notes.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Предмети на столі та атмосфера',
          options: [
            'There is a lamp, a stack of books, and a laptop on the table.',
            'The table is empty, and the room is completely dark.',
            'There are a lamp and a laptop on the table.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The desk lamp and the stack of three books are',
          options: ['on the left', 'on the right', 'under'],
          answer: 'on the left',
          after: 'of the table.'
        },
        {
          before: 'The open silver laptop is',
          options: ['on the right', 'on the left', 'behind'],
          answer: 'on the right',
          after: 'of the table.'
        },
        {
          before: 'The open book and notebook are',
          options: ['in front of', 'behind', 'under'],
          answer: 'in front of',
          after: 'the student on the wooden table.'
        },
        {
          before: 'Tall wooden bookshelves and another student are',
          options: ['behind', 'in front of', 'on'],
          answer: 'behind',
          after: 'the girl.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Why are you learning English?',
          cliche: 'I am learning English because ___ (I want to travel / I need it for work / it is interesting).'
        },
        {
          question: 'Do you like reading paper books or e-books?',
          cliche: 'I usually prefer ___ (paper books / e-books) because ___ (they are comfortable / I can read anywhere).'
        }
      ]
    }
  }
);
