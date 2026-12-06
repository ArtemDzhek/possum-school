window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_EN_A1_01',
    course: 'en-a1',
    pakiet: 1,
    clusterIndex: 1,
    title: 'Кластер 1: Знайомство та кав\'ярня (Greetings & Cafe)',
    subtitle: 'Базове спілкування в кав\'ярні • A1',
    duration: '25–35 хв',
    media: './media/a1_cafe_greeting_friends.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'hello / hi',
          ipa: '[хелоу / хай]',
          translation: 'привіт',
          example: 'Hello! Nice to meet you.'
        },
        {
          term: 'name',
          ipa: '[нейм]',
          translation: 'ім\'я',
          example: 'My name is Alex.'
        },
        {
          term: 'friend',
          ipa: '[френд]',
          translation: 'друг / подруга',
          example: 'Anna is my good friend.'
        },
        {
          term: 'coffee',
          ipa: '[кофі]',
          translation: 'кава',
          example: 'I drink hot coffee in the morning.'
        },
        {
          term: 'water',
          ipa: '[вотер]',
          translation: 'вода',
          example: 'A glass of water is on the table.'
        },
        {
          term: 'croissant',
          ipa: '[круасан]',
          translation: 'круасан',
          example: 'This fresh croissant is very good.'
        },
        {
          term: 'table',
          ipa: '[тейбл]',
          translation: 'стіл',
          example: 'We sit at a small wooden table.'
        },
        {
          term: 'phone',
          ipa: '[фоун]',
          translation: 'телефон',
          example: 'My black phone is on the table.'
        }
      ],
      readingTitle: 'Діалог для читання (Рівень A1)',
      readingText:
        'Alex: Hello, Anna! How are you today?\n' +
        'Anna: Hi, Alex! I am fine, thank you. And you?\n' +
        'Alex: I am very good. Sit at this small table, please.\n' +
        'Anna: Thank you. The coffee here is great!\n' +
        'Alex: Yes, and the fresh croissant on the plate is for you.\n' +
        'Anna: Oh, thanks! A glass of cold water is also good. Is this your black phone on the table?\n' +
        'Alex: Yes, it is my phone. Let\'s talk!',
      questions: [
        {
          statement: 'Alex and Anna are in a cafe.',
          correctIndex: 0,
          explanation: 'True (Правда) — вони сидять за столиком у кав\'ярні та замовляють каву.'
        },
        {
          statement: 'There is a cup of tea on the table.',
          correctIndex: 1,
          explanation: 'False (Неправда) — на столі кава та склянка холодної води, а не чай.'
        },
        {
          statement: 'Anna is from London.',
          correctIndex: 2,
          explanation: 'Not given — у діалозі немає інформації про те, звідки Анна.'
        }
      ],
      openQuestion: {
        question: 'What food and drinks are on the table in the dialogue?',
        sampleAnswer: 'There is coffee, a glass of cold water, and a fresh croissant on the table.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Дієслово to be (бути) у теперішньому часі:\n' +
        'В англійському реченні обов\'язково має бути дієслово. Там, де українською ми кажемо «Я Алекс» або «Вона вдома», англійською ставимо форму to be:\n' +
        '• I am (Я є) -> I am Alex.\n' +
        '• He / She / It is (Він / Вона / Воно є) -> She is my friend. It is a phone.\n' +
        '• You / We / They are (Ти, Ви / Ми / Вони є) -> We are in a cafe.\n\n' +
        '2) Присвійні займенники my / your (мій / твій, ваш):\n' +
        '• my [май] — мій, моя, моє -> my name (моє ім\'я), my coffee (моя кава).\n' +
        '• your [йор] — твій, ваш -> your phone (твій телефон), your friend (твій друг).',
      step2a: {
        fillExercises: [
          {
            prompt: 'Hello! I ___ Anna. (вставте am, is або are)',
            answers: ['am']
          },
          {
            prompt: 'Alex ___ my good friend. (вставте am, is або are)',
            answers: ['is']
          },
          {
            prompt: 'We ___ at a small wooden table. (вставте am, is або are)',
            answers: ['are']
          },
          {
            prompt: 'This ___ my new black phone. (вставте am, is або are)',
            answers: ['is']
          }
        ],
        clozeExercises: [
          {
            before: 'Tom: Hi! What',
            options: ['is', 'are', 'am'],
            answer: 'is',
            after: 'your name?'
          },
          {
            before: 'Kate: My name',
            options: ['am', 'is', 'are'],
            answer: 'is',
            after: 'Kate. Nice to meet you!'
          },
          {
            before: 'Tom: Nice to meet you too.',
            options: ['Are', 'Is', 'Am'],
            answer: 'Are',
            after: 'you hungry?'
          },
          {
            before: 'Kate: No, thank you, but a cup of',
            options: ['coffee', 'table', 'phone'],
            answer: 'coffee',
            after: 'is great.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Приємно познайомитися»?',
            options: [
              'Nice to meet you.',
              'Good to know you.',
              'Pleasant to meet.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як запитати «Як у тебе справи?» у друга?',
            options: [
              'How are you?',
              'How is your things?',
              'What are you?'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Це моя чашка кави»?',
            options: [
              'This is my cup of coffee.',
              'This my cup coffee.',
              'It are my coffee cup.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Hello! My name', isError: false },
            {
              text: 'are',
              isError: true,
              options: ['is', 'am', 'be'],
              correct: 'is',
              explanation: '«My name» — це однина (it), тому вживаємо форму «is».'
            },
            { text: 'Mark. I', isError: false },
            {
              text: 'is',
              isError: true,
              options: ['am', 'are', 'be'],
              correct: 'am',
              explanation: 'Із займенником «I» (я) завжди вживаємо форму «am».'
            },
            { text: 'in a small cafe with my friend Anna. Two white cups and a croissant', isError: false },
            {
              text: 'is',
              isError: true,
              options: ['are', 'am', 'be'],
              correct: 'are',
              explanation: '«Two white cups and a croissant» — це множина, тому потрібна форма «are».'
            },
            { text: 'on the wooden table.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто і що на картинці',
          options: [
            'In the picture, there are two friends, a man and a woman.',
            'In the picture, there are three children at school.',
            'In the picture, there is two friends.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are in a cozy cafe at a round wooden table.',
            'They are in a park on a green bench.',
            'They is in a cafe at a table.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що вони роблять і що на столі',
          options: [
            'They talk and smile, and there are two cups of coffee on the table.',
            'They eat big pizzas and drink red juice.',
            'They talks and smiles at the table.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Загальна атмосфера',
          options: [
            'The cafe is bright and the atmosphere is very warm.',
            'The room is dark and the people are sad.',
            'The cafe are bright and warm.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The man in a light shirt sits',
          options: ['on the left', 'on the right', 'behind'],
          answer: 'on the left',
          after: '.'
        },
        {
          before: 'The woman in a green sweater sits',
          options: ['on the right', 'on the left', 'under'],
          answer: 'on the right',
          after: '.'
        },
        {
          before: 'The croissant and the black phone are',
          options: ['on', 'in', 'under'],
          answer: 'on',
          after: 'the wooden table.'
        },
        {
          before: 'A green plant in a pot is',
          options: ['behind', 'in front of', 'under'],
          answer: 'behind',
          after: 'the table near the window.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Do you like coffee or tea in the morning?',
          cliche: 'In the morning, I like ___ (coffee / tea). I usually drink it ___ (at home / in a cafe).'
        },
        {
          question: 'Where do you usually meet your friends?',
          cliche: 'I usually meet my friends ___ (in a cafe / in the park / at home).'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_02',
    course: 'en-a1',
    pakiet: 1,
    clusterIndex: 2,
    title: 'Кластер 2: Мій ранок та сніданок вдома (Morning & Breakfast)',
    subtitle: 'Ранкові звички та їжа • A1',
    duration: '25–35 хв',
    media: './media/a1_morning_kitchen_breakfast.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'breakfast',
          ipa: '[брекфаст]',
          translation: 'сніданок',
          example: 'I eat breakfast at eight o\'clock.'
        },
        {
          term: 'kitchen',
          ipa: '[кітчен]',
          translation: 'кухня',
          example: 'Our kitchen is bright and clean.'
        },
        {
          term: 'tea',
          ipa: '[ті]',
          translation: 'чай',
          example: 'He pours hot tea into a white cup.'
        },
        {
          term: 'bread',
          ipa: '[бред]',
          translation: 'хліб',
          example: 'Fresh bread is on the wooden board.'
        },
        {
          term: 'apple',
          ipa: '[епл]',
          translation: 'яблуко',
          example: 'I eat an apple every morning.'
        },
        {
          term: 'juice',
          ipa: '[джус]',
          translation: 'сік',
          example: 'There is a glass of orange juice on the table.'
        },
        {
          term: 'eggs',
          ipa: '[егз]',
          translation: 'яйця / яєчня',
          example: 'Fried eggs and toast are on the plate.'
        },
        {
          term: 'chair',
          ipa: '[чеа]',
          translation: 'стілець',
          example: 'A wooden chair is next to the table.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'Every morning, Daniel wakes up at seven o\'clock and goes to the kitchen. His kitchen is light and cozy. For breakfast, Daniel likes simple and healthy food. On the wooden table, there is fresh bread, two red apples, and a plate with fried eggs. He drinks a glass of orange juice and pours hot tea from a glass teapot into a white cup. A wooden chair stands near the table, and a round clock hangs on the white wall. After breakfast, Daniel is ready for a new day.',
      questions: [
        {
          statement: 'Daniel has breakfast in the kitchen.',
          correctIndex: 0,
          explanation: 'True (Правда) — щоранку Деніел іде на кухню снідати.'
        },
        {
          statement: 'Daniel drinks black coffee for breakfast.',
          correctIndex: 1,
          explanation: 'False (Неправда) — він п\'є склянку апельсинового соку та гарячий чай.'
        },
        {
          statement: 'Daniel goes to work by bus after breakfast.',
          correctIndex: 2,
          explanation: 'Not given — у тексті не вказано, як він добирається на роботу.'
        }
      ],
      openQuestion: {
        question: 'What food is on Daniel\'s kitchen table?',
        sampleAnswer: 'On the table, there is fresh bread, two red apples, fried eggs, toast, orange juice, and tea.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Артиклі a / an з обчислюваними іменниками в однині:\n' +
        '• Артикль a ставимо перед словом, що починається з приголосного звука: a cup (чашка), a chair (стілець), a glass (склянка).\n' +
        '• Артикль an ставимо перед словом, що починається з голосного звука (a, e, i, o, u): an apple (яблуко), an egg (яйце), an orange (апельсин).\n' +
        '• Перед незлічуваними продуктами та рідинами (bread — хліб, tea — чай, juice — сік, water — вода) артикль a/an НЕ ставиться!\n\n' +
        '2) Теперішній простий час (Present Simple) для звичних дій:\n' +
        'Для I / you / we / they дієслово вживається без закінчень (I eat, we drink). Для he / she / it додаємо закінчення -s (He eats, she drinks).',
      step2a: {
        fillExercises: [
          {
            prompt: 'Daniel eats ___ apple every morning. (вставте a, an або - якщо артикль не потрібен)',
            answers: ['an']
          },
          {
            prompt: 'There is ___ white cup on the table. (вставте a, an або -)',
            answers: ['a']
          },
          {
            prompt: 'I drink ___ orange juice for breakfast. (вставте a, an або -)',
            answers: ['-']
          },
          {
            prompt: 'A wooden chair is next to ___ table. (вставте a або the)',
            answers: ['the', 'a']
          }
        ],
        clozeExercises: [
          {
            before: 'Mom: Good morning! Do you want',
            options: ['a', 'an', '-'],
            answer: '-',
            after: 'tea or juice?'
          },
          {
            before: 'Leo: Good morning! I want a glass of orange',
            options: ['juice', 'chair', 'clock'],
            answer: 'juice',
            after: ', please.'
          },
          {
            before: 'Mom: Here you are. Do you eat',
            options: ['eggs', 'egg', 'an eggs'],
            answer: 'eggs',
            after: 'in the morning?'
          },
          {
            before: 'Leo: Yes, and I also eat',
            options: ['an', 'a', '-'],
            answer: 'an',
            after: 'apple.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Я снідаю о восьмій ранку»?',
            options: [
              'I have breakfast at eight in the morning.',
              'I eat a breakfast in eight hours.',
              'My breakfast is eight time.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «На столі є свіжий хліб»?',
            options: [
              'There is fresh bread on the table.',
              'On table is a fresh bread.',
              'There are a breads on table.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Він п\'є гарячий чай»?',
            options: [
              'He drinks hot tea.',
              'He drink a hot tea.',
              'He is drink hot tea.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'In the morning, Paul', isError: false },
            {
              text: 'go',
              isError: true,
              options: ['goes', 'going', 'is go'],
              correct: 'goes',
              explanation: 'Для «Paul / he» у Present Simple додаємо закінчення -es: «goes».'
            },
            { text: 'to the kitchen. He eats', isError: false },
            {
              text: 'a',
              isError: true,
              options: ['fresh', 'an', 'many'],
              correct: 'fresh',
              explanation: 'Слово «bread» (хліб) незлічуване, тому артикль «a» перед ним не вживається.'
            },
            { text: 'bread and fried eggs. Then he', isError: false },
            {
              text: 'drink',
              isError: true,
              options: ['drinks', 'drinking', 'are drink'],
              correct: 'drinks',
              explanation: 'Для займенника «he» дієслово в Present Simple потребує закінчення -s: «drinks».'
            },
            { text: 'a cup of hot tea.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there is a young man in a blue t-shirt.',
            'In the picture, there is an old woman in a red coat.',
            'In the picture, there are a young man.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де він знаходиться',
          options: [
            'He is in a bright modern kitchen near a wooden table.',
            'He is in a busy supermarket near the exit.',
            'He are in a bright modern kitchen.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що він робить',
          options: [
            'He pours hot tea from a glass teapot into a white cup.',
            'He washes dishes and cleans the window.',
            'He pour hot tea into a white cup.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Що є на столі та навколо',
          options: [
            'On the table, there is bread, two apples, juice, and eggs.',
            'On the table, there is only a laptop and books.',
            'On the table, there are bread and juice.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'A wooden chair is',
          options: ['on the left', 'on the right', 'on'],
          answer: 'on the left',
          after: 'of the table.'
        },
        {
          before: 'The man stands',
          options: ['on the right', 'under', 'inside'],
          answer: 'on the right',
          after: 'of the table.'
        },
        {
          before: 'The bread, apples, and orange juice are',
          options: ['on', 'behind', 'under'],
          answer: 'on',
          after: 'the table.'
        },
        {
          before: 'A round clock hangs',
          options: ['on', 'in', 'under'],
          answer: 'on',
          after: 'the wall behind the table.'
        }
      ],
      opinionQuestions: [
        {
          question: 'What do you usually eat for breakfast?',
          cliche: 'For breakfast, I usually eat ___ (eggs / bread / fruit) and drink ___ (tea / coffee / juice).'
        },
        {
          question: 'What time do you wake up in the morning?',
          cliche: 'I usually wake up at ___ (seven / eight / nine) o\'clock in the morning.'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_03',
    course: 'en-a1',
    pakiet: 1,
    clusterIndex: 3,
    title: 'Кластер 3: Прогулянка містом та парк (City & Park Walk)',
    subtitle: 'Міський простір, транспорт та опис • A1',
    duration: '25–35 хв',
    media: './media/a1_city_street_park_walk.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'street',
          ipa: '[стріт]',
          translation: 'вулиця',
          example: 'This city street is clean and sunny.'
        },
        {
          term: 'park',
          ipa: '[парк]',
          translation: 'парк',
          example: 'Many green trees are in the park.'
        },
        {
          term: 'bench',
          ipa: '[бенч]',
          translation: 'лавка',
          example: 'A man sits on a wooden bench.'
        },
        {
          term: 'book',
          ipa: '[бук]',
          translation: 'книга',
          example: 'He reads an interesting book.'
        },
        {
          term: 'bag / backpack',
          ipa: '[бег / бекпек]',
          translation: 'сумка / рюкзак',
          example: 'A blue backpack is on the bench.'
        },
        {
          term: 'dog',
          ipa: '[дог]',
          translation: 'собака',
          example: 'The woman walks with her brown dog.'
        },
        {
          term: 'car',
          ipa: '[кар]',
          translation: 'автомобіль',
          example: 'A small red car is on the street.'
        },
        {
          term: 'bike',
          ipa: '[байк]',
          translation: 'велосипед',
          example: 'A black bike is near the sidewalk.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'It is a warm and sunny day in the city. Near the green park, there is a quiet street with nice houses. On a wooden bench, a young man sits and reads a book. Next to him, there is a blue backpack. On the sidewalk, a woman in a yellow jacket stands with her friendly brown dog. On the street, there is a small red car, and a black bike is near the houses. People enjoy the good weather outdoors.',
      questions: [
        {
          statement: 'The man on the bench is reading a book.',
          correctIndex: 0,
          explanation: 'True (Правда) — чоловік сидить на дерев\'яній лавці та читає книгу.'
        },
        {
          statement: 'The woman has a white cat.',
          correctIndex: 1,
          explanation: 'False (Неправда) — у жінки рудий собака (friendly brown dog), а не кіт.'
        },
        {
          statement: 'The man and the woman are brother and sister.',
          correctIndex: 2,
          explanation: 'Not given — у тексті не сказано, чи знайомі вони між собою.'
        }
      ],
      openQuestion: {
        question: 'What vehicles can you see on the street in the text?',
        sampleAnswer: 'There is a small red car and a black bike on the street.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Конструкція There is / There are (Є / Знаходиться):\n' +
        'Використовується, коли ми описуємо, що десь є або знаходиться. Починаємо речення з There is / There are, а місце вказуємо в кінці:\n' +
        '• There is + однина (1 предмет): There is a red car on the street. (На вулиці є червона машина.)\n' +
        '• There are + множина (2 і більше предметів): There are green trees in the park. (У парку є зелені дерева.)\n\n' +
        '2) Порядок слів: Прикметник (колір, розмір) перед іменником:\n' +
        'В англійській мові колір чи ознака завжди стоїть ПЕРЕД предметом: a blue bag (синій рюкзак), a yellow jacket (жовта куртка), a red car (червона машина).',
      step2a: {
        fillExercises: [
          {
            prompt: 'There ___ a blue backpack on the bench. (вставте is або are)',
            answers: ['is']
          },
          {
            prompt: 'There ___ many green trees in the park. (вставте is або are)',
            answers: ['are']
          },
          {
            prompt: 'There ___ a small red car on the street. (вставте is або are)',
            answers: ['is']
          },
          {
            prompt: 'There ___ nice houses behind the street. (вставте is або are)',
            answers: ['are']
          }
        ],
        clozeExercises: [
          {
            before: 'Ben: Look!',
            options: ['There is', 'There are', 'They is'],
            answer: 'There is',
            after: 'a nice park near our street.'
          },
          {
            before: 'Lucy: Yes! And there',
            options: ['are', 'is', 'am'],
            answer: 'are',
            after: 'two benches under the trees.'
          },
          {
            before: 'Ben: Who is that woman with a',
            options: ['brown dog', 'dog brown', 'dogs brown'],
            answer: 'brown dog',
            after: '?'
          },
          {
            before: 'Lucy: That is my neighbor Sarah. She walks her dog every day.',
            options: ['She', 'He', 'It'],
            answer: 'She',
            after: 'loves this park.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «На лавці лежить синій рюкзак»?',
            options: [
              'There is a blue backpack on the bench.',
              'On the bench lies backpack blue.',
              'There are blue backpack on bench.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Жінка у жовтій куртці стоїть на вулиці»?',
            options: [
              'A woman in a yellow jacket stands on the street.',
              'A woman in jacket yellow stand on street.',
              'Woman yellow jacket is stand street.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «У парку багато зелених дерев»?',
            options: [
              'There are many green trees in the park.',
              'In the park is many trees green.',
              'There is many green tree in park.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'In the city park, there', isError: false },
            {
              text: 'are',
              isError: true,
              options: ['is', 'am', 'be'],
              correct: 'is',
              explanation: '«A wooden bench» — це однина, тому вживаємо «there is».'
            },
            { text: 'a wooden bench. A man sits on the bench and reads a', isError: false },
            {
              text: 'book interesting',
              isError: true,
              options: ['interesting book', 'books interesting', 'interest book'],
              correct: 'interesting book',
              explanation: 'В англійській мові прикметник завжди ставимо перед іменником: «interesting book».'
            },
            { text: '. On the street, there', isError: false },
            {
              text: 'is',
              isError: true,
              options: ['are', 'am', 'be'],
              correct: 'are',
              explanation: '«Two cars and a bike» — це множина, тому потрібна форма «there are».'
            },
            { text: 'two cars and a bike.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there is a man on a bench and a woman with a dog.',
            'In the picture, there are two police officers in a bus.',
            'In the picture, there is a man and a woman with dogs.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are on a sunny city street next to a green park.',
            'They are inside a big shopping mall.',
            'They is on a sunny city street.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що вони роблять',
          options: [
            'The man reads a book, and the woman stands with her brown dog.',
            'The man rides a bike, and the woman runs away.',
            'The man read a book, and the woman stand.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Загальна атмосфера та транспорт',
          options: [
            'There is a red car on the road, and the weather is sunny and warm.',
            'It is raining heavily and the street is empty.',
            'There are a red car on the road.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The man on the wooden bench is',
          options: ['on the left', 'on the right', 'behind'],
          answer: 'on the left',
          after: 'of the picture.'
        },
        {
          before: 'The woman with the brown dog stands',
          options: ['on the right', 'on the left', 'under'],
          answer: 'on the right',
          after: 'of the picture.'
        },
        {
          before: 'The blue backpack is',
          options: ['on', 'under', 'in front of'],
          answer: 'on',
          after: 'the wooden bench next to the man.'
        },
        {
          before: 'Green trees and city houses are',
          options: ['behind', 'in front of', 'on'],
          answer: 'behind',
          after: 'the street in the background.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Do you like walking in the park?',
          cliche: 'Yes, I like walking in the park because ___ (the weather is nice / there are many trees / it is quiet).'
        },
        {
          question: 'What color is your bag or jacket?',
          cliche: 'My bag is ___ (black / blue / brown), and my jacket is ___ (black / green / yellow).'
        }
      ]
    }
  }
);
