window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_EN_A1_10',
    course: 'en-a1',
    pakiet: 4,
    clusterIndex: 10,
    title: 'Кластер 10: Відпочинок на пляжі та погода (Vacation, Weather & Clothes)',
    subtitle: 'Погода, пори року та літній одяг • A1',
    duration: '25–35 хв',
    media: './media/a1_beach_vacation_couple.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'beach',
          ipa: '[біч]',
          translation: 'пляж',
          example: 'We walk on the warm sandy beach.'
        },
        {
          term: 'sea',
          ipa: '[сі]',
          translation: 'море',
          example: 'The water in the sea is clean and blue.'
        },
        {
          term: 'sun / sunny',
          ipa: '[сан / сані]',
          translation: 'сонце / сонячний',
          example: 'Today the weather is hot and sunny.'
        },
        {
          term: 'vacation / holiday',
          ipa: '[векейшн / холідей]',
          translation: 'відпустка, канікули',
          example: 'They are on summer vacation near the sea.'
        },
        {
          term: 'hat',
          ipa: '[хет]',
          translation: 'капелюх, шапка',
          example: 'The woman wears a light summer hat.'
        },
        {
          term: 'sunglasses',
          ipa: '[сангласіз]',
          translation: 'сонцезахисні окуляри',
          example: 'I wear sunglasses when the sun is bright.'
        },
        {
          term: 'towel',
          ipa: '[тауел]',
          translation: 'рушник',
          example: 'He has a colorful beach towel on his shoulder.'
        },
        {
          term: 'boat',
          ipa: '[боут]',
          translation: 'човен, катер',
          example: 'There are small white boats on the water.'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'It is July, and Alex and Marina are on summer vacation by the sea. The weather is very warm and sunny, and the sky is blue. They walk together along a clean sandy beach. Alex wears blue shorts and carries a colorful towel on his shoulder. Marina wears a big summer hat and dark sunglasses to protect her eyes from the sun. On the left, small white boats float on the turquoise sea, and tall green palm trees grow on the right.',
      questions: [
        {
          statement: 'Alex and Marina are on summer vacation near the sea.',
          correctIndex: 0,
          explanation: 'True (Правда) — Алекс і Марина на літніх канікулах біля моря.'
        },
        {
          statement: 'It is raining and cold on the beach.',
          correctIndex: 1,
          explanation: 'False (Неправда) — погода тепла і сонячна (warm and sunny).'
        },
        {
          statement: 'Alex and Marina stay in a five-star hotel.',
          correctIndex: 2,
          explanation: 'Not given — у тексті немає інформації про готель.'
        }
      ],
      openQuestion: {
        question: 'What does Marina wear on the beach in the text?',
        sampleAnswer: 'Marina wears a big summer hat and dark sunglasses.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Опис погоди через безособове It is... (Є / Зараз...):\n' +
        '• В англійській мові не можна сказати просто «Sunny» або «Warm» без підмета. Обов\'язково починаємо з It is (скорочено It\'s):\n' +
        '• It is sunny today. (Сьогодні сонячно.)\n' +
        '• It is warm and windy. (Тепло і вітряно.)\n' +
        '• It is hot in summer. (Влітку спекотно.)\n\n' +
        '2) Прийменники часу in / on (пори року, місяці та дні тижня):\n' +
        '• in + місяць або пора року: in July (у липні), in summer (влітку), in winter (взимку).\n' +
        '• on + день тижня або дата: on Sunday (у неділю), on Monday (у понеділок).',
      step2a: {
        fillExercises: [
          {
            prompt: '___ warm and sunny at the beach today. (вставте It is, in або on)',
            answers: ['It is', 'It\'s']
          },
          {
            prompt: 'My family usually goes to the sea ___ summer. (вставте It is, in або on)',
            answers: ['in']
          },
          {
            prompt: 'We arrive at the hotel ___ Saturday morning. (вставте It is, in або on)',
            answers: ['on']
          },
          {
            prompt: 'Look at the sky! ___ blue with no clouds. (вставте It is, in або on)',
            answers: ['It is', 'It\'s']
          }
        ],
        clozeExercises: [
          {
            before: 'Nina: Hello from Spain! How is the',
            options: ['weather', 'towel', 'boat'],
            answer: 'weather',
            after: 'in your city?'
          },
          {
            before: 'Max: Hi!',
            options: ['It is', 'They are', 'He is'],
            answer: 'It is',
            after: 'sunny and hot here today. What about you?'
          },
          {
            before: 'Nina: It is great! I am on the',
            options: ['beach', 'office', 'kitchen'],
            answer: 'beach',
            after: 'right now with my sunglasses and hat.'
          },
          {
            before: 'Max: Have a wonderful',
            options: ['vacation', 'lesson', 'dinner'],
            answer: 'vacation',
            after: 'by the sea!'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Сьогодні сонячно і тепло»?',
            options: [
              'It is sunny and warm today.',
              'Today sunny and warm.',
              'Is sunny and warm today.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Влітку ми любимо відпочивати на пляжі»?',
            options: [
              'In summer, we like relaxing on the beach.',
              'On summer we like relax in beach.',
              'In the summer we likes beach.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «На ній солом\'яний капелюх і сонцезахисні окуляри»?',
            options: [
              'She is wearing a straw hat and sunglasses.',
              'On her is hat and sunglass.',
              'She wear a hat and sunglasses.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            {
              text: 'On',
              isError: true,
              options: ['In', 'At', 'Under'],
              correct: 'In',
              explanation: 'Із місяцями та порами року вживаємо прийменник «in»: «In July».'
            },
            { text: 'July, we go to a beautiful beach.', isError: false },
            {
              text: 'Today',
              isError: true,
              options: ['Today it is', 'Today are', 'Today is be'],
              correct: 'Today it is',
              explanation: 'В англійському реченні обов\'язковий підмет «it» та дієслово «is»: «Today it is».'
            },
            { text: 'very sunny and hot. A woman wears a hat and dark', isError: false },
            {
              text: 'sunglass',
              isError: true,
              options: ['sunglasses', 'a sunglass', 'sunglassis'],
              correct: 'sunglasses',
              explanation: 'Слово «sunglasses» (окуляри) завжди вживається у множині.'
            },
            { text: 'near the blue sea.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there are a man and a woman walking together.',
            'In the picture, there are three children building a snowman.',
            'In the picture, there is a man and a woman walking.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are on a sandy beach next to the turquoise sea.',
            'They are in a busy library near bookshelves.',
            'They is on a sandy beach next to the sea.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Одяг та речі',
          options: [
            'The man has a towel, and the woman wears a hat and sunglasses.',
            'They wear heavy winter coats, scarves, and boots.',
            'The man have a towel, and the woman wear a hat.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Погода та фон',
          options: [
            'The weather is sunny, and there are white boats on the sea.',
            'The sky is dark grey, and it is snowing heavily.',
            'The weather are sunny, and there is white boats.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The man with the colorful towel walks',
          options: ['on the left', 'on the right', 'behind'],
          answer: 'on the left',
          after: 'of the woman.'
        },
        {
          before: 'The woman in a summer hat walks',
          options: ['on the right', 'on the left', 'under'],
          answer: 'on the right',
          after: 'of the man.'
        },
        {
          before: 'Small white boats are',
          options: ['on', 'under', 'inside'],
          answer: 'on',
          after: 'the blue sea in the distance.'
        },
        {
          before: 'Tall green palm trees are',
          options: ['behind', 'in front of', 'under'],
          answer: 'behind',
          after: 'the woman on the right side.'
        }
      ],
      opinionQuestions: [
        {
          question: 'What is your favorite season of the year?',
          cliche: 'My favorite season is ___ (summer / spring / autumn / winter) because ___ (it is warm / I like the sun / I go on vacation).'
        },
        {
          question: 'Do you prefer the sea or the mountains for vacation?',
          cliche: 'For vacation, I prefer ___ (the sea / the mountains) because ___ (I like swimming / I like walking in nature).'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_11',
    course: 'en-a1',
    pakiet: 4,
    clusterIndex: 11,
    title: 'Кластер 11: Візит до лікаря та самопочуття (Health & Doctor)',
    subtitle: 'Здоров\'я, симптоми та поради лікаря • A1',
    duration: '25–35 хв',
    media: './media/a1_doctor_consultation_health.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'doctor',
          ipa: '[доктор]',
          translation: 'лікар',
          example: 'The friendly doctor listens to the patient.'
        },
        {
          term: 'patient',
          ipa: '[пейшнт]',
          translation: 'пацієнт',
          example: 'The patient sits on a chair in the clinic.'
        },
        {
          term: 'health',
          ipa: '[хелс]',
          translation: 'здоров\'я',
          example: 'Good health is very important for everyone.'
        },
        {
          term: 'sick / ill',
          ipa: '[сік / іл]',
          translation: 'хворий',
          example: 'I feel sick today, so I go to the doctor.'
        },
        {
          term: 'head / headache',
          ipa: '[хед / хедейк]',
          translation: 'голова / головний біль',
          example: 'He has a bad headache in the morning.'
        },
        {
          term: 'throat / sore throat',
          ipa: '[сроут / сор сроут]',
          translation: 'горло / біль у горлі',
          example: 'Drink warm water if you have a sore throat.'
        },
        {
          term: 'medicine',
          ipa: '[медісін]',
          translation: 'ліки',
          example: 'Take this medicine after breakfast.'
        },
        {
          term: 'feel',
          ipa: '[філ]',
          translation: 'почуватися',
          example: 'How do you feel today?'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'Today, Martin feels sick and goes to a medical clinic. In a bright room, a friendly doctor in a white coat sits at a white desk. Martin sits on a chair on the left and touches his throat. He tells the doctor that he has a sore throat and a mild headache. The doctor listens carefully, checks Martin\'s health, and writes notes on a tablet. He gives Martin a glass of water and recommends good medicine and rest at home.',
      questions: [
        {
          statement: 'Martin goes to the clinic because he feels sick.',
          correctIndex: 0,
          explanation: 'True (Правда) — Мартін почувається хворим і йде до клініки.'
        },
        {
          statement: 'The doctor wears a black jacket and a red hat.',
          correctIndex: 1,
          explanation: 'False (Неправда) — лікар одягнений у білий халат (white coat).'
        },
        {
          statement: 'Martin works in a large factory in Poland.',
          correctIndex: 2,
          explanation: 'Not given — у тексті немає інформації про місце роботи Мартіна.'
        }
      ],
      openQuestion: {
        question: 'What health problems does Martin have in the text?',
        sampleAnswer: 'Martin has a sore throat and a mild headache.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Як сказати, що щось болить (I have a + назва болю):\n' +
        '• В англійській мові ми кажемо «Я маю головний біль / біль у горлі» з артиклем a:\n' +
        '• I have a headache. (У мене болить голова.)\n' +
        '• I have a sore throat. (У мене болить горло.)\n' +
        '• She has a toothache / a stomachache. (У неї болить зуб / живіт.)\n\n' +
        '2) Наказовий спосіб для порад лікаря (Drink... / Take... / Don\'t...):\n' +
        '• Щоб дати пораду або інструкцію, починаємо речення одразу з дієслова без частки to:\n' +
        '• Drink warm tea and water. (Пий теплий чай і воду.)\n' +
        '• Take this medicine twice a day. (Приймай ці ліки двічі на день.)\n' +
        '• Don\'t go to work today. (Не йди сьогодні на роботу.)',
      step2a: {
        fillExercises: [
          {
            prompt: 'I feel cold and I ___ a sore throat. (вставте have, has, Drink або Don\'t)',
            answers: ['have']
          },
          {
            prompt: '___ a glass of warm water right now. (вставте have, has, Drink або Don\'t)',
            answers: ['Drink']
          },
          {
            prompt: '___ drink cold water when you are sick! (вставте have, has, Drink або Don\'t)',
            answers: ['Don\'t', 'Do not']
          },
          {
            prompt: 'My brother ___ a bad headache today. (вставте have, has, Drink або Don\'t)',
            answers: ['has']
          }
        ],
        clozeExercises: [
          {
            before: 'Doctor: Good morning! How do you',
            options: ['feel', 'feels', 'feeling'],
            answer: 'feel',
            after: 'today?'
          },
          {
            before: 'Patient: Hello, Doctor. I feel sick. I have a',
            options: ['sore throat', 'wooden table', 'blue car'],
            answer: 'sore throat',
            after: '.'
          },
          {
            before: 'Doctor: I see. Let me check. Please',
            options: ['drink', 'drinks', 'drinking'],
            answer: 'drink',
            after: 'warm water and rest at home.'
          },
          {
            before: 'Patient: Thank you. Should I take any',
            options: ['medicine', 'weather', 'suitcase'],
            answer: 'medicine',
            after: '?'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «У мене болить голова»?',
            options: [
              'I have a headache.',
              'My head is pain.',
              'In me hurts head.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як запитати «Як ти сьогодні почуваєшся?»',
            options: [
              'How do you feel today?',
              'How you feeling yourself today?',
              'What do you feel today?'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Приймай ці ліки вранці та ввечері»?',
            options: [
              'Take this medicine in the morning and in the evening.',
              'To take these medicines at morning and evening.',
              'Takes this medicine in morning.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Paul is in the clinic because he', isError: false },
            {
              text: 'feel',
              isError: true,
              options: ['feels', 'feeling', 'are feel'],
              correct: 'feels',
              explanation: 'Для займенника «he» у Present Simple потрібне закінчення -s: «feels».'
            },
            { text: 'sick. He tells the doctor: "I', isError: false },
            {
              text: 'have sore throat',
              isError: true,
              options: ['have a sore throat', 'has sore throat', 'having sore throat'],
              correct: 'have a sore throat',
              explanation: 'Перед «sore throat» обов\'язково ставимо артикль «a»: «have a sore throat».'
            },
            { text: '." The doctor says: "', isError: false },
            {
              text: 'Drinks',
              isError: true,
              options: ['Drink', 'Drinking', 'To drink'],
              correct: 'Drink',
              explanation: 'У наказовому способі дієслово стоїть у початковій формі без -s: «Drink».'
            },
            { text: 'warm water and rest at home."', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there are a doctor in a white coat and a patient.',
            'In the picture, there are two mechanics repairing a car.',
            'In the picture, there is a doctor and a patient.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are in a clean, bright medical clinic at a white desk.',
            'They are on a crowded train platform with suitcases.',
            'They is in a clean medical clinic.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що вони роблять',
          options: [
            'The patient touches his throat, and the doctor listens carefully.',
            'The patient paints a picture, and the doctor plays guitar.',
            'The patient touch his throat, and the doctor listen.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Предмети на столі та атмосфера',
          options: [
            'There is a tablet, a pen, and a glass of water on the desk.',
            'There are three pizzas and red wine on the desk.',
            'There are a tablet and a glass of water on the desk.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The patient in a blue sweater sits',
          options: ['on the left', 'on the right', 'under'],
          answer: 'on the left',
          after: 'of the white desk.'
        },
        {
          before: 'The smiling doctor in a white coat sits',
          options: ['on the right', 'on the left', 'behind'],
          answer: 'on the right',
          after: 'of the desk.'
        },
        {
          before: 'The tablet, pen, and glass of water are',
          options: ['on', 'under', 'behind'],
          answer: 'on',
          after: 'the white desk.'
        },
        {
          before: 'A green plant and a bright window are',
          options: ['behind', 'in front of', 'under'],
          answer: 'behind',
          after: 'the doctor and patient.'
        }
      ],
      opinionQuestions: [
        {
          question: 'What do you do when you have a headache or a sore throat?',
          cliche: 'When I feel sick, I usually ___ (drink warm tea / rest at home / go to the doctor / take medicine).'
        },
        {
          question: 'How do you stay healthy every day?',
          cliche: 'To stay healthy, I ___ (walk in the park / eat healthy food / drink lots of water / sleep well).'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_12',
    course: 'en-a1',
    pakiet: 4,
    clusterIndex: 12,
    title: 'Кластер 12: Замовлення їжі в ресторані (Restaurant & Ordering Food)',
    subtitle: 'Ресторан, ввічливі фрази замовлення та рахунок • A1',
    duration: '25–35 хв',
    media: './media/a1_restaurant_ordering_waiter.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'restaurant',
          ipa: '[рестронт]',
          translation: 'ресторан',
          example: 'We have lunch at a nice Italian restaurant.'
        },
        {
          term: 'waiter',
          ipa: '[вейтер]',
          translation: 'офіціант',
          example: 'The polite waiter brings our food.'
        },
        {
          term: 'menu',
          ipa: '[мен\'ю]',
          translation: 'меню',
          example: 'Can I see the menu, please?'
        },
        {
          term: 'order',
          ipa: '[ордер]',
          translation: 'замовляти / замовлення',
          example: 'Are you ready to order your food?'
        },
        {
          term: 'plate',
          ipa: '[плейт]',
          translation: 'тарілка',
          example: 'There are two big plates on the tray.'
        },
        {
          term: 'pizza / pasta',
          ipa: '[піца / паста]',
          translation: 'піца / паста (макарони)',
          example: 'I would like hot pasta for lunch.'
        },
        {
          term: 'delicious',
          ipa: '[делішес]',
          translation: 'смачний',
          example: 'The food in this restaurant is very delicious.'
        },
        {
          term: 'bill',
          ipa: '[біл]',
          translation: 'рахунок (у ресторані)',
          example: 'Excuse me, can we have the bill, please?'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'On Sunday afternoon, Victor and Olena go to a cozy restaurant near the park. They sit at a clean table next to a big window and read the menu. Soon, a friendly waiter in a white shirt and a black apron comes to their table. They order two plates of delicious hot pasta and two glasses of fresh orange juice. In ten minutes, the waiter brings their food on a tray. Everything looks great, and they enjoy their lunch together.',
      questions: [
        {
          statement: 'Victor and Olena go to a restaurant on Sunday afternoon.',
          correctIndex: 0,
          explanation: 'True (Правда) — у неділю по обіді Віктор і Олена йдуть у ресторан.'
        },
        {
          statement: 'They order fish soup and two cups of black tea.',
          correctIndex: 1,
          explanation: 'False (Неправда) — вони замовляють дві тарілки гарячої пасти та апельсиновий сік.'
        },
        {
          statement: 'The restaurant is open until midnight every day.',
          correctIndex: 2,
          explanation: 'Not given — у тексті немає інформації про графік роботи ресторану.'
        }
      ],
      openQuestion: {
        question: 'What does the waiter wear in the text?',
        sampleAnswer: 'The waiter wears a white shirt and a black apron.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Ввічливе замовлення з I would like... (Я хотів би / Я хотіла б...):\n' +
        '• У кафе чи ресторані фраза «I want...» звучить занадто різко. Ввічливий стандарт рівня A1 — I would like... (скорочено I\'d like...):\n' +
        '• I would like a pizza and orange juice, please. (Я хотів би піцу та апельсиновий сік, будь ласка.)\n' +
        '• Would you like some water? (Ви хотіли б трохи води?)\n\n' +
        '2) Ввічливе прохання з Can I have...? / Can we have...? (Можна мені / нам...?):\n' +
        '• Can I have the menu, please? (Можна мені меню, будь ласка?)\n' +
        '• Can we have the bill, please? (Можна нам рахунок, будь ласка?)',
      step2a: {
        fillExercises: [
          {
            prompt: 'Good afternoon! I ___ a plate of hot pasta, please. (вставте would like, Can або please)',
            answers: ['would like']
          },
          {
            prompt: '___ we have the menu, please? (вставте would like, Can або please)',
            answers: ['Can']
          },
          {
            prompt: 'Two glasses of orange juice, ___. (вставте would like, Can або please)',
            answers: ['please']
          },
          {
            prompt: '___ you like some fresh salad with your pizza? (вставте Would або Can)',
            answers: ['Would']
          }
        ],
        clozeExercises: [
          {
            before: 'Waiter: Good afternoon! Are you ready to',
            options: ['order', 'sleep', 'paint'],
            answer: 'order',
            after: '?'
          },
          {
            before: 'Guest: Yes, please. I',
            options: ['would like', 'am like', 'liking'],
            answer: 'would like',
            after: 'a large pizza and a glass of juice.'
          },
          {
            before: 'Waiter: Great choice! Would you like anything else?',
            options: ['anything else', 'nothing else', 'many else'],
            answer: 'anything else',
            after: ''
          },
          {
            before: 'Guest: No, thank you. The food here smells',
            options: ['delicious', 'heavy', 'noisy'],
            answer: 'delicious',
            after: '!'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як ввічливо замовити їжу в ресторані: «Я хотів би пасту, будь ласка»?',
            options: [
              'I would like some pasta, please.',
              'Give me pasta fast.',
              'I want a pastas, please.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як ввічливо попросити рахунок у офіціанта?',
            options: [
              'Excuse me, can we have the bill, please?',
              'Say me how many money we pay.',
              'Give bill to us now.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «Ця їжа дуже смачна»?',
            options: [
              'This food is very delicious.',
              'This food very tasty is.',
              'These food are delicious.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'In the restaurant, a waiter', isError: false },
            {
              text: 'bring',
              isError: true,
              options: ['brings', 'bringing', 'are bring'],
              correct: 'brings',
              explanation: 'Для «a waiter / he» у Present Simple потрібне закінчення -s: «brings».'
            },
            { text: 'two plates of pasta. The guests', isError: false },
            {
              text: 'sits',
              isError: true,
              options: ['sit', 'sitting', 'is sit'],
              correct: 'sit',
              explanation: '«The guests» — це множина (they), тому дієслово вживаємо без -s: «sit».'
            },
            { text: 'at a table near the window. They say: "Can we', isError: false },
            {
              text: 'has',
              isError: true,
              options: ['have', 'having', 'had'],
              correct: 'have',
              explanation: 'Після модального дієслова «can» завжди вживаємо початкову форму «have».'
            },
            { text: 'the bill, please?"', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Хто на картинці',
          options: [
            'In the picture, there are two guests and a waiter in a restaurant.',
            'In the picture, there are four children playing football in a park.',
            'In the picture, there is two guests and a waiter.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Де вони знаходяться',
          options: [
            'They are in a cozy, bright restaurant at a table near a window.',
            'They are on a sandy beach near small white boats.',
            'They are in a cozy restaurant near a windows.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Що вони роблять',
          options: [
            'The waiter holds a tray with two plates of food and two glasses of juice.',
            'The waiter sits on a bench and reads a thick book.',
            'The waiter hold a tray with two plate of food.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Предмети та атмосфера',
          options: [
            'The guests smile, and the atmosphere in the restaurant is warm and friendly.',
            'The restaurant is closed and dark, and the guests are angry.',
            'The guests smiles, and the restaurant are warm.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The waiter with the tray stands',
          options: ['next to', 'under', 'inside'],
          answer: 'next to',
          after: 'the table.'
        },
        {
          before: 'Two plates of hot food and two glasses of juice are',
          options: ['on', 'under', 'behind'],
          answer: 'on',
          after: 'the waiter\'s tray.'
        },
        {
          before: 'Salt, pepper, and napkins are',
          options: ['on', 'in', 'above'],
          answer: 'on',
          after: 'the restaurant table.'
        },
        {
          before: 'A large bright window is',
          options: ['behind', 'under', 'inside'],
          answer: 'behind',
          after: 'the guests sitting at the table.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Do you like eating in restaurants or cooking at home?',
          cliche: 'I prefer ___ (cooking at home / eating in restaurants) because ___ (it is delicious / I like relaxing / it is comfortable).'
        },
        {
          question: 'What is your favorite dish in a restaurant?',
          cliche: 'My favorite dish is ___ (pasta / pizza / grilled meat / fresh salad).'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_13',
    course: 'en-a1',
    pakiet: 4,
    clusterIndex: 13,
    title: 'Кластер 13: Квартира та кімнати вдома (House & Furniture)',
    subtitle: 'Меблі, кімната та запитання Is there / Are there • A1',
    duration: '25–35 хв',
    media: './media/a1_living_room_furniture.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'apartment / flat',
          ipa: '[апартмент / флет]',
          translation: 'квартира',
          example: 'We live in a bright two-room apartment.'
        },
        {
          term: 'living room',
          ipa: '[лівінг рум]',
          translation: 'вітальня',
          example: 'There is a big grey sofa in our living room.'
        },
        {
          term: 'sofa / couch',
          ipa: '[соуфа / кауч]',
          translation: 'диван',
          example: 'Two yellow pillows are on the comfortable sofa.'
        },
        {
          term: 'pillow / cushion',
          ipa: '[пілоу / кушн]',
          translation: 'подушка',
          example: 'I like these soft yellow pillows.'
        },
        {
          term: 'coffee table',
          ipa: '[кофі тейбл]',
          translation: 'журнальний столик',
          example: 'A book and a cup are on the coffee table.'
        },
        {
          term: 'carpet / rug',
          ipa: '[карпет / раг]',
          translation: 'килим',
          example: 'There is a soft light carpet on the floor.'
        },
        {
          term: 'wall',
          ipa: '[вол]',
          translation: 'стіна',
          example: 'A round clock hangs on the white wall.'
        },
        {
          term: 'clock',
          ipa: '[клок]',
          translation: 'настінний годинник',
          example: 'Look at the clock on the wall!'
        }
      ],
      readingTitle: 'Текст для читання (Рівень A1)',
      readingText:
        'My apartment is not very big, but it is modern, light, and cozy. My favorite room is the living room. In the center of the room, there is a comfortable grey sofa with two bright yellow pillows. In front of the sofa, there is a low wooden coffee table with an interesting book and a white cup. On the left, there is a tall floor lamp, and on the right, there is a big green plant. A soft carpet lies on the floor, and a round clock hangs on the wall.',
      questions: [
        {
          statement: 'The living room is the author\'s favorite room in the apartment.',
          correctIndex: 0,
          explanation: 'True (Правда) — вітальня є улюбленою кімнатою автора.'
        },
        {
          statement: 'There are four red pillows on the grey sofa.',
          correctIndex: 1,
          explanation: 'False (Неправда) — на дивані дві яскраво-жовті подушки (two bright yellow pillows).'
        },
        {
          statement: 'The apartment is on the fifth floor of a new building.',
          correctIndex: 2,
          explanation: 'Not given — у тексті не вказано поверх квартири.'
        }
      ],
      openQuestion: {
        question: 'What is on the low wooden coffee table in the text?',
        sampleAnswer: 'There is an interesting book and a white cup on the coffee table.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Повторення та закріплення There is / There are у запитаннях (Is there...? / Are there...?):\n' +
        '• Щоб запитати, чи є щось у кімнаті, виносимо Is або Are на перше місце:\n' +
        '• Is there a sofa in the living room? — Yes, there is. / No, there isn\'t. (У вітальні є диван? — Так / Ні.)\n' +
        '• Are there two pillows on the sofa? — Yes, there are. / No, there aren\'t. (На дивані є дві подушки? — Так / Ні.)\n\n' +
        '2) Основні прийменники місця в кімнаті (in front of, on, under, next to):\n' +
        '• in front of [ін франт ов] — перед чимось: The coffee table is in front of the sofa. (Журнальний столик перед диваном.)\n' +
        '• on [он] — на поверхні: on the floor (на підлозі), on the wall (на стіні), on the table (на столі).\n' +
        '• under [андер] — під чимось: The carpet is under the table. (Килим під столиком.)',
      step2a: {
        fillExercises: [
          {
            prompt: '___ a comfortable grey sofa in your living room? (вставте Is there або Are there)',
            answers: ['Is there']
          },
          {
            prompt: '___ two yellow pillows on the sofa? (вставте Is there або Are there)',
            answers: ['Are there']
          },
          {
            prompt: 'The wooden coffee table stands ___ the sofa. (вставте in front of або on)',
            answers: ['in front of']
          },
          {
            prompt: 'A round clock hangs ___ the white wall. (вставте in front of або on)',
            answers: ['on']
          }
        ],
        clozeExercises: [
          {
            before: 'Anna: Your new',
            options: ['apartment', 'station', 'beach'],
            answer: 'apartment',
            after: 'is very nice! Tell me about the living room.'
          },
          {
            before: 'Mark: Thanks!',
            options: ['There is', 'There are', 'They is'],
            answer: 'There is',
            after: 'a big grey sofa and a low coffee table.'
          },
          {
            before: 'Anna:',
            options: ['Are there', 'Is there', 'Do there'],
            answer: 'Are there',
            after: 'any plants in the room?'
          },
          {
            before: 'Mark: Yes, there is a big green',
            options: ['plant', 'waiter', 'train'],
            answer: 'plant',
            after: 'on the right!'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Перед диваном стоїть низький журнальний столик»?',
            options: [
              'There is a low coffee table in front of the sofa.',
              'Before sofa stand table coffee low.',
              'There are a coffee table in front of sofa.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як запитати «У твоїй квартирі є велика вітальня?»',
            options: [
              'Is there a big living room in your apartment?',
              'Has your apartment living room big?',
              'Are there big living room in apartment?'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Як сказати «На підлозі лежить світлий килим»?',
            options: [
              'There is a light carpet on the floor.',
              'On floor lies carpet light.',
              'There are light carpet on a floor.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'In our living room, there', isError: false },
            {
              text: 'are',
              isError: true,
              options: ['is', 'am', 'be'],
              correct: 'is',
              explanation: '«A soft grey sofa» — це однина, тому вживаємо «there is».'
            },
            { text: 'a soft grey sofa. Two yellow', isError: false },
            {
              text: 'pillow',
              isError: true,
              options: ['pillows', 'pillowes', 'a pillow'],
              correct: 'pillows',
              explanation: 'Після числівника «Two» потрібна множина іменника: «pillows».'
            },
            { text: 'are on the sofa. A round clock hangs', isError: false },
            {
              text: 'in',
              isError: true,
              options: ['on', 'under', 'into'],
              correct: 'on',
              explanation: 'Предмети, що висять на поверхні стіни, вживаються з прийменником «on»: «on the wall».'
            },
            { text: 'the wall above the sofa.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Що на картинці',
          options: [
            'In the picture, there is a modern living room with a grey sofa.',
            'In the picture, there is a busy train station with passengers.',
            'In the picture, there are a modern living room with a sofa.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Меблі в центрі',
          options: [
            'There are two yellow pillows on the sofa and a coffee table in front of it.',
            'There are four wooden desks and computers in the center.',
            'There is two yellow pillows on the sofa.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Деталі ліворуч і праворуч',
          options: [
            'There is a tall lamp on the left and a big green plant on the right.',
            'There is a red car on the left and a brown dog on the right.',
            'There are a tall lamp on the left and a plant on the right.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Загальна атмосфера',
          options: [
            'The living room is bright, clean, and very cozy.',
            'The room is dark, messy, and full of old boxes.',
            'The living room are bright and very cozy.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The tall floor lamp stands',
          options: ['on the left', 'on the right', 'under'],
          answer: 'on the left',
          after: 'of the grey sofa.'
        },
        {
          before: 'The big green plant stands',
          options: ['on the right', 'on the left', 'above'],
          answer: 'on the right',
          after: 'of the sofa.'
        },
        {
          before: 'The wooden coffee table is',
          options: ['in front of', 'behind', 'inside'],
          answer: 'in front of',
          after: 'the grey sofa.'
        },
        {
          before: 'The round clock hangs',
          options: ['on', 'under', 'in front of'],
          answer: 'on',
          after: 'the wall behind the sofa.'
        }
      ],
      opinionQuestions: [
        {
          question: 'What is your favorite room in your apartment or house?',
          cliche: 'My favorite room is ___ (the living room / the bedroom / the kitchen) because ___ (it is cozy / I relax there / it is bright).'
        },
        {
          question: 'What furniture is in your living room?',
          cliche: 'In my living room, there is ___ (a sofa / a table / a TV / a lamp / a carpet).'
        }
      ]
    }
  }
);
