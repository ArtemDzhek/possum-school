window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_B2_10',
    course: 'pl-b2',
    pakiet: 4,
    clusterIndex: 10,
    title: 'Klaster 10: Turystyka miejska, odkrywanie zabytków i wrażenia z podróży',
    subtitle: 'Міський туризм, відкриття пам\'яток та враження від подорожі',
    duration: '30–40 хв',
    media: './media/b2_tourist_old_town_map.jpg',
    module1: {
      vocab: [
        {
          term: 'zwiedzanie zabytków',
          translation: 'огляд пам\'яток',
          example: 'poświęcić weekend na zwiedzanie zabytków'
        },
        {
          term: 'urokliwa starówka / zabytkowa zabudowa',
          translation: 'чарівне старе місто / історична забудова',
          example: 'spacerować po urokliwej starówce'
        },
        {
          term: 'orientacja w terenie',
          translation: 'орієнтування на місцевості',
          example: 'stracić orientację w terenie w wąskich uliczkach'
        },
        {
          term: 'doznania estetyczne / zachwyt',
          translation: 'естетичні враження / захоплення',
          example: 'odczuwać autentyczny zachwyt architekturą'
        },
        {
          term: 'turystyka indywidualna',
          translation: 'індивідуальний туризм',
          example: 'preferować turystykę indywidualną bez biura podróży'
        },
        {
          term: 'autentyczność miejsca',
          translation: 'автентичність місця',
          example: 'doceniać autentyczność lokalnych uliczek'
        },
        {
          term: 'szlak turystyczny',
          translation: 'туристичний маршрут',
          example: 'zejść z utartego szlaku turystycznego'
        },
        {
          term: 'pamiątka z podróży',
          translation: 'сувенір / спогад із подорожі',
          example: 'uwiecznić chwilę na zdjęciu z podróży'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Współczesne podróżowanie coraz rzadziej ogranicza się do odhaczania najważniejszych atrakcji z przewodnika. Wielu turystów świadomie rezygnuje z masowych wycieczek na rzecz samodzielnego odkrywania miasta, kierując się własną ciekawością oraz papierową mapą, która pozwala dostrzec detale pomijane w pośpiechu. Spacerując wąskimi, brukowanymi uliczkami wśród kolorowych kamienic i ukwieconych balkonów, podróżnik ma okazję nie tylko podziwiać historyczną architekturę, lecz także poczuć rytm codziennego życia mieszkańców. Psychologowie podróży zwracają uwagę, że nieoczekiwane odkrycia — jak ukryta kawiarnia, detal zdobienia fasady czy chwila ciszy z dala od głównych placów — budują głębsze więzi z odwiedzanym miejscem niż sam pośpiech przed obiektywem aparatu. Dzięki temu krótszy nawet wyjazd staje się źródłem trwałych inspiracji i świeżego spojrzenia na własne otoczenie.”',
      questions: [
        {
          statement: 'Podróżnicy wybierający samodzielne zwiedzanie częściej dostrzegają detale architektoniczne pomijane w pośpiechu.',
          correctIndex: 0,
          explanation: 'Prawda — samodzielne odkrywanie miasta pozwala dostrzec detale pomijane w pośpiechu.'
        },
        {
          statement: 'Według tekstu największą wartość podróży stanowi szybkie odwiedzenie jak największej liczby miejsc w jeden dzień.',
          correctIndex: 1,
          explanation: 'Fałsz — głębsze więzi budują nieoczekiwane odkrycia i chwila ciszy, a nie sam pośpiech.'
        },
        {
          statement: 'W tekście podano informację, że mapy papierowe są w Polsce całkowicie zakazane w parkach narodowych.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie ma mowy o zakazach w parkach narodowych.'
        }
      ],
      openQuestion: {
        question: 'Jakie przykłady nieoczekiwanych wrażeń podczas spaceru po mieście podano w tekście?',
        sampleAnswer:
          'Są to ukryta kawiarnia, detal zdobienia fasady oraz chwila ciszy z dala od głównych placów.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Czasowniki ruchu i położenia przestrzennego (patrzeć w górę / na górze, siedzieć na balkonie):\n' +
        '• Статичне місцеперебування — Miejscownik: siedzieć na balkonie, stać na uliczce.\n' +
        '• Напрямок руху або погляду — Biernik: patrzeć w górę, spojrzeć na fasadę.\n' +
        '• Увага на інтерференцію: podziwiać + Biernik (podziwiać zabytkową architekturę — милуватися історичною архітектурою).\n\n' +
        '2) Imiesłowy przysłówkowe współczesne (-ąc):\n' +
        '• idąc uliczką, trzymając mapę, patrząc w górę — одночасна дія того самого підмета.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Podróżnik odczuwa ogromny (ZACHWYCAĆ SIĘ → rzeczownik) ___________ nad zdobieniami kamienic.',
            answers: ['zachwyt']
          },
          {
            prompt: 'Wąska uliczka wygląda niezwykle (UROKLIWY → przysłówek) ___________.',
            answers: ['urokliwie']
          },
          {
            prompt: 'Mężczyzna ruszył w podróż z (APARAT FOTOGRAFICZNY → Narzędnik) ___________.',
            answers: ['aparatem fotograficznym']
          },
          {
            prompt: 'Samodzielne zwiedzanie sprzyja lepszemu (POZNAĆ → rzeczownik odczasownikowy) ___________ lokalnej kultury.',
            answers: ['poznaniu']
          }
        ],
        clozeExercises: [
          {
            before: '',
            options: ['Z jednej strony', 'Podsumowując', 'Pomimo'],
            answer: 'Z jednej strony',
            after: 'aplikacje nawigacyjne są niezwykle wygodne,'
          },
          {
            before: '',
            options: ['z drugiej jednak strony', 'w rezultacie', 'ponieważ'],
            answer: 'z drugiej jednak strony',
            after: 'tradycyjna mapa pozwala lepiej ogarnąć układ całego miasta.'
          },
          {
            before: '',
            options: ['Co więcej', 'Natomiast', 'Gdyby'],
            answer: 'Co więcej',
            after: ', spacer bez sztywnego planu sprzyja spontanicznym odkryciom.'
          },
          {
            before: '',
            options: ['Podsumowując', 'Zamiast', 'Aczkolwiek'],
            answer: 'Podsumowując',
            after: ', połączenie obu metod daje podróżnikowi największą swobodę.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Ten turysta idzie przez starą uliczkę, patrzy w górę i ma na sobie plecak oraz aparat.',
            options: [
              'Facet chodzi po starych uliczkach, gapi się w górę i nosi plecak i aparat.',
              'Podróżnik przemierza brukowaną uliczkę z plecakiem i aparatem fotograficznym, spoglądając z zaciekawieniem ku górze.',
              'Turysta idzie po kamieniach, patrzy do góry i trzyma w rękach mapę.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'W takich małych kawiarenkach fajnie usiąść i odpocząć po chodzeniu.',
            options: [
              'W małych kawiarniach dobrze jest usiąść, żeby odpocząć od chodzenia.',
              'Kameralne kawiarnie z ogródkami pozwalają złapać oddech i zregenerować siły podczas wielogodzinnego zwiedzania.',
              'W kawiarni na ulicy można sobie usiąść i odpocząć, jak bolą nogi.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Podróżnik stoi na brukowanej uliczce, trzymając w dłoniach', isError: false },
            {
              text: 'mapę oraz',
              isError: true,
              options: ['mapę i', 'mapę, oraz', 'mapą i'],
              correct: 'mapę i',
              explanation: 'У нейтральному описі дій природнішим є сполучник „i” замість офіційно-канцелярського „oraz”.'
            },
            { text: 'spoglądając w górę. Na balkonie po prawej stronie siedzi mały opos,', isError: false },
            {
              text: 'ktury',
              isError: true,
              options: ['który', 'ktura', 'których'],
              correct: 'który',
              explanation: 'У відносному займеннику „który” завжди пишеться „ó”.'
            },
            { text: 'obserwuje przechodnia. Mężczyzna z pewnością odczuwa', isError: false },
            {
              text: 'nie zwykłą',
              isError: true,
              options: ['niezwykłą', 'nie-zwykłą', 'niezwykłej'],
              correct: 'niezwykłą',
              explanation: 'Частка „nie” з прикметниками у звичайному ступені пишеться разом: „niezwykłą”.'
            },
            { text: 'radość z odkrywania miasta.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Pierwszy plan',
          options: [
            'Na pierwszym planie na brukowanej uliczce stoi uśmiechnięty mężczyzna z siwymi skroniami w zielonej czapce z daszkiem i oliwkowej kurtce z haftem, z plecakiem na plecach i aparatem na pasku, trzymający w rękach papierową mapę i patrzący w górę.',
            'Na pierwszym planie w gabinecie lekarskim siedzi lekarka z pacjentką przy biurku.',
            'W centrum kadru widzimy parę kłócącą się przy stoliku w restauracji.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Mężczyzna trzyma otwarte pudełeczko z pierścionkiem na brukowanym tarasie.',
            'Mężczyzna z zaciekawieniem spogląda ku górze, trzymając rozłożoną mapę miasta, a na ozdobionym balkonie po prawej stronie na górze siedzi mały opos w czapeczce.',
            'Kobieta pakuje świeże warzywa do materiałowej torby przy drewnianym straganie.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'W tle widać szafę serwerową z kolorowymi kablami oraz panoramiczne okno na wieżowce.',
            'Za postaciami rozciąga się piaszczysta plaża oraz spokojne morze z białymi żaglówkami.',
            'Wzdłuż wąskiej uliczki ciągną się kolorowe kamienice z balkonami pełnymi kwiatów, latarnią na ścianie oraz stolikami kawiarnianymi przy budynkach, co tworzy pogodną, wakacyjną atmosferę.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst B2',
          options: [
            'Moim zdaniem ilustracja dobrze oddaje radość samodzielnego odkrywania miasta i pokazuje, że uważne rozglądanie się wokół pozwala dostrzec wiele ciekawych detali.',
            'Uważam, że turysta zgubił drogę w lesie i szuka pomocy u mieszkańców.',
            'Sądzę, że uliczka jest zamknięta dla pieszych z powodu prac drogowych.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Na pierwszym planie',
          options: ['na brukowanej uliczce', 'na dachu kamienicy', 'w sali konferencyjnej'],
          answer: 'na brukowanej uliczce',
          after: 'stoi uśmiechnięty podróżnik z plecakiem.'
        },
        {
          before: 'Mężczyzna trzyma',
          options: ['w dłoniach', 'na ramieniu', 'w plecaku'],
          answer: 'w dłoniach',
          after: 'rozłożoną papierową mapę miasta.'
        },
        {
          before: 'Turysta z zaciekawieniem spogląda',
          options: ['w górę', 'pod nogi', 'za siebie'],
          answer: 'w górę',
          after: 'na zabytkowe fasady.'
        },
        {
          before: '',
          options: ['Po prawej stronie', 'Na środku jezdni', 'Za latarnią'],
          answer: 'Po prawej stronie',
          after: 'budynku na ozdobionym balkonie siedzi mały opos w czapeczce.'
        },
        {
          before: 'Balkon z maskotką znajduje się',
          options: ['na piętrze', 'na parterze', 'na dachu'],
          answer: 'na piętrze',
          after: 'zabytkowej kamienicy.'
        },
        {
          before: 'Wzdłuż wąskiej uliczki',
          options: ['na chodniku', 'na jezdni', 'na balkonie'],
          answer: 'na chodniku',
          after: 'ustawiono kawiarniane stoliki.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jakie elementy stroju oraz wyposażenia bohatera świadczą o tym, że jest on przygotowany do dłuższego zwiedzania miasta? Uzasadnij swoją odpowiedź.',
          cliche: 'Świadczą o tym wygodny plecak na plecach, czapka z daszkiem chroniąca przed słońcem, aparat fotograficzny przewieszony przez ramię oraz rozłożona mapa miasta w dłoniach.'
        },
        {
          question: 'Co daje więcej korzyści podczas poznawania nowego miasta: trzymanie się sprawdzonego planu zwiedzania czy spontaniczne błąkanie się po bocznych uliczkach? Przedstaw swoje stanowisko.',
          cliche: 'Moim zdaniem najlepsze efekty daje połączenie obu podejść: plan pozwala zobaczyć najważniejsze zabytki, natomiast spontaniczny spacer odkrywa autentyczny klimat miasta.'
        }
      ]
    }
  },
  {
    id: 'LESSON_B2_11',
    course: 'pl-b2',
    pakiet: 4,
    clusterIndex: 11,
    title: 'Klaster 11: Komunikacja w sytuacjach napięcia i rozwiązywanie nieporozumień',
    subtitle: 'Комунікація в напружених ситуаціях та вирішення непорозумінь',
    duration: '30–40 хв',
    media: './media/b2_restaurant_couple_argument_fixed.jpg',
    module1: {
      vocab: [
        {
          term: 'nieporozumienie / brak porozumienia',
          translation: 'непорозуміння / відсутність порозуміння',
          example: 'wyjaśnić drobne nieporozumienie'
        },
        {
          term: 'napięcie emocjonalne',
          translation: 'емоційне напруження',
          example: 'wyczuć narastające napięcie emocjonalne'
        },
        {
          term: 'irytacja / wzburzenie',
          translation: 'роздратування / схвилювання',
          example: 'nie ukrywać irytacji podczas rozmowy'
        },
        {
          term: 'gestykulacja / mowa ciała',
          translation: 'жестикуляція / мова тіла',
          example: 'zwracać uwagę na mowę ciała rozmówcy'
        },
        {
          term: 'konstruktywny dialog',
          translation: 'конструктивний діалог',
          example: 'dążyć do konstruktywnego dialogu'
        },
        {
          term: 'wzajemne wysłuchanie',
          translation: 'взаємне вислуховування',
          example: 'kluczem jest cierpliwe wzajemne wysłuchanie'
        },
        {
          term: 'zaostrzenie sporu',
          translation: 'загострення суперечки',
          example: 'unikać zaostrzenia sporu'
        },
        {
          term: 'kompromis / pojednanie',
          translation: 'компроміс / примирення',
          example: 'wypracować satysfakcjonujący kompromis'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Konflikty i napięcia w relacjach międzyludzkich rzadko wynikają wyłącznie z samej różnicy zdań; znacznie częściej ich źródłem jest brak uważnego słuchania oraz nagromadzenie niewypowiedzianych emocji. Kiedy jedna ze stron reaguje gwałtowną gestykulacją i podniesionym tonem, a druga przyjmuje postawę wycofania lub przygnębienia, rozmowa łatwo przeradza się w jałową wymianę zarzutów. Psychologowie komunikacji podkreślają, że w momentach silnego wzburzenia warto na chwilę przerwać spór, nazwać własne odczucia bez oskarżania partnera oraz wrócić do sedna problemu w spokojniejszych warunkach. Umiejętność zachowania dystansu emocjonalnego nie oznacza obojętności — przeciwnie, świadczy o dojrzałości i trosce o relację. Dopiero gdy obie osoby poczują się wysłuchane, pojawia się przestrzeń na rzeczowe wyjaśnienie nieporozumienia.”',
      questions: [
        {
          statement: 'Według tekstu źródłem nieporozumień w relacjach bywa nie tylko różnica opinii, ale także brak uważnego słuchania.',
          correctIndex: 0,
          explanation: 'Prawda — źródłem napięć znacznie częściej jest brak uważnego słuchania oraz nagromadzenie niewypowiedzianych emocji.'
        },
        {
          statement: 'Psychologowie komunikacji zalecają, aby w szczycie silnych emocji natychmiast wygłaszać ostre zarzuty wobec drugiej osoby.',
          correctIndex: 1,
          explanation: 'Fałsz — zalecają przerwać spór, nazwać własne odczucia bez oskarżania partnera i wrócić do rozmowy w spokoju.'
        },
        {
          statement: 'W tekście określono, że najlepsze rozmowy wyjaśniające zawsze odbywają się przy kolacji w restauracji.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie ma wskazania konkretnego miejsca rozmów.'
        }
      ],
      openQuestion: {
        question: 'Co świadczy o dojrzałości w sytuacji napięcia podczas rozmowy według tekstu?',
        sampleAnswer:
          'Świadczy o tym umiejętność zachowania dystansu emocjonalnego, nazwanie własnych odczuć bez oskarżania drugiej strony oraz troska o relację.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Rzeczowniki odsłowne (gerundia) na -nie / -cie:\n' +
        '• porozumieć się → porozumienie, wysłuchać → wysłuchanie, zamknąć → zamknięcie.\n\n' +
        '2) Spójniki przeciwstawne i przyczynowe (podczas gdy, natomiast, pomimo że, mimo iż):\n' +
        '• Pomimo że / mimo iż («незважаючи на те, що»): Pomimo że atmosfera jest napięta, oboje siedzą przy jednym stole.\n' +
        '• podczas gdy / natomiast підкреслюють контраст між поведінкою двох осіб.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Rozmowa wymaga wzajemnego (POROZUMIEĆ SIĘ → rzeczownik) ___________.',
            answers: ['porozumienia']
          },
          {
            prompt: 'Mężczyzna wyraża swoje (WZBURZONY → rzeczownik) ___________ poprzez energiczne gesty.',
            answers: ['wzburzenie']
          },
          {
            prompt: 'Kobieta wygląda na wyraźnie (ZASMUCIĆ SIĘ → imiesłów przymiotnikowy bierny, r.ż., Biernik) ___________.',
            answers: ['zasmuconą']
          },
          {
            prompt: 'Obie osoby siedzą razem, (spójnik: nieзважаючи на те, що) ___________ sytuacja wygląda na napiętą.',
            answers: ['mimo że', 'pomimo że', 'mimo iż']
          }
        ],
        clozeExercises: [
          {
            before: '',
            options: ['Jak widać na ilustracji', 'Podsumowując', 'Mimo to'],
            answer: 'Jak widać na ilustracji',
            after: ', między osobami siedzącymi przy stoliku doszło do wyraźnego napięcia.'
          },
          {
            before: '',
            options: ['Z jednej strony', 'W rezultacie', 'Ponieważ'],
            answer: 'Z jednej strony',
            after: 'mężczyzna gestykuluje w sposób gwałtowny,'
          },
          {
            before: '',
            options: ['z drugiej zaś strony', 'na przykład', 'gdyby'],
            answer: 'z drugiej zaś strony',
            after: 'kobieta sprawia wrażenie przygnębionej i bezradnej.'
          },
          {
            before: '',
            options: ['W rezultacie', 'Aczkolwiek', 'Dopóki'],
            answer: 'W rezultacie',
            after: 'wspólny posiłek traci swój swobodny charakter.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Facet się mocno wkurzył i macha rękami, a dziewczyna wygląda na smutną.',
            options: [
              'Chłopak jest bardzo zły i rusza rękami, a ona ma smutną minę.',
              'Mężczyzna sprawia wrażenie silnie poirytowanego i żywo gestykuluje, podczas gdy kobieta wygląda na zasmuconą.',
              'On się denerwuje przy stole, a ona siedzi smutna i nic nie mówi.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Lepiej na spokojnie pogadać, niż się kłócić przy jedzeniu.',
            options: [
              'Lepiej rozmawiać spokojnie niż robić awanturę przy obiedzie.',
              'Zamiast eskalować spór podczas posiłku, warto podjąć spokojną rozmowę ukierunkowaną na wyjaśnienie przyczyn nieporozumienia.',
              'Nie trzeba się kłócić przy stole, tylko lepiej spokojnie porozmawiać.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Mężczyzna siedzący po lewej stronie wygląda na wzburzonego i gestykuluje, ponieważ nie zgadza się z czymś w trakcie rozmowy. Kobieta patrzy na niego', isError: false },
            {
              text: 'z troską, a',
              isError: true,
              options: ['z troską, podczas gdy', 'z troską a', 'z troską gdy'],
              correct: 'z troską, podczas gdy',
              explanation: 'Для чіткого протиставлення контрастних емоцій на рівні B2 вживаємо сполучник „podczas gdy”.'
            },
            { text: 'na stole', isError: false },
            {
              text: 'stoi świeca oraz',
              isError: true,
              options: ['stoi świeca i', 'stoi świeca, oraz', 'stoją świeca oraz'],
              correct: 'stoi świeca i',
              explanation: 'У простому переліку предметів природнішим є сполучник „i”.'
            },
            { text: 'dwa kufle. Oboje powinni spróbować spokojnie wyjaśnić', isError: false },
            {
              text: 'nie porozumienie',
              isError: true,
              options: ['nieporozumienie', 'nie-porozumienie', 'nieporozumienia'],
              correct: 'nieporozumienie',
              explanation: 'Іменники з префіксом „nie-”, що означають відсутність або протилежність, пишуться разом: „nieporozumienie”.'
            },
            { text: '.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Pierwszy plan',
          options: [
            'Na pierwszym planie przy drewnianym stoliku siedzą poirytowany mężczyzna w brązowo-beżowym swetrze z wzorem oraz smutna kobieta w jasnej bluzce.',
            'Na pierwszym planie na trawniku w parku pięć osób ćwiczy jogę z instruktorką.',
            'W centrum kadru widzimy lekarkę wskazującą na wykresy na monitorze komputera.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Mężczyzna klęczy na jednym kolanie i trzyma pudełeczko z pierścionkiem.',
            'Mężczyzna marszczy brwi, patrzy w bok i energicznie gestykuluje, kobieta lekko unosi dłonie i patrzy na niego zatroskana, na stole stoją dwa talerze z jedzeniem, dwa kufle, solniczka i świeca, a na półce między dwiema latarniami siedzi mały opos.',
            'Kobieta wkłada wypieki do papierowej torby na wyspie kuchennej.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'Za oknem widać zaśnieżone szczyty górskie o zachodzie słońca.',
            'W tle rozciąga się panorama miasta z wieżowcami za szklaną ścianą biura.',
            'W tle widoczne są drewniane ściany z niebiesko-białymi kafelkami, girlandy świetlne oraz inne osoby w lokalu, co nadaje scenie kontrast między przytulnym otoczeniem a napiętą atmosferą rozmowy.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst B2',
          options: [
            'Moim zdaniem ilustracja przypomina, jak łatwo w emocjonalnej wymianie zdań stracić wzajemne zrozumienie i jak ważne jest spokojne wyjaśnianie nieporozumień.',
            'Uważam, że para świętuje właśnie zdany egzamin certyfikatowy.',
            'Sądzę, że mężczyzna opowiada zabawny dowcip, a kobieta śmieje się głośno.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'We wnętrzu lokalu',
          options: ['przy drewnianym stoliku', 'na kamiennym murku', 'na drewnianej ławce'],
          answer: 'przy drewnianym stoliku',
          after: 'siedzą mężczyzna i kobieta podczas napiętej rozmowy.'
        },
        {
          before: '',
          options: ['Po lewej stronie', 'Na półce', 'W tle'],
          answer: 'Po lewej stronie',
          after: 'siedzi poirytowany mężczyzna, który energicznie gestykuluje obiema dłońmi.'
        },
        {
          before: '',
          options: ['Po prawej stronie', 'Za ladą', 'Pod stolikiem'],
          answer: 'Po prawej stronie',
          after: 'siedzi zasmucona kobieta lekko unosząca dłonie.'
        },
        {
          before: '',
          options: ['Na stoliku', 'Na parapecie', 'Na podłodze'],
          answer: 'Na stoliku',
          after: 'stoją dwa talerze z jedzeniem, wysokie kufle oraz świecznik ze świecą.'
        },
        {
          before: 'Nad mężczyzną',
          options: ['na półce', 'na suficie', 'na oknie'],
          answer: 'na półce',
          after: 'między dwiema świecącymi latarniami siedzi mały opos.'
        },
        {
          before: '',
          options: ['W tle', 'Na pierwszym planie', 'Na talerzu'],
          answer: 'W tle',
          after: 'widoczne są drewniane ściany, kafelki oraz girlandy świetlne.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jakie elementy mowy ciała oraz wyrazu twarzy obu postaci wskazują na napięcie w tej sytuacji? Uzasadnij swoją odpowiedź.',
          cliche: 'Mężczyzna marszczy brwi, patrzy w bok i gwałtownie gestykuluje obiema dłońmi, natomiast kobieta ma zatroskany, smutny wyraz twarzy i nieśmiało unosi ręce.'
        },
        {
          question: 'Czy rozmowa w restauracji lub kawiarni to dobre miejsce do wyjaśniania trudnych spraw w związku, czy lepiej wybrać spokojniejszą przestrzeń? Przedstaw swoje argumenty.',
          cliche: 'Z jednej strony miejsce publiczne pomaga powstrzymać wybuchy gniewu, z drugiej jednak brak prywatności utrudnia szczerą rozmowę i swobodne wyrażenie emocji.'
        }
      ]
    }
  },
  {
    id: 'LESSON_B2_12',
    course: 'pl-b2',
    pakiet: 4,
    clusterIndex: 12,
    title: 'Klaster 12: Aktywność fizyczna na świeżym powietrzu i integracja pokoleń',
    subtitle: 'Фізична активність на свіжому повітрі та інтеграція поколінь',
    duration: '30–40 хв',
    media: './media/b2_park_yoga_group.jpg',
    module1: {
      vocab: [
        {
          term: 'aktywność fizyczna na świeżym powietrzu',
          translation: 'фізична активність на свіжому повітрі',
          example: 'podejmować regularną aktywność fizyczną na świeżym powietrzu'
        },
        {
          term: 'kondycja psychofizyczna',
          translation: 'психофізична форма / стан',
          example: 'dbać o kondycję psychofizyczną w każdym wieku'
        },
        {
          term: 'koordynacja i równowaga',
          translation: 'координація та рівновага',
          example: 'ćwiczyć koordynację i równowagę ciała'
        },
        {
          term: 'integracja międzypokoleniowa',
          translation: 'міжпоколінна інтеграція',
          example: 'sprzyjać integracji międzypokoleniowej w lokalnej społeczności'
        },
        {
          term: 'wsparcie instruktora',
          translation: 'підтримка інструктора',
          example: 'ćwiczyć pod czujnym okiem instruktora'
        },
        {
          term: 'profilaktyka zdrowotna',
          translation: 'профілактика здоров\'я',
          example: 'traktować ruch jako element profilaktyki zdrowotnej'
        },
        {
          term: 'dobrostan / dobre samopoczucie',
          translation: 'добробут / гарне самопочуття',
          example: 'poprawiać ogólny dobrostan uczestników'
        },
        {
          term: 'otwarta przestrzeń miejska',
          translation: 'відкритий міський простір',
          example: 'wykorzystywać otwartą przestrzeń miejską do rekreacji'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Wspólne ćwiczenia ruchowe w parkach i na skwerach stają się coraz popularniejszą formą spędzania wolnego czasu, łącząc troskę o zdrowie z potrzebą kontaktu społecznego. Kiedy na jednym trawniku ćwiczą razem dzieci, dorośli i seniorzy, ruch przestaje być wyłącznie indywidualnym treningiem, a zaczyna pełnić funkcję integrującą. Praktyka wymagająca koncentracji, równowagi oraz płynnych ruchów — taka jak joga — pozwala dopasować tempo do możliwości każdego uczestnika, niezależnie od wieku czy poziomu sprawności. Obecność doświadczonego instruktora dodaje osobom początkującym pewności siebie i pomaga uniknąć błędów technicznych, podczas gdy naturalne otoczenie zieleni, słońca i kwiatów działa kojąco na układ nerwowy. Regularny udział w takich zajęciach wspiera sprawność ruchową, wzmacnia więzi rodzinne oraz zachęca do bardziej aktywnego stylu życia na co dzień.”',
      questions: [
        {
          statement: 'Wspólne ćwiczenia w parku pozwalają dostosować tempo pracy do możliwości osób w różnym wieku.',
          correctIndex: 0,
          explanation: 'Prawda — praktyka pozwala dopasować tempo do możliwości każdego uczestnika niezależnie od wieku.'
        },
        {
          statement: 'Według tekstu ćwiczenia w grupie międzypokoleniowej są przeznaczone wyłącznie dla osób z bardzo wysoką sprawnością fizyczną.',
          correctIndex: 1,
          explanation: 'Fałsz — zajęcia są dostępne niezależnie od wieku czy poziomu sprawności, a instruktor wspiera początkujących.'
        },
        {
          statement: 'W tekście podano informację, że zajęcia jogi w parkach są w Polsce finansowane przez Ministerstwo Zdrowia.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie wspomniano o źródłach finansowania zajęć.'
        }
      ],
      openQuestion: {
        question: 'W jaki sposób naturalne otoczenie parku wpływa na uczestników zajęć według tekstu?',
        sampleAnswer:
          'Otoczenie zieleni, słońca i kwiatów działa kojąco na układ nerwowy uczestników.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Liczebniki zbiorowe i formy przy grupach mieszanych:\n' +
        '• Коли в групі є жінки, чоловіки й діти: pięć osób ćwiczy (дієслово в однині середнього роду), wszyscy uczestnicy.\n\n' +
        '2) Przyimki miejsca i kierunku oraz rekcja czasownika pomagać:\n' +
        '• Miejsce (Miejscownik): ćwiczyć na trawniku, spacerować w parku. Kierunek (Biernik): wejść na trawnik, przyjść do parku.\n' +
        '• pomagać + Celownik: pomagać chłopcu / dziecku (допомагати хлопцю / дитині).',
      step2a: {
        fillExercises: [
          {
            prompt: 'Regularny ruch poprawia ogólną (SPRAWNY → rzeczownik) ___________ fizyczną.',
            answers: ['sprawność']
          },
          {
            prompt: 'Instruktorka pomaga (CHŁOPIEC → Celownik) ___________ w prawidłowym ułożeniu rąk.',
            answers: ['chłopcu']
          },
          {
            prompt: 'Ćwiczenia na świeżym powietrzu mają działanie (KOIĆ → imiesłów przymiotnikowy czynny) ___________.',
            answers: ['kojące']
          },
          {
            prompt: 'Wspólny trening sprzyja (INTEGROWAĆ → rzeczownik odczasownikowy) ___________ różnych pokoleń.',
            answers: ['integracji']
          }
        ],
        clozeExercises: [
          {
            before: '',
            options: ['Nie ulega wątpliwości, że', 'Mimo to', 'Gdyby'],
            answer: 'Nie ulega wątpliwości, że',
            after: 'aktywność fizyczna na świeżym powietrzu przynosi wiele korzyści.'
          },
          {
            before: '',
            options: ['Przede wszystkim', 'W rezultacie', 'Natomiast'],
            answer: 'Przede wszystkim',
            after: 'poprawia kondycję oraz pozwala dotlenić organizm.'
          },
          {
            before: '',
            options: ['Ponadto', 'Aczkolwiek', 'Zamiast'],
            answer: 'Ponadto',
            after: 'wspólne zajęcia w grupie budują poczucie wspólnoty.'
          },
          {
            before: '',
            options: ['Podsumowując', 'Ponieważ', 'Dopóki'],
            answer: 'Podsumowując',
            after: ', parkowe treningi to świetny sposób na połączenie zdrowia z integracją.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Ludzie w różnym wieku ćwiczą razem na trawie w parku, a trenerka pomaga chłopcu.',
            options: [
              'Różni ludzie robią ćwiczenia na trawie, a instruktorka poprawia chłopca.',
              'Osoby w różnym wieku wspólnie wykonują ćwiczenia równoważne na parkowym trawniku, a instruktorka koryguje postawę chłopca.',
              'Dzieci i starsi robią razem gimnastykę na trawie, a pani im pomaga.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Chodzenie po parku i ruszanie się jest bardzo dobre dla zdrowia i głowy.',
            options: [
              'Spacerowanie i ruch są dobre dla ciała i dla głowy.',
              'Regularna aktywność fizyczna na łonie natury korzystnie wpływa zarówno na sprawność fizyczną, jak i na równowagę psychiczną.',
              'Dobrze jest się ruszać na powietrzu, bo to pomaga zdrowiu i nerwom.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Grupa', isError: false },
            {
              text: 'pięć osób ćwiczy',
              isError: true,
              options: ['pięciu osób ćwiczy', 'pięć osób ćwiczą', 'pięcioro osób ćwiczy'],
              correct: 'pięciu osób ćwiczy',
              explanation: 'Після слова „grupa” вимагається родовий відмінок: „grupa pięciu osób ćwiczy”.'
            },
            { text: 'na słonecznym trawniku, podczas gdy instruktorka pomaga chłopcu utrzymać równowagę. W tle', isError: false },
            {
              text: 'widać altankę oraz',
              isError: true,
              options: ['widać altankę i', 'widać altankę, oraz', 'widać altanka i'],
              correct: 'widać altankę i',
              explanation: 'У природній польській мові при поєднанні двох іменників уживаємо „i” замість „oraz”.'
            },
            { text: 'spacerowiczów, a wokół rosną kolorowe kwiaty. Taki trening jest niezwykle pożyteczny i', isError: false },
            {
              text: 'nie uciążliwy',
              isError: true,
              options: ['nieuciążliwy', 'nie-uciążliwy', 'nieuciążliwym'],
              correct: 'nieuciążliwy',
              explanation: 'Частка „nie” з прикметниками у звичайному ступені пишеться разом: „nieuciążliwy”.'
            },
            { text: 'dla uczestników.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Pierwszy plan',
          options: [
            'Na pierwszym planie na trawniku pięć osób w różnym wieku — starszy mężczyzna, dziewczynka z warkoczami, starsza kobieta oraz chłopiec — wykonuje pozycję z rozłożonymi ramionami, a uśmiechnięta instruktorka podchodzi do chłopca.',
            'Na pierwszym planie turyści oglądają zabytkowe kamienice na rynku.',
            'W centrum kadru widzimy robotnika sprawdzającego grzejnik przy oknie.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Uczestnicy siedzą przy okrągłym stole z laptopami i notatnikami.',
            'Ćwiczący utrzymują równowagę z ramionami wyciągniętymi na boki, instruktorka pomaga chłopcu ułożyć ręce, a na dole po prawej stronie wśród kwiatów siedzi mały opos z opaską na głowie.',
            'Kobieta wskazuje na wykresy bezpieczeństwa na monitorze komputera.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'W tle widać sznur samochodów w korku oraz czarny dym z rury wydechowej.',
            'Za postaciami widać wysokie regały biblioteczne i kącik wypoczynkowy.',
            'W tle widoczne są drzewa, parkowa altanka, ławka, spacerujące osoby oraz zabudowa w ciepłym świetle, co tworzy pogodną i sprzyjającą rekreacji atmosferę.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst B2',
          options: [
            'Uważam, że ilustracja świetnie pokazuje, jak aktywność na świeżym powietrzu łączy pokolenia i zachęca do dbania o zdrowie w przyjaznym otoczeniu.',
            'Moim zdaniem uczestnicy są zmęczeni upałem i chcą natychmiast przerwać zajęcia.',
            'Sądzę, że park jest zamknięty dla mieszkańców z powodu remontu alejek.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Uczestnicy zajęć w różnym wieku ćwiczą razem',
          options: ['na słonecznym trawniku', 'na drewnianej ławce', 'w sali gimnastycznej'],
          answer: 'na słonecznym trawniku',
          after: 'w parku.'
        },
        {
          before: 'Pięć osób utrzymuje równowagę, stojąc',
          options: ['na jednej nodze', 'na murku', 'na schodach'],
          answer: 'na jednej nodze',
          after: 'w pozycji wojownika.'
        },
        {
          before: 'Ćwiczący mają szeroko rozłożone',
          options: ['na boki', 'do tyłu', 'w dół'],
          answer: 'na boki',
          after: 'ramiona.'
        },
        {
          before: '',
          options: ['Po prawej stronie', 'W głębi lasu', 'Za altanką'],
          answer: 'Po prawej stronie',
          after: 'podchodzi uśmiechnięta instruktorka i pomaga chłopcu ułożyć ręce.'
        },
        {
          before: 'Na trawie na dole',
          options: ['wśród kwiatów', 'pod ławką', 'na ścieżce'],
          answer: 'wśród kwiatów',
          after: 'siedzi mały opos z opaską na głowie.'
        },
        {
          before: '',
          options: ['W tle', 'Na pierwszym planie', 'Obok instruktorki'],
          answer: 'W tle',
          after: 'widać parkową altankę, ścieżki oraz spacerujących ludzi.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Co na ilustracji wskazuje na to, że w zajęciach biorą udział osoby w różnym wieku oraz że ćwiczenia odbywają się w pogodnej atmosferze? Uzasadnij swoją odpowiedź.',
          cliche: 'Widać zarówno dzieci (dziewczynkę i chłopca), jak i osoby starsze, wszyscy są uśmiechnięci i skupieni, a całość rozgrywa się w słonecznym parku pełnym kwiatów.'
        },
        {
          question: 'Czy bezpłatne zajęcia sportowe i rekreacyjne organizowane w parkach miejskich skutecznie zachęcają mieszkańców do regularnego ruchu? Przedstaw swoje stanowisko.',
          cliche: 'Moim zdaniem otwarte zajęcia w parkach są bardzo skuteczne, ponieważ eliminują barierę finansową i pozwalają ćwiczyć w przyjaznej, sąsiedzkiej atmosferze.'
        }
      ]
    }
  }
);
