window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_EN_A1_17',
    course: 'en-a1',
    pakiet: 6,
    clusterIndex: 17,
    title: 'Кластер 17: Пошта та відправлення посилки (Post Office & Parcel)',
    subtitle: 'Пошта, запитання Do / Does та прийменники at / on / in • A1',
    duration: '25–35 хв',
    media: './media/a1_post_office_parcel.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'post office',
          ipa: '[pəʊst ˈɒfɪs]',
          translation: 'поштове відділення',
          example: 'I go to the post office today.'
        },
        {
          term: 'parcel',
          ipa: '[ˈpɑːsl]',
          translation: 'посилка',
          example: 'This parcel is for my friend.'
        },
        {
          term: 'box',
          ipa: '[bɒks]',
          translation: 'коробка',
          example: 'The gift is in a brown box.'
        },
        {
          term: 'letter',
          ipa: '[ˈletə]',
          translation: 'лист',
          example: 'She writes a letter every week.'
        },
        {
          term: 'stamp',
          ipa: '[stæmp]',
          translation: 'поштова марка',
          example: 'Put a stamp on the envelope.'
        },
        {
          term: 'send',
          ipa: '[send]',
          translation: 'надсилати',
          example: 'We send books to Warsaw.'
        },
        {
          term: 'address',
          ipa: '[əˈdres]',
          translation: 'адреса',
          example: 'Please write your address here.'
        },
        {
          term: 'clerk',
          ipa: '[klɑːk]',
          translation: 'клерк, працівник пошти',
          example: 'The clerk takes my parcel.'
        }
      ],
      readingTitle: 'Sending a Gift',
      readingText:
        'Tom is at the post office today. It is ten o\'clock in the morning. He has a brown box on the table. The box is a parcel for his grandmother in London.\n\n' +
        'Tom speaks to the friendly clerk. The clerk asks for the address. Tom writes the name and city clearly on the box. Then, the clerk weighs the parcel and gives Tom a stamp. Tom pays for the delivery and smiles. His grandmother loves surprises.',
      questions: [
        {
          statement: 'Tom is at the post office in the afternoon.',
          correctIndex: 1,
          explanation: 'False (Неправда) — у тексті зазначено: "It is ten o\'clock in the morning".'
        },
        {
          statement: 'The parcel is for Tom\'s grandmother.',
          correctIndex: 0,
          explanation: 'True (Правда) — у тексті: "The box is a parcel for his grandmother in London".'
        },
        {
          statement: 'The box contains three warm sweaters.',
          correctIndex: 2,
          explanation: 'Not given — у тексті зазначено лише "a brown box / gift", без деталей про светри.'
        }
      ],
      openQuestion: {
        question: 'What does Tom write on the box?',
        sampleAnswer: 'Tom writes the name and city (the address) on the box.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Запитання в Present Simple (Do / Does):\n' +
        '• З займенниками I, you, we, they вживаємо допоміжне дієслово Do: "Do you send parcels often?"\n' +
        '• З займенниками he, she, it вживаємо Does, а смислове дієслово втрачає закінчення -s: "Does the clerk help you?"\n' +
        '• Загальна формула: Do/Does + підмет + дієслово (початкова форма)?\n\n' +
        '2) Прийменники місця для пошти:\n' +
        '• at — для позначення конкретної установи чи точки: at the post office.\n' +
        '• on — для поверхні: on the box, on the table, on the envelope.\n' +
        '• in — коли щось міститься всередині: in the box, in London (у місті).',
      step2a: {
        fillExercises: [
          {
            prompt: '___ you have a stamp? (вставте Do або Does)',
            answers: ['Do']
          },
          {
            prompt: '___ the clerk weigh the box? (вставте Do або Does)',
            answers: ['Does']
          }
        ],
        clozeExercises: [
          {
            before: 'A: Hello! I want to',
            options: ['send', 'sends', 'sending'],
            answer: 'send',
            after: 'this parcel, please.'
          },
          {
            before: 'B: Yes, sure. Please write the address',
            options: ['on', 'in', 'under'],
            answer: 'on',
            after: 'the box.'
          },
          {
            before: 'C: Here it is.',
            options: ['Do', 'Does', 'Is'],
            answer: 'Do',
            after: 'I need a stamp?'
          },
          {
            before: 'D: Yes, put this',
            options: ['stamp', 'clerk', 'parcel'],
            answer: 'stamp',
            after: 'on the corner, please.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Я відправляю посилку на пошті»?',
            options: [
              'I send the parcel on the post office.',
              'I send the parcel at the post office.',
              'I send the parcel in post office.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            {
              text: 'Does you',
              isError: true,
              options: ['Do you', 'Are you', 'Does he'],
              correct: 'Do you',
              explanation: 'Із займенником «you» у теперішньому часі використовується допоміжне дієслово «Do».'
            },
            { text: '', isError: false },
            {
              text: 'writes',
              isError: true,
              options: ['write', 'writing', 'to write'],
              correct: 'write',
              explanation: 'У запитанні смислове дієслово завжди стоїть у базовій формі без закінчення -s: «write».'
            },
            { text: 'the address', isError: false },
            {
              text: 'in the box',
              isError: true,
              options: ['on the box', 'at the box', 'under the box'],
              correct: 'on the box',
              explanation: 'Адреса пишеться на зовнішній поверхні коробки, тому вживаємо прийменник «on»: «on the box».'
            },
            { text: '?', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Загальний план кімнати',
          options: [
            'The man is at the post office.',
            'The man is at the cinema.',
            'The man are at the post office.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Об\'єкт на передньому плані',
          options: [
            'There is a brown box on the wooden counter.',
            'There is a green bicycle on the counter.',
            'There is a brown box in the wooden counter.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Дія персонажа',
          options: [
            'The clerk holds a small stamp in his hand.',
            'The clerk is sleeping on the floor.',
            'The clerk hold a small stamp in his hand.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Деталі оточення',
          options: [
            'We can see a shelf with letters behind the worker.',
            'We can see an open swimming pool behind the worker.',
            'We can to see a shelf with letters behind the worker.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The big parcel is',
          options: ['on', 'on the left', 'behind'],
          answer: 'on',
          after: 'the table.'
        },
        {
          before: 'The shelves with paper boxes are',
          options: ['behind', 'on', 'on the right'],
          answer: 'behind',
          after: 'the clerk.'
        },
        {
          before: 'We see the customer standing',
          options: ['on the left', 'on the right', 'on'],
          answer: 'on the left',
          after: '.'
        },
        {
          before: 'The postal scale is standing',
          options: ['on the right', 'on the left', 'behind'],
          answer: 'on the right',
          after: '.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Do you often send letters or parcels?',
          cliche: 'Yes, I send parcels... / No, I do not send letters because...'
        },
        {
          question: 'What is usually inside your parcel?',
          cliche: 'In my parcel, there is... / There are books and...'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_18',
    course: 'en-a1',
    pakiet: 6,
    clusterIndex: 18,
    title: 'Кластер 18: Догляд за садом та рослинами (Garden & Plants)',
    subtitle: 'Сад, квіти та Present Continuous проти Present Simple • A1',
    duration: '25–35 хв',
    media: './media/a1_garden_watering_flowers.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'garden',
          ipa: '[ˈɡɑːdn]',
          translation: 'сад',
          example: 'There are tall trees in the garden.'
        },
        {
          term: 'flower',
          ipa: '[ˈflaʊə]',
          translation: 'квітка',
          example: 'This red flower smells very good.'
        },
        {
          term: 'water (verb)',
          ipa: '[ˈwɔːtə]',
          translation: 'поливати',
          example: 'I water the roses every morning.'
        },
        {
          term: 'water (noun)',
          ipa: '[ˈwɔːtə]',
          translation: 'вода',
          example: 'Clean water is good for plants.'
        },
        {
          term: 'watering can',
          ipa: '[ˈwɔːtərɪŋ kæn]',
          translation: 'лійка',
          example: 'She fills the blue watering can.'
        },
        {
          term: 'green',
          ipa: '[ɡriːn]',
          translation: 'зелений',
          example: 'The grass is fresh and green.'
        },
        {
          term: 'plant',
          ipa: '[plɑːnt]',
          translation: 'рослина',
          example: 'This small plant needs sunlight.'
        },
        {
          term: 'grass',
          ipa: '[ɡrɑːs]',
          translation: 'трава',
          example: 'Children sit on the soft grass.'
        },
        {
          term: 'sunny',
          ipa: '[ˈsʌni]',
          translation: 'сонячний',
          example: 'It is a warm and sunny day.'
        }
      ],
      readingTitle: 'In the Sunny Garden',
      readingText:
        'It is Saturday morning, and the weather is sunny. Anna is in her green garden. She loves plants and colourful flowers. Today, the grass is dry, so Anna wants to help her garden.\n\n' +
        'She has a large green watering can. She takes clean water from the tap. Right now, Anna is watering the yellow and red flowers near the fence. Her dog sits on the grass and watches her. The garden looks fresh and bright.',
      questions: [
        {
          statement: 'The weather is sunny and warm.',
          correctIndex: 0,
          explanation: 'True (Правда) — у тексті зазначено: "the weather is sunny".'
        },
        {
          statement: 'Anna waters the flowers with a red hose.',
          correctIndex: 1,
          explanation: 'False (Неправда) — у тексті зазначено: "She has a large green watering can".'
        },
        {
          statement: 'Anna has three cats in the garden.',
          correctIndex: 2,
          explanation: 'Not given — у тексті згадано лише собаку ("Her dog sits on the grass"), про котів інформації немає.'
        }
      ],
      openQuestion: {
        question: 'What is Anna doing right now in the garden?',
        sampleAnswer: 'She is watering the yellow and red flowers.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Present Continuous (дія відбувається прямо зараз, у момент мовлення):\n' +
        '• Формула: am / is / are + дієслово з закінченням -ing.\n' +
        '• I am watering the flowers.\n' +
        '• She is holding a watering can.\n' +
        '• They are sitting on the grass.\n\n' +
        '2) Present Simple з прислівниками частоти (регулярна, повторювана дія):\n' +
        '• Прислівники always (завжди), usually (зазвичай), every day (щодня) ставляться перед основним дієсловом (або в кінці речення для every day).\n' +
        '• Anna usually waters the garden in the evening.\n' +
        '• I care for plants every day.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Anna ___ (water) the plants now. (поставте у Present Continuous)',
            answers: ['is watering']
          },
          {
            prompt: 'We ___ (look) at the beautiful garden. (поставте у Present Continuous)',
            answers: ['are looking']
          }
        ],
        clozeExercises: [
          {
            before: 'A: What are you',
            options: ['doing', 'do', 'does'],
            answer: 'doing',
            after: 'in the garden?'
          },
          {
            before: 'B: I am',
            options: ['watering', 'water', 'waters'],
            answer: 'watering',
            after: 'the new red flowers.'
          },
          {
            before: 'C: Do you water them',
            options: ['every day', 'every days', 'now'],
            answer: 'every day',
            after: '?'
          },
          {
            before: 'D: Yes, I usually',
            options: ['water', 'watering', 'waters'],
            answer: 'water',
            after: 'them every morning.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Подивись, вона зараз поливає квіти»?',
            options: [
              'Look, she watering flowers now.',
              'Look, she is watering flowers now.',
              'Look, she water flowers now.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'He', isError: false },
            {
              text: 'is water',
              isError: true,
              options: ['waters', 'water', 'watering'],
              correct: 'waters',
              explanation: 'Для регулярної повторюваної дії використовуємо Present Simple: «He waters».'
            },
            { text: 'the plants', isError: false },
            {
              text: 'usually every',
              isError: true,
              options: ['every', 'usually in', 'always on'],
              correct: 'every',
              explanation: 'Уникаємо надлишкового повтору слів частотності («usually every»): залишаємо «every day».'
            },
            { text: '', isError: false },
            {
              text: 'days',
              isError: true,
              options: ['day', 'a day', 'dayes'],
              correct: 'day',
              explanation: 'Після слова «every» (кожен) іменник вживається в однині: «every day».'
            },
            { text: '.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Загальний план',
          options: [
            'A girl is standing in a sunny garden.',
            'A girl is driving a bus in the city.',
            'A girl standing in a sunny garden.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Предмет у руках',
          options: [
            'She is holding a green watering can.',
            'She is holding an open computer.',
            'She is hold a green watering can.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Об\'єкт дії',
          options: [
            'Water flows onto the bright flowers.',
            'Water pours over a big sofa.',
            'Water flow onto the bright flowers.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Деталі фону',
          options: [
            'Green grass and bushes grow around the house.',
            'High mountain snow covers the trees.',
            'Green grass and bushes grows around the house.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The small yellow flowers grow',
          options: ['on', 'on the left', 'behind'],
          answer: 'on',
          after: 'the ground.'
        },
        {
          before: 'The tall wooden fence stands',
          options: ['behind', 'on', 'on the right'],
          answer: 'behind',
          after: 'the plants.'
        },
        {
          before: 'The watering can is held',
          options: ['on the right', 'on the left', 'behind'],
          answer: 'on the right',
          after: '.'
        },
        {
          before: 'A small green bush is located',
          options: ['on the left', 'on the right', 'on'],
          answer: 'on the left',
          after: '.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Do you have plants or flowers at home?',
          cliche: 'Yes, I have green plants in my room... / No, I do not have flowers because...'
        },
        {
          question: 'How often do you water plants?',
          cliche: 'I usually water them once a week... / My family waters the plants every...'
        }
      ]
    }
  },
  {
    id: 'LESSON_EN_A1_19',
    course: 'en-a1',
    pakiet: 6,
    clusterIndex: 19,
    title: 'Кластер 19: Ранкова дорога на автобусну зупинку (Bus Stop & Morning Commute)',
    subtitle: 'Автобусна зупинка, wait for та прийменники часу • A1',
    duration: '25–35 хв',
    media: './media/a1_bus_stop_morning_commute.jpg',
    module1: {
      tfLabels: ['True', 'False', 'Not given'],
      vocab: [
        {
          term: 'bus stop',
          ipa: '[ˈbʌs stɒp]',
          translation: 'автобусна зупинка',
          example: 'Meet me at the bus stop.'
        },
        {
          term: 'bus',
          ipa: '[bʌs]',
          translation: 'автобус',
          example: 'The blue bus goes to the center.'
        },
        {
          term: 'wait for',
          ipa: '[weɪt fɔː]',
          translation: 'чекати на',
          example: 'We wait for the morning bus.'
        },
        {
          term: 'morning',
          ipa: '[ˈmɔːnɪŋ]',
          translation: 'ранок',
          example: 'The air is cool in the morning.'
        },
        {
          term: 'umbrella',
          ipa: '[ʌmˈbrelə]',
          translation: 'парасолька',
          example: 'Take an umbrella; it might rain.'
        },
        {
          term: 'bag',
          ipa: '[bæɡ]',
          translation: 'сумка',
          example: 'My work bag is on my shoulder.'
        },
        {
          term: 'passenger',
          ipa: '[ˈpæsɪndʒə]',
          translation: 'пасажир',
          example: 'Two passengers stand together.'
        },
        {
          term: 'arrive',
          ipa: '[əˈraɪv]',
          translation: 'прибувати, приїжджати',
          example: 'The bus arrives at eight sharp.'
        }
      ],
      readingTitle: 'Morning at the Bus Stop',
      readingText:
        'It is Monday morning. Many people go to work and school. Mark walks to the bus stop near his house. The sky is grey, so Mark carries a black umbrella and a brown work bag.\n\n' +
        'There are three other passengers at the bus stop. Everyone is quiet. A woman is drinking warm tea from a cup. Mark checks the time on his phone. The bus arrives in five minutes. Mark is happy because he is never late for work.',
      questions: [
        {
          statement: 'Mark is at the bus stop on Monday morning.',
          correctIndex: 0,
          explanation: 'True (Правда) — у тексті зазначено: "It is Monday morning. Mark walks to the bus stop".'
        },
        {
          statement: 'The sky is clear, sunny and bright.',
          correctIndex: 1,
          explanation: 'False (Неправда) — у тексті: "The sky is grey".'
        },
        {
          statement: 'The bus ticket costs two pounds.',
          correctIndex: 2,
          explanation: 'Not given — ціна квитка у тексті взагалі не вказана.'
        }
      ],
      openQuestion: {
        question: 'What does Mark carry in his hands or on his shoulder?',
        sampleAnswer: 'Mark carries a black umbrella and a brown work bag.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Конструкція wait for:\n' +
        '• В англійській мові після дієслова wait обов\'язково ставиться прийменник for, якщо ми вказуємо, кого або що чекаємо: wait for + іменник/займенник.\n' +
        '• "I wait for the bus." (Не можна говорити: "I wait the bus").\n' +
        '• "They are waiting for their friend."\n\n' +
        '2) Частини доби з прийменником in:\n' +
        '• in the morning — вранці;\n' +
        '• in the afternoon — вдень (після полудня);\n' +
        '• in the evening — ввечері.\n' +
        '• Зверніть увагу на виняток: at night (вночі).',
      step2a: {
        fillExercises: [
          {
            prompt: 'We wait ___ the red bus. (вставте for або in)',
            answers: ['for']
          },
          {
            prompt: 'I drink coffee ___ the morning. (вставте for або in)',
            answers: ['in']
          }
        ],
        clozeExercises: [
          {
            before: 'A: Good morning! Are you waiting',
            options: ['for', 'to', 'at'],
            answer: 'for',
            after: 'bus number 5?'
          },
          {
            before: 'B: Yes, I am. I go to',
            options: ['work', 'works', 'working'],
            answer: 'work',
            after: 'in the city center.'
          },
          {
            before: 'C: Does it usually',
            options: ['arrive', 'arrives', 'arriving'],
            answer: 'arrive',
            after: 'on time?'
          },
          {
            before: 'D: Yes, it',
            options: ['arrives', 'arrive', 'is arrive'],
            answer: 'arrives',
            after: 'in three minutes.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Як природно сказати англійською «Я чекаю на свого друга вранці»?',
            options: [
              'I wait my friend in the morning.',
              'I wait for my friend in the morning.',
              'I wait for my friend at morning.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'He', isError: false },
            {
              text: 'wait',
              isError: true,
              options: ['waits', 'waiting', 'are wait'],
              correct: 'waits',
              explanation: 'Підмет «He» у Present Simple вимагає закінчення -s: «waits».'
            },
            { text: '', isError: false },
            {
              text: 'the bus',
              isError: true,
              options: ['for the bus', 'to the bus', 'on the bus'],
              correct: 'for the bus',
              explanation: 'Після дієслова «wait» обов\'язково ставиться прийменник «for»: «wait for the bus».'
            },
            { text: '', isError: false },
            {
              text: 'at the morning',
              isError: true,
              options: ['in the morning', 'on the morning', 'for the morning'],
              correct: 'in the morning',
              explanation: 'З частинами доби (morning, afternoon, evening) вживається прийменник «in»: «in the morning».'
            },
            { text: '.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Крок 1: Загальна сцена',
          options: [
            'People are waiting at the bus stop in the morning.',
            'People are dancing at an airport party.',
            'People is waiting at the bus stop in the morning.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 2: Погодні деталі та аксесуари',
          options: [
            'A man is holding a dark umbrella under the grey sky.',
            'A man is holding a bright beach ball under the sun.',
            'A man holds dark umbrella under the grey sky.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 3: Дії людей',
          options: [
            'The passengers are looking down the street for the bus.',
            'The passengers are swimming in the river.',
            'The passengers is looking down the street for the bus.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Крок 4: Ознаки транспорту',
          options: [
            'A yellow bus arrives near the sidewalk.',
            'A large aeroplane lands on the sidewalk.',
            'A yellow bus arrive near the sidewalk.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'The passengers are standing',
          options: ['on', 'on the left', 'behind'],
          answer: 'on',
          after: 'the pavement.'
        },
        {
          before: 'The glass bus shelter is located',
          options: ['behind', 'on', 'on the right'],
          answer: 'behind',
          after: 'the people.'
        },
        {
          before: 'The person with the bag stands',
          options: ['on the left', 'on the right', 'on'],
          answer: 'on the left',
          after: '.'
        },
        {
          before: 'The bus approaches from the street',
          options: ['on the right', 'on the left', 'behind'],
          answer: 'on the right',
          after: '.'
        }
      ],
      opinionQuestions: [
        {
          question: 'How do you usually travel to work or school?',
          cliche: 'I usually go by bus / by car / on foot because...'
        },
        {
          question: 'What do you take with you on a rainy morning?',
          cliche: 'When it rains, I always take my umbrella and...'
        }
      ]
    }
  }
);
