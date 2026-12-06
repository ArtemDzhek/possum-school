window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_EN_A1_04',
    course: 'en-a1',
    pakiet: 2,
    clusterIndex: 4,
    title: 'Кластер 4: Покупки у супермаркеті (Food & Shopping)',
    subtitle: 'Продукти, кількість та покупки • A1',
    duration: '25–35 хв',
    media: './media/a1_supermarket_shopping_cart.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'supermarket',
          ipa: '[супермаркет]',
          translation: 'супермаркет',
          example: 'I buy food in a big supermarket.'
        },
        {
          term: 'cart / trolley',
          ipa: '[карт / тролі]',
          translation: 'візок для покупок',
          example: 'There is a metal cart near the door.'
        },
        {
          term: 'milk',
          ipa: '[мілк]',
          translation: 'молоко',
          example: 'She puts a carton of milk into the cart.'
        },
        {
          term: 'banana',
          ipa: '[бенана]',
          translation: 'банан',
          example: 'Yellow bananas are sweet and healthy.'
        },
        {
          term: 'bread / baguette',
          ipa: '[бред / багет]',
          translation: 'хліб / багет',
          example: 'We need fresh bread for dinner.'
        },
        {
          term: 'buy',
          ipa: '[бай]',
          translation: 'купувати',
          example: 'I buy apples and water every day.'
        },
        {
          term: 'cashier',
          ipa: '[кешір]',
          translation: 'касир / продавець на касі',
          example: 'The friendly cashier works at the checkout.'
        },
        {
          term: 'cheap / expensive',
          ipa: '[чіп / ікспенсів]',
          translation: 'дешевий / дорогий',
          example: 'Fruit in this shop is very cheap.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'Every Saturday, Emma goes to a big supermarket near her house. She takes a shopping cart and walks along the shelves. Today, Emma wants to buy healthy food for the week. She puts fresh bread, a bottle of water, a carton of milk, and yellow bananas into her cart. The fruit here is fresh and cheap, so she also takes four red apples. At the checkout, a friendly cashier smiles and says hello. Emma pays for her food and goes home happy.',
      questions: [
        {
          statement: 'Emma goes to the supermarket every Saturday.',
          correctIndex: 0,
          explanation: 'True (Правда) — щосуботи Емма ходить до великого супермаркету.'
        },
        {
          statement: 'Emma puts milk, bananas, and bread into her shopping cart.',
          correctIndex: 0,
          explanation: 'True (Правда) — у візок вона кладе хліб, воду, молоко, банани та яблука.'
        },
        {
          statement: 'The cashier in the supermarket is angry and tired.',
          correctIndex: 1,
          explanation: 'False (Неправда) — касир усміхнений і привітний (friendly cashier smiles).'
        }
      ],
      openQuestion: {
        question: 'What food and drinks does Emma buy in the supermarket?',
        sampleAnswer: 'Emma buys fresh bread, a bottle of water, milk, yellow bananas, and four red apples.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Злічувані та незлічувані іменники (Countable & Uncountable Nouns) + some / a / an:\n' +
        '• Злічувані предмети (можна порахувати: 1, 2, 3...) в однині мають артикль a/an, а в множині додають закінчення -s: an apple -> two apples, a banana -> three bananas.\n' +
        '• Незлічувані продукти та рідини (milk — молоко, water — вода, bread — хліб) НЕ мають множини і не вживаються з a/an! Для кількості кажемо some milk (трохи молока) або a bottle of water (пляшка води).\n\n' +
        '2) Запитання з How much / How many (Скільки?):\n' +
        '• How many + множина (злічувані): How many apples do you buy? (Скільки яблук ти купуєш?)\n' +
        '• How much + однина (незлічувані): How much milk is in the cart? (Скільки молока у візку?)',
      step2a: {
        fillExercises: [
          {
            prompt: 'Emma puts ___ yellow banana into the cart. (вставте some, a або an)',
            answers: ['a']
          },
          {
            prompt: 'We need ___ milk and fresh bread. (вставте some, a або an)',
            answers: ['some']
          },
          {
            prompt: 'There is ___ red apple on the shelf. (вставте some, a або an)',
            answers: ['a']
          },
          {
            prompt: 'She buys ___ water every morning. (вставте some, a або an)',
            answers: ['some']
          }
        ],
        clozeExercises: [
          {
            before: 'Mark: Hello! How',
            options: ['many', 'much', 'is'],
            answer: 'many',
            after: 'bananas do you need?'
          },
          {
            before: 'Anna: Five bananas, please. And how',
            options: ['much', 'many', 'are'],
            answer: 'much',
            after: 'milk is in the fridge?'
          },
          {
            before: 'Mark: We have no milk. Let\'s buy',
            options: ['some', 'a', 'an'],
            answer: 'some',
            after: 'milk and a fresh baguette.'
          },
          {
            before: 'Anna: Good idea! The',
            options: ['cashier', 'cart', 'shelf'],
            answer: 'cashier',
            after: 'is over there on the right.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Я хочу купити молоко та яблука»?',
            options: [
              'I want to buy some milk and apples.',
              'I want buy a milk and apple.',
              'I am want to buy milks and apples.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як запитати у магазині «Скільки це коштує?»',
            options: [
              'How much is this?',
              'How many money it cost?',
              'What price are this?'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «У візку є пляшка води»?',
            options: [
              'There is a bottle of water in the cart.',
              'In cart is water bottle.',
              'There are a water in the cart.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'In the supermarket, Laura buys', isError: false },
            {
              text: 'a',
              isError: true,
              options: ['some', 'an', 'many'],
              correct: 'some',
              explanation: 'Слово «milk» незлічуване, тому перед ним вживаємо «some», а не артикль «a».'
            },
            { text: 'milk and three', isError: false },
            {
              text: 'banana',
              isError: true,
              options: ['bananas', 'bananaes', 'a banana'],
              correct: 'bananas',
              explanation: 'Після числівника «three» потрібна множина іменника: «bananas».'
            },
            { text: '. The food in this store', isError: false },
            {
              text: 'are',
              isError: true,
              options: ['is', 'am', 'be'],
              correct: 'is',
              explanation: 'Слово «food» в англійській мові вживається в однині, тому ставимо «is».'
            },
            { text: 'very fresh. She smiles at the friendly cashier.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there is a young woman with a shopping cart and a cashier.',
            'In the picture, there are two doctors in a hospital.',
            'In the picture, there are a young woman with a cart.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are in a bright supermarket near the shelves with food.',
            'They are on a sandy beach near the blue sea.',
            'They is in a bright supermarket.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що у візку та що робить жінка',
          options: [
            'The woman holds the cart with bread, bananas, milk, and water.',
            'The woman reads a thick book and drinks hot coffee.',
            'The woman hold the cart with bread and milks.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Загальна атмосфера',
          options: [
            'The supermarket is clean, and the woman looks happy.',
            'The shop is dark and empty, and the woman is angry.',
            'The supermarket are clean and bright.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The woman with the shopping cart stands',
          options: ['on the left', 'on the right', 'behind'],
          answer: 'on the left',
          after: 'of the picture.'
        },
        {
          before: 'The cashier in a blue apron stands',
          options: ['on the right', 'on the left', 'under'],
          answer: 'on the right',
          after: 'near the checkout.'
        },
        {
          before: 'The yellow bananas and fresh bread are',
          options: ['in', 'under', 'behind'],
          answer: 'in',
          after: 'the metal cart.'
        },
        {
          before: 'Colorful shelves with products are',
          options: ['behind', 'in front of', 'on'],
          answer: 'behind',
          after: 'the woman in the aisle.'
        }
      ],
      opinionQuestions: [
        {
          question: 'How often do you go to the supermarket?',
          cliche: 'I usually go to the supermarket ___ (every day / on Saturday / twice a week).'
        },
        {
          question: 'What food do you always buy?',
          cliche: 'I always buy ___ (bread, milk, and fruit / vegetables and water).'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_05',
    course: 'en-a1',
    pakiet: 2,
    clusterIndex: 5,
    title: 'Кластер 5: Сімейна вечеря вдома (Family & Home Dinner)',
    subtitle: 'Сім\'я, вечеря та присвійні займенники • A1',
    duration: '25–35 хв',
    media: './media/a1_family_dinner_evening.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'family',
          ipa: '[фемілі]',
          translation: 'сім\'я, родина',
          example: 'My family is big and friendly.'
        },
        {
          term: 'father / dad',
          ipa: '[фазер / дед]',
          translation: 'батько / тато',
          example: 'My father sits at the wooden table.'
        },
        {
          term: 'mother / mom',
          ipa: '[мазер / мам]',
          translation: 'мати / мама',
          example: 'My mother cooks a delicious dinner.'
        },
        {
          term: 'son',
          ipa: '[сан]',
          translation: 'син',
          example: 'Their young son wears a blue t-shirt.'
        },
        {
          term: 'daughter',
          ipa: '[дотер]',
          translation: 'донька',
          example: 'Their daughter smiles at her parents.'
        },
        {
          term: 'dinner',
          ipa: '[дінер]',
          translation: 'вечеря',
          example: 'We eat dinner together at seven o\'clock.'
        },
        {
          term: 'salad',
          ipa: '[селед]',
          translation: 'салат',
          example: 'There is a big bowl of green salad on the table.'
        },
        {
          term: 'evening',
          ipa: '[івнінг]',
          translation: 'вечір',
          example: 'In the evening, we stay at home and talk.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'It is seven o\'clock in the evening. David and his family are in the dining room at home. His mother and father sit at a large wooden table with their two children. Their son wears a blue t-shirt, and their daughter wears a pink t-shirt. For dinner, they have fresh green salad, warm food on plates, and orange juice in glasses. Three warm lamps shine above the table. The family smiles, eats dinner, and talks about their day.',
      questions: [
        {
          statement: 'The family eats dinner at seven o\'clock in the evening.',
          correctIndex: 0,
          explanation: 'True (Правда) — о сьомій годині вечора родина вечеряє у їдальні.'
        },
        {
          statement: 'There are three children at the table.',
          correctIndex: 1,
          explanation: 'False (Неправда) — за столом двоє дітей (син і донька).'
        },
        {
          statement: 'The father works as a teacher at school.',
          correctIndex: 2,
          explanation: 'Not given — у тексті немає інформації про професію батька.'
        }
      ],
      openQuestion: {
        question: 'What clothes do the son and the daughter wear in the text?',
        sampleAnswer: 'The son wears a blue t-shirt, and the daughter wears a pink t-shirt.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Дієслово have / has (мати):\n' +
        '• Для I / you / we / they використовуємо have: We have a big family. (У нас велика сім\'я.)\n' +
        '• Для he / she / it використовуємо has: She has two children. (У неї двоє дітей.)\n' +
        '• Увага: в англійській мові ми кажемо «I have a son» (дослівно «Я маю сина»), а не «In me is a son»!\n\n' +
        '2) Присвійні займенники his / her / their (його / її / їхній):\n' +
        '• his [хіз] — його: his father (його батько).\n' +
        '• her [хьор] — її: her daughter (її донька).\n' +
        '• their [зеа] — їхній: their family (їхня сім\'я).',
      step2a: {
        fillExercises: [
          {
            prompt: 'My parents ___ two children, a son and a daughter. (вставте have або has)',
            answers: ['have']
          },
          {
            prompt: 'The boy ___ a blue t-shirt. (вставте have або has)',
            answers: ['has']
          },
          {
            prompt: 'We ___ dinner together every evening. (вставте have або has)',
            answers: ['have']
          },
          {
            prompt: 'My mother ___ a big bowl of salad on the table. (вставте have або has)',
            answers: ['has']
          }
        ],
        clozeExercises: [
          {
            before: 'Kate: Tell me about your family. Do you',
            options: ['have', 'has', 'having'],
            answer: 'have',
            after: 'brothers or sisters?'
          },
          {
            before: 'Tom: Yes! I have one sister.',
            options: ['Her', 'His', 'Their'],
            answer: 'Her',
            after: 'name is Lily.'
          },
          {
            before: 'Kate: What does your family do in the',
            options: ['evening', 'morning', 'noon'],
            answer: 'evening',
            after: '?'
          },
          {
            before: 'Tom: My father and mother cook',
            options: ['dinner', 'breakfast', 'lunch'],
            answer: 'dinner',
            after: ', and we eat together.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «У мене є брат і сестра»?',
            options: [
              'I have a brother and a sister.',
              'In me is brother and sister.',
              'I has a brother and sister.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Увечері вся сім\'я вечеряє вдома»?',
            options: [
              'In the evening, the whole family has dinner at home.',
              'At evening family eat dinner in house.',
              'On evening all family have a dinner.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Їхній син сидить зліва»?',
            options: [
              'Their son sits on the left.',
              'They son sit at left.',
              'Their son is sit on left.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'My friend Peter', isError: false },
            {
              text: 'have',
              isError: true,
              options: ['has', 'having', 'are'],
              correct: 'has',
              explanation: '«Peter / he» — третя особа однини, тому вживаємо «has».'
            },
            { text: 'a nice family. In the evening, he and his wife', isError: false },
            {
              text: 'eats',
              isError: true,
              options: ['eat', 'eating', 'is eat'],
              correct: 'eat',
              explanation: '«He and his wife» — це множина (they), тому дієслово вживаємо без закінчення -s: «eat».'
            },
            { text: 'dinner with their children. On the table, there', isError: false },
            {
              text: 'are',
              isError: true,
              options: ['is', 'am', 'be'],
              correct: 'is',
              explanation: '«A big bowl of salad» — це одна миска (однина), тому потрібна форма «there is».'
            },
            { text: 'a big bowl of salad.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there is a happy family: a father, a mother, a son, and a daughter.',
            'In the picture, there are four students in a school library.',
            'In the picture, there are a happy family at home.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are at home in a cozy dining room around a wooden table.',
            'They are outside in a snowy forest near a tent.',
            'They is at home in a cozy room.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що вони роблять',
          options: [
            'They smile, talk, and eat a warm dinner with fresh salad.',
            'They sleep on the sofa and watch television.',
            'They smiles and eats dinner together.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Загальна атмосфера та освітлення',
          options: [
            'Three lamps shine above the table, and the evening atmosphere is warm.',
            'The room is completely dark, and the family is sad.',
            'Three lamp shines above the table.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The boy in a blue t-shirt sits',
          options: ['on the left', 'on the right', 'under'],
          answer: 'on the left',
          after: 'at the table.'
        },
        {
          before: 'The girl in a pink t-shirt sits',
          options: ['on the right', 'on the left', 'behind'],
          answer: 'on the right',
          after: 'at the table.'
        },
        {
          before: 'Three warm lamps hang',
          options: ['above', 'under', 'in front of'],
          answer: 'above',
          after: 'the wooden table.'
        },
        {
          before: 'A floor lamp and framed pictures are',
          options: ['behind', 'on', 'under'],
          answer: 'behind',
          after: 'the family in the background.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Who is in your family?',
          cliche: 'In my family, there is ___ (my wife / my husband / my son / my daughter / my parents).'
        },
        {
          question: 'What do you usually eat for dinner?',
          cliche: 'For dinner, I usually eat ___ (salad and meat / pasta / soup) and drink ___ (tea / juice / water).'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_06',
    course: 'en-a1',
    pakiet: 2,
    clusterIndex: 6,
    title: 'Кластер 6: Робота в офісі та комп\'ютер (Work & Office)',
    subtitle: 'Офіс, колеги та дії прямо зараз • A1',
    duration: '25–35 хв',
    media: './media/a1_office_colleagues_work.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'office',
          ipa: '[офіс]',
          translation: 'офіс',
          example: 'They work in a modern office.'
        },
        {
          term: 'colleague',
          ipa: '[коліг]',
          translation: 'колега',
          example: 'Sarah is my colleague at work.'
        },
        {
          term: 'work',
          ipa: '[вьорк]',
          translation: 'працювати / робота',
          example: 'I work from Monday to Friday.'
        },
        {
          term: 'laptop',
          ipa: '[лептоп]',
          translation: 'ноутбук',
          example: 'A silver laptop is open on the desk.'
        },
        {
          term: 'notebook',
          ipa: '[ноутбук]',
          translation: 'блокнот / зошит',
          example: 'She writes ideas in her paper notebook.'
        },
        {
          term: 'pen',
          ipa: '[пен]',
          translation: 'ручка',
          example: 'I have a blue pen in my hand.'
        },
        {
          term: 'desk',
          ipa: '[деск]',
          translation: 'письмовий / робочий стіл',
          example: 'My computer and cup are on the desk.'
        },
        {
          term: 'window',
          ipa: '[віндоу]',
          translation: 'вікно',
          example: 'There is a big window behind the desk.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'Robert and Clara are colleagues in a bright city office. Every morning, they sit at a large wooden desk near a big window. Robert uses his silver laptop to check messages and plan projects. Clara writes important notes with a pen in her notebook. On their desk, there is also a white cup of coffee and a smartphone. Behind them, there is a bookcase with many folders. They like their work and talk about new ideas together.',
      questions: [
        {
          statement: 'Robert and Clara work together in an office.',
          correctIndex: 0,
          explanation: 'True (Правда) — Роберт і Клара працюють колегами у світлому міському офісі.'
        },
        {
          statement: 'Clara uses a silver laptop, and Robert writes in a notebook.',
          correctIndex: 1,
          explanation: 'False (Неправда) — навпаки: Роберт працює за ноутбуком, а Клара робить нотатки у блокноті.'
        },
        {
          statement: 'Robert and Clara speak three foreign languages.',
          correctIndex: 2,
          explanation: 'Not given — у тексті немає інформації про знання іноземних мов.'
        }
      ],
      openQuestion: {
        question: 'What objects are on the wooden desk in the text?',
        sampleAnswer: 'On the wooden desk, there is a silver laptop, a notebook, a pen, a white cup of coffee, and a smartphone.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Теперішній тривалий час (Present Continuous: am / is / are + дієслово-ing) для опису дії прямо зараз (на картинці):\n' +
        'Коли ми описуємо, що людина робить у момент мовлення або на фотографії, вживаємо to be + дієслово із закінченням -ing:\n' +
        '• He is working on a laptop. (Він зараз працює на ноутбуці.)\n' +
        '• She is writing in a notebook. (Вона зараз пише в блокноті.)\n' +
        '• They are talking in the office. (Вони зараз розмовляють в офісі.)\n\n' +
        '2) Вказівні займенники this / these (цей / ці) та that / those (той / ті):\n' +
        '• this [зіс] — цей, ця, це (близько, однина): this laptop (цей ноутбук).\n' +
        '• these [зіз] — ці (близько, множина): these pens (ці ручки).',
      step2a: {
        fillExercises: [
          {
            prompt: 'Look at the photo! Robert ___ (work) on his laptop. (вставте форму Present Continuous)',
            answers: ['is working']
          },
          {
            prompt: 'Clara ___ (write) notes with a pen. (вставте форму Present Continuous)',
            answers: ['is writing']
          },
          {
            prompt: 'The two colleagues ___ (talk) at the desk. (вставте форму Present Continuous)',
            answers: ['are talking']
          },
          {
            prompt: 'I ___ (read) a new message right now. (вставте форму Present Continuous)',
            answers: ['am reading']
          }
        ],
        clozeExercises: [
          {
            before: 'Alex: Hi, Marta! Where are you now?',
            options: ['Are', 'Is', 'Do'],
            answer: 'Are',
            after: 'you working in the office?'
          },
          {
            before: 'Marta: Yes, I am sitting at my',
            options: ['desk', 'bed', 'tree'],
            answer: 'desk',
            after: 'near the window.'
          },
          {
            before: 'Alex: Is David with you? What is he',
            options: ['doing', 'do', 'does'],
            answer: 'doing',
            after: '?'
          },
          {
            before: 'Marta: He is',
            options: ['using', 'use', 'uses'],
            answer: 'using',
            after: 'his new silver laptop.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Вона зараз пише в блокноті»?',
            options: [
              'She is writing in a notebook now.',
              'She write in notebook now.',
              'She is write into a notebook.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Я працюю в офісі з понеділка по п\'ятницю»?',
            options: [
              'I work in an office from Monday to Friday.',
              'I am work on office Monday to Friday.',
              'I works in office from Monday.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Цей ноутбук сріблястий і швидкий»?',
            options: [
              'This laptop is silver and fast.',
              'These laptop silver and fast.',
              'This laptop are silver and fast.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'In the office, Mark is', isError: false },
            {
              text: 'sit',
              isError: true,
              options: ['sitting', 'sits', 'sat'],
              correct: 'sitting',
              explanation: 'У Present Continuous після «is» дієслово потребує закінчення -ing: «sitting».'
            },
            { text: 'at a wooden desk. His colleague Anna is writing with', isError: false },
            {
              text: 'a pens',
              isError: true,
              options: ['a pen', 'pen', 'an pen'],
              correct: 'a pen',
              explanation: 'Артикль «a» вживається лише з іменником в однині: «a pen».'
            },
            { text: '. Behind them, there is a big', isError: false },
            {
              text: 'windows',
              isError: true,
              options: ['window', 'windowes', 'a window'],
              correct: 'window',
              explanation: 'Після артикля «a big» іменник має стояти в однині: «window».'
            },
            { text: 'with a city view.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there are two colleagues, a man and a woman.',
            'In the picture, there are three chefs in a restaurant kitchen.',
            'In the picture, there is two colleagues at work.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are in a bright modern office near a big window.',
            'They are in a dark garage near an old red car.',
            'They are in a bright office near a windows.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що вони роблять',
          options: [
            'The man is working on a laptop, and the woman is writing in a notebook.',
            'The man is playing guitar, and the woman is cooking soup.',
            'The man working on a laptop, and the woman write.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Загальна атмосфера та предмети',
          options: [
            'The office is sunny and tidy, and there is a white cup on the desk.',
            'It is night outside, and the desk is completely empty.',
            'The office are sunny, and there are a white cup.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The man in a beige sweater sits',
          options: ['on the left', 'on the right', 'under'],
          answer: 'on the left',
          after: 'of the desk.'
        },
        {
          before: 'The woman with a pen and notebook sits',
          options: ['on the right', 'on the left', 'behind'],
          answer: 'on the right',
          after: 'of the desk.'
        },
        {
          before: 'The silver laptop and the white cup are',
          options: ['on', 'in', 'under'],
          answer: 'on',
          after: 'the wooden desk.'
        },
        {
          before: 'A bookcase with folders and large windows are',
          options: ['behind', 'in front of', 'under'],
          answer: 'behind',
          after: 'the colleagues.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Where do you usually work or study?',
          cliche: 'I usually work or study ___ (in an office / at home / at a factory).'
        },
        {
          question: 'What things are on your desk right now?',
          cliche: 'On my desk, there is ___ (a laptop / a phone / a notebook / a cup of coffee).'
        }
      ]
    }
  }
);
