window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_B2_21',
    course: 'pl-b2',
    pakiet: 8,
    clusterIndex: 21,
    title: 'Klaster 21: Automatyzacja usług, robotyka miejska i odbiór przesyłek',
    subtitle: 'Автоматизація послуг, міська робототехніка та отримання посилок',
    duration: '30–40 хв',
    media: './media/b2_delivery_robot_qr_street.jpg',
    module1: {
      vocab: [
        {
          term: 'dostawa autonomiczna / robot kurierski',
          translation: 'автономна доставка / робот-кур\'єр',
          example: 'przetestować dostawę autonomiczną na osiedlu'
        },
        {
          term: 'automatyzacja usług',
          translation: 'автоматизація послуг',
          example: 'przyspieszyć automatyzację usług miejskich'
        },
        {
          term: 'weryfikacja kodem QR',
          translation: 'підтвердження / перевірка за QR-кодом',
          example: 'odblokować schowek za pomocą kodu QR'
        },
        {
          term: 'logistyka ostatniej mili',
          translation: 'логістика останньої милі',
          example: 'usprawnić logistykę ostatniej mili w mieście'
        },
        {
          term: 'przestrzeń piesza / chodnik',
          translation: 'пішохідний простір / тротуар',
          example: 'dzielić przestrzeń pieszą z urządzeniami autonomicznymi'
        },
        {
          term: 'wygoda i oszczędność czasu',
          translation: 'зручність та економія часу',
          example: 'zapewnić wygodę i oszczędność czasu odbiorcom'
        },
        {
          term: 'bezpieczeństwo w ruchu pieszym',
          translation: 'безпека пішохідного руху',
          example: 'dbać o bezpieczeństwo w ruchu pieszym'
        },
        {
          term: 'innowacje w codzienności',
          translation: 'інновації в повсякденності',
          example: 'wdrażać innowacje w codziennych czynnościach'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Automatyzacja procesów logistycznych coraz śmielej wkracza w przestrzeń mieszkalną, zmieniając sposób, w jaki mieszkańcy miast odbierają zakupy oraz przesyłki. Autonomiczne roboty dostawcze poruszające się po chodnikach i osiedlowych uliczkach pozwalają realizować tzw. dostawy ostatniej mili bez udziału tradycyjnego kuriera. Odbiorca, korzystając ze smartfona oraz kodu QR, może zdalnie lub na miejscu otworzyć klapę urządzenia i odebrać paczkę w dogodnym dla siebie momencie. Zwolennicy takich rozwiązań wskazują na elastyczność godzin odbioru, odciążenie sieci kurierskich w okresach szczytu oraz mniejszy ruch samochodów dostawczych na osiedlach. Jednocześnie eksperci ds. urbanistyki przypominają, że roboty poruszające się po wspólnych ciągach pieszych muszą być zaprojektowane tak, aby nie utrudniały przejścia seniorom, osobom z wózkami czy spacerującym z psami. Kluczem do sukcesu pozostaje połączenie niezawodnej technologii z kulturą współdzielenia przestrzeni miejskiej.”',
      questions: [
        {
          statement: 'Według tekstu autonomiczne roboty dostawcze pozwalają odbierać przesyłki bez konieczności dopasowywania się do sztywnego harmonogramu kuriera.',
          correctIndex: 0,
          explanation: 'Prawda — odbiorca może otworzyć klapę urządzenia i odebrać paczkę w dogodnym dla siebie momencie.'
        },
        {
          statement: 'Autor tekstu twierdzi, że wprowadzenie robotów kurierskich na chodniki całkowicie eliminuje potrzebę dbania o wygodę pieszych.',
          correctIndex: 1,
          explanation: 'Fałsz — roboty muszą być zaprojektowane tak, aby nie utrudniały przejścia seniorom, osobom z wózkami czy spacerującym z psami.'
        },
        {
          statement: 'W tekście podano informację, że opłata za korzystanie z robota dostawczego w Polsce wynosi dokładnie pięć złotych.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie ma mowy o opłatach za dostawę.'
        }
      ],
      openQuestion: {
        question: 'Na jakie grupy użytkowników wspólnej przestrzeni pieszej zwrócono uwagę w tekście w kontekście poruszania się robotów?',
        sampleAnswer:
          'Zwrócono uwagę na seniorów, osoby z wózkami oraz osoby spacerujące z psami.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Konstrukcje z przyimkami za pomocą / dzięki + Dopełniacz / Celownik:\n' +
        '• za pomocą + Dopełniacz: otworzyć schowek za pomocą kodu QR.\n' +
        '• dzięki + Celownik: odebrać paczkę szybko dzięki aplikacji.\n\n' +
        '2) Czasowniki oznaczające pochylanie się, trzymanie i otwieranie:\n' +
        '• otwierać / otworzyć + Biernik: otworzyć klapę / schowek.\n' +
        '• pochylać się nad + Narzędnik: pochylać się nad robotem.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Odbiorczyni potwierdza odbiór przesyłki za pomocą kodu QR na (SMARTFON → Miejscownik) ___________.',
            answers: ['smartfonie']
          },
          {
            prompt: 'Wzrost popularności takich urządzeń wynika z postępującej (AUTOMATYZOWAĆ → rzeczownik) ___________ usług.',
            answers: ['automatyzacji']
          },
          {
            prompt: 'Klapa robota jest (OTWORZYĆ → imiesłów przymiotnikowy bierny, r.ż.) ___________ i w środku widać paczkę.',
            answers: ['otwarta']
          },
          {
            prompt: 'Kierowcy i piesi powinni zachowywać szczególną (OSTROŻNY → rzeczownik) ___________ na wspólnych ciągach.',
            answers: ['ostrożność']
          }
        ],
        clozeExercises: [
          {
            before: '',
            options: ['Jak widać na ilustracji', 'W przeciwieństwie do', 'Gdyby'],
            answer: 'Jak widać na ilustracji',
            after: ', kobieta pochyla się nad autonomicznym robotem dostawczym i korzysta ze smartfonów.'
          },
          {
            before: '',
            options: ['Z jednej strony', 'Mimo to', 'Ponieważ'],
            answer: 'Z jednej strony',
            after: 'takie rozwiązania zwiększają wygodę odbioru przesyłek,'
          },
          {
            before: '',
            options: ['z drugiej jednak strony', 'w rezultacie', 'gdyż'],
            answer: 'z drugiej jednak strony',
            after: 'wymagają bezpiecznego współistnienia z pieszymi na chodniku.'
          },
          {
            before: '',
            options: ['Podsumowując', 'Zamiast tego', 'Aczkolwiek'],
            answer: 'Podsumowując',
            after: ', nowoczesne technologie w logistyce mogą ułatwiać codzienność, jeśli są dobrze dopasowane do otoczenia.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Kobieta kuca przy robocie z paczką, patrzy w telefony z kodem QR, a z tyłu idzie starsza osoba z pieskiem.',
            options: [
              'Kobieta pochyla się nad robotem, trzyma dwa telefony, a z tyłu idzie ktoś z psem.',
              'Kobieta pochyla się nad otwartym robotem dostawczym, posługując się smartfonami z kodami QR, podczas gdy w tle idzie starsza osoba z psem na smyczy.',
              'Pani schyla się nad małym wózkiem z napisem i trzyma dwa telefony, a ktoś idzie z pieskiem.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Roboty dowożące paczki oszczędzają czas i nie trzeba czekać na kuriera w domu.',
            options: [
              'Roboty dostarczają paczki i oszczędzają czas, bo nie trzeba czekać na kuriera.',
              'Autonomiczne urządzenia dostawcze zwiększają elastyczność odbioru przesyłek oraz pozwalają lepiej planować czas.',
              'Taki robot przywozi paczkę i można ją odebrać, kiedy pasuje.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Kobieta pochyla się nad robotem dostawczym i trzyma dwa smartfony, ponieważ chce odebrać paczkę z otwartego luku. Na chodniku po prawej stronie idzie starsza osoba z psem,', isError: false },
            {
              text: 'ktury idzie na smyczy',
              isError: true,
              options: ['który prowadzi na smyczy', 'który idzie na smyczy', 'ktura idzie na smyczy'],
              correct: 'który idzie na smyczy',
              explanation: 'У відносному займеннику „który” завжди пишеться „ó”.'
            },
            { text: '. Takie rozwiązanie wydaje się bardzo wygodne i', isError: false },
            {
              text: 'nie skomplikowane',
              isError: true,
              options: ['nieskomplikowane', 'nie-skomplikowane', 'nieskomplikowanym'],
              correct: 'nieskomplikowane',
              explanation: 'Частка „nie” з прикметниками у звичайному ступені пишеться разом: „nieskomplikowane”.'
            },
            { text: 'w codziennym', isError: false },
            {
              text: 'uzytkowaniu',
              isError: true,
              options: ['użytkowaniu', 'użydkowaniu', 'użytkowanie'],
              correct: 'użytkowaniu',
              explanation: 'Орфографічна помилка: пишеться „ż” („użytkowaniu”).'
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
            'Na pierwszym planie na wyłożonej kostką uliczce kobieta w oliwkowej marynarce, jasnej koszuli i ciemnych spodniach pochyla się nad otwartym autonomicznym robotem dostawczym z logo oposa i napisem «Possum Delivery Co.».',
            'Na pierwszym planie w biurze analitycy omawiają wykresy na monitorze.',
            'W centrum kadru widzimy pacjenta rozmawiającego z lekarką w gabinecie.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Kobieta wkłada wypieki do papierowej torby na wyspie kuchennej.',
            'Kobieta trzyma dwa smartfony z kodami QR, klapa robota jest uniesiona i widać w niej paczkę, a po prawej stronie w głębi idzie starsza osoba we wzorzystym płaszczu z małym psem na smyczy.',
            'Mężczyzna w garniturze idzie po bruku przed ceglanym kościołem.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'Za postaciami widać szafę serwerową z kolorowymi kablami.',
            'W tle rozciągają się zaśnieżone szczyty górskie o zmierzchu.',
            'Wzdłuż uliczki stoją kamienice, donice z roślinami i krzewami oraz idą dwie postacie w oddali, co nadaje scenie spokojny, osiedlowy charakter połączony z nowoczesną technologią.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst B2',
          options: [
            'Moim zdaniem ilustracja dobrze pokazuje, jak automatyzacja dostaw wpisuje się w codzienne życie mieszkańców i ułatwia odbiór przesyłek.',
            'Uważam, że robot zepsuł się na środku drogi i blokuje ruch tramwajowy.',
            'Sądzę, że kobieta próbuje otworzyć urządzenie bez uprawnień.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Kobieta w oliwkowej marynarce stoi',
          options: ['na wyłożonej kostką uliczce', 'na leśnej polanie', 'na peronie kolejowym'],
          answer: 'na wyłożonej kostką uliczce',
          after: 'wśród kamienic.'
        },
        {
          before: 'Bohaterka pochyla się',
          options: ['nad robotem', 'nad stołem', 'nad koszem'],
          answer: 'nad robotem',
          after: 'dostawczym na sześciu kołach.'
        },
        {
          before: 'Kobieta trzyma',
          options: ['w dłoniach', 'w kieszeni', 'pod pachą'],
          answer: 'w dłoniach',
          after: 'dwa smartfony z widocznymi kodami QR.'
        },
        {
          before: '',
          options: ['We wnętrzu luku', 'Na dachu', 'Pod kołami'],
          answer: 'We wnętrzu luku',
          after: 'otwartego urządzenia widać zapakowaną przesyłkę.'
        },
        {
          before: '',
          options: ['Po prawej stronie', 'Na środku jezdni', 'Za robotem'],
          answer: 'Po prawej stronie',
          after: 'na chodniku idzie starsza osoba we wzorzystym płaszczu.'
        },
        {
          before: 'Senior prowadzi małego psa',
          options: ['na smyczy', 'na rękach', 'w koszyku'],
          answer: 'na smyczy',
          after: '.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jakie detale na ilustracji wskazują na to, że scena łączy nowoczesną technologię dostaw z codziennym życiem na osiedlowej ulicy? Uzasadnij swoją odpowiedź.',
          cliche: 'Wskazują na to autonomiczny robot na sześciu kołach i kody QR na smartfonach zestawione z kamienicami, donicami z roślinami oraz seniorem spacerującym z psem.'
        },
        {
          question: 'Czy roboty dostawcze na chodnikach i ulicach osiedlowych to rozwiązanie w pełni bezpieczne i praktyczne, czy budzi ono pewne zastrzeżenia? Przedstaw swoje stanowisko.',
          cliche: 'Z jednej strony roboty ułatwiają odbiór przesyłek o dowolnej porze, z drugiej zaś wymagają jasnych przepisów, aby nie ograniczać przestrzeni pieszym i seniorom.'
        }
      ]
    }
  },
  {
    id: 'LESSON_B2_22',
    course: 'pl-b2',
    pakiet: 8,
    clusterIndex: 22,
    title: 'Klaster 22: Bezpieczeństwo informacji, ochrona danych i analiza systemowa',
    subtitle: 'Безпека інформації, захист даних та системний аналіз',
    duration: '30–40 хв',
    media: './media/b2_cybersecurity_office_data_analysis.jpg',
    module1: {
      vocab: [
        {
          term: 'bezpieczeństwo danych / informacji',
          translation: 'безпека даних / інформації',
          example: 'dbać o bezpieczeństwo danych firmowych'
        },
        {
          term: 'architektura sieciowa / schemat połączeń',
          translation: 'мережева архітектура / схема з\'єднань',
          example: 'przeanalizować architekturę sieciową systemu'
        },
        {
          term: 'ochrona przed zagrożeniami',
          translation: 'захист від загроз',
          example: 'wzmocnić ochronę przed zagrożeniami cyfrowymi'
        },
        {
          term: 'kontrola dostępu',
          translation: 'контроль доступу',
          example: 'ograniczyć dostęp do wrażliwych zasobów'
        },
        {
          term: 'analiza wskaźników',
          translation: 'аналіз показників',
          example: 'interpretować kluczowe wskaźniki na wykresach'
        },
        {
          term: 'podatność systemu',
          translation: 'вразливість системи',
          example: 'wykryć podatność systemu na zakłócenia'
        },
        {
          term: 'procedury bezpieczeństwa',
          translation: 'процедури безпеки',
          example: 'wdrażać rygorystyczne procedury bezpieczeństwa'
        },
        {
          term: 'poufność informacji',
          translation: 'конфіденційність інформації',
          example: 'gwarantować poufność informacji'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Wraz ze wzrostem liczby systemów informatycznych oraz zdalnego przetwarzania informacji ochrona danych staje się jednym z kluczowych elementów odpowiedzialnego zarządzania. Specjaliści analizujący strukturę sieci oraz przepływ danych nie ograniczają się do reagowania na incydenty, lecz regularnie oceniają stabilność połączeń, monitorują wskaźniki wydajności i wskazują obszary wymagające wzmocnienia. Czytelna wizualizacja powiązań między poszczególnymi węzłami sieci oraz nadzór nad infrastrukturą serwerową pozwalają szybciej dostrzec nieprawidłowości i zapobiec potencjalnym naruszeniom. Eksperci zwracają uwagę, że skuteczne zabezpieczenie informacji wymaga współpracy analityków, administratorów infrastruktury oraz wszystkich użytkowników końcowych. Dopiero połączenie odpowiednich rozwiązań technicznych z właściwymi nawykami pozwala utrzymać wysoki poziom bezpieczeństwa w środowisku cyfrowym.”',
      questions: [
        {
          statement: 'Według tekstu specjaliści zajmujący się ochroną danych monitorują wskaźniki i analizują strukturę sieci, aby zapobiegać problemom, a nie tylko reagować na incydenty.',
          correctIndex: 0,
          explanation: 'Prawda — specjaliści nie ograniczają się do reagowania na incydenty, lecz monitorują wskaźniki i zapobiegają naruszeniom.'
        },
        {
          statement: 'Autor tekstu uważa, że rozwiązania techniczne wystarczą w pełni, a zachowania użytkowników nie mają znaczenia dla bezpieczeństwa informacji.',
          correctIndex: 1,
          explanation: 'Fałsz — dopiero połączenie rozwiązań technicznych z właściwymi nawykami użytkowników zapewnia wysoki poziom bezpieczeństwa.'
        },
        {
          statement: 'W tekście podano informację, że biuro przedstawione na ilustracji znajduje się na dziesiątym piętrze wieżowca w centrum miasta.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie podano piętra ani lokalizacji biura.'
        }
      ],
      openQuestion: {
        question: 'Dlaczego wizualizacja powiązań w sieci oraz nadzór nad infrastrukturą są przydatne według tekstu?',
        sampleAnswer:
          'Pozwalają one szybciej dostrzec nieprawidłowości oraz zapobiec potencjalnym naruszeniom bezpieczeństwa informacji.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Czasowniki oznaczające wskazywanie, analizowanie i zabezpieczanie:\n' +
        '• zapobiegać + Celownik: zapobiegać naruszeniom / awariom.\n' +
        '• chronić + Biernik: chronić dane.\n' +
        '• wskazywać na + Biernik: wskazywać na schemat połączeń.\n\n' +
        '2) Rzeczowniki i przymiotniki z sufiksami -stwo / -ość / -enie:\n' +
        '• bezpieczny → bezpieczeństwo, poufny → poufność, połączyć → połączenie.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Kobieta wskazuje na schemat z ikoną (TARCZA → Dopełniacz) ___________ na dużym monitorze.',
            answers: ['tarczy']
          },
          {
            prompt: 'Specjaliści dążą do zwiększenia (BEZPIECZNY → rzeczownik) ___________ przetwarzanych informacji.',
            answers: ['bezpieczeństwa']
          },
          {
            prompt: 'Na biurku leży (OTWORZYĆ → imiesłów przymiotnikowy bierny, r.m.) ___________ srebrny laptop oraz notatnik.',
            answers: ['otwarty']
          },
          {
            prompt: 'Wspólna analiza sprzyja lepszemu (ZROZUMIEĆ → rzeczownik odczasownikowy) ___________ zależności w systemie.',
            answers: ['zrozumieniu']
          }
        ],
        clozeExercises: [
          {
            before: '',
            options: ['Jak widać na ilustracji', 'W przeciwieństwie do', 'Gdyby'],
            answer: 'Jak widać na ilustracji',
            after: ', dwie osoby przy biurku analizują dane i schemat na monitorze.'
          },
          {
            before: '',
            options: ['Z jednej strony', 'Mimo to', 'Ponieważ'],
            answer: 'Z jednej strony',
            after: 'na ekranie widać wykresy i ikonę tarczy,'
          },
          {
            before: '',
            options: ['z drugiej zaś strony', 'w rezultacie', 'gdyż'],
            answer: 'z drugiej zaś strony',
            after: 'w tle znajduje się szafa serwerowa i widok na miasto.'
          },
          {
            before: '',
            options: ['Podsumowując', 'Zamiast tego', 'Aczkolwiek'],
            answer: 'Podsumowując',
            after: ', scena oddaje skupiony, specjalistyczny charakter pracy nad bezpieczeństwem systemów.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Kobieta pokazuje palcem na wykresy i tarczę na ekranie, a facet w okularach trzyma myszkę i patrzy.',
            options: [
              'Kobieta wskazuje na monitor z wykresami, a mężczyzna w okularach trzyma dłoń na myszce.',
              'Specjalistka wskazuje na wykresy oraz schemat z ikoną tarczy na monitorze, podczas gdy mężczyzna w okularach obsługuje myszkę komputerową.',
              'Pani pokazuje na ekran, gdzie są wykresy, a facet siedzi z myszką i patrzy.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Trzeba pilnować danych i sprawdzać systemy, żeby nie było wycieków.',
            options: [
              'Trzeba chronić dane i kontrolować systemy, żeby nie doszło do wycieku.',
              'Regularna analiza systemów oraz przestrzeganie procedur ochronnych pozwalają ograniczyć ryzyko naruszenia danych.',
              'Dobrze jest zabezpieczać dane i sprawdzać komputery, żeby wszystko działało.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Kobieta wskazuje na schemat na monitorze, ponieważ omawia strukturę połączeń z mężczyzną w okularach. Na biurku', isError: false },
            {
              text: 'leży notatnik oraz',
              isError: true,
              options: ['leży notatnik i', 'leży notatnik, oraz', 'leżą notatnik oraz'],
              correct: 'leży notatnik i',
              explanation: 'У простому переліку двох предметів природнішим є сполучник „i” замість „oraz”.'
            },
            { text: 'długopis, a w tle widać szafę serwerową,', isError: false },
            {
              text: 'ktura',
              isError: true,
              options: ['która', 'który', 'którą'],
              correct: 'która',
              explanation: 'У відносному займеннику „który / która” завжди пишеться „ó”.'
            },
            { text: 'stoi za szklaną ścianą. Taki audyt jest bardzo ważny i', isError: false },
            {
              text: 'nie łatwy',
              isError: true,
              options: ['niełatwy', 'nie-łatwy', 'niełatwym'],
              correct: 'niełatwy',
              explanation: 'Частка „nie” з прикметниками у звичайному ступені пишеться разом: „niełatwy”.'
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
            'Na pierwszym planie w biurze przy drewnianym biurku siedzą kobieta wskazująca prawą ręką na monitor oraz mężczyzna w okularach i beżowym swetrze trzymający dłoń na myszce komputerowej.',
            'Na pierwszym planie rodzina siedzi na wzorzystym kocu piknikowym w parku.',
            'W centrum kadru widzimy pacjenta rozmawiającego z lekarką w gabinecie.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Kobieta wkłada wypieki do papierowej torby na wyspie kuchennej.',
            'Na ekranie monitora widać wykresy, schemat z ikoną tarczy i wskaźniki, a na biurku leżą otwarty srebrny laptop, otwarty notes z długopisem, smartfon oraz kubek.',
            'Mężczyzna klęczy na brukowanym tarasie i trzyma pudełeczko z pierścionkiem.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'Za postaciami widać wysokie drewniane regały z książkami i fotele.',
            'W tle rozciągają się zaśnieżone szczyty górskie o zmierzchu.',
            'W tle za szklaną ścianą stoi szafa serwerowa z kablami i kontrolkami, a za oknem widać wieżowce, co nadaje scenie profesjonalny, roboczy charakter.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst B2',
          options: [
            'Moim zdaniem ilustracja dobrze oddaje codzienną pracę specjalistów, którzy analizują strukturę systemów i dbają o ich ochronę.',
            'Uważam, że pracownicy są znudzeni i przerywają pracę przy komputerze.',
            'Sądzę, że w biurze wystąpiła awaria zasilania i ekrany są wyłączone.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Dwoje specjalistów IT pracuje razem',
          options: ['przy drewnianym biurku', 'na drewnianej ławce', 'na kocu piknikowym'],
          answer: 'przy drewnianym biurku',
          after: 'w nowoczesnym biurze.'
        },
        {
          before: 'Kobieta wskazuje',
          options: ['prawą ręką', 'lewą stopą', 'otwartym notesem'],
          answer: 'prawą ręką',
          after: 'na duży monitor z ikoną tarczy.'
        },
        {
          before: 'Mężczyzna w okularach trzyma dłoń',
          options: ['na myszce komputerowej', 'na kubku z kawą', 'na parapecie'],
          answer: 'na myszce komputerowej',
          after: 'i analizuje dane.'
        },
        {
          before: '',
          options: ['Na blacie', 'Pod biurkiem', 'W szafie serwerowej'],
          answer: 'Na blacie',
          after: 'leżą otwarty srebrny laptop, notes, długopis i smartfon.'
        },
        {
          before: 'W tle',
          options: ['za szklaną ścianą', 'przed biurkiem', 'na suficie'],
          answer: 'za szklaną ścianą',
          after: 'stoi szafa serwerowa z kolorowymi kablami.'
        },
        {
          before: '',
          options: ['Za oknem', 'Na ekranie', 'Na podłodze'],
          answer: 'Za oknem',
          after: 'rozciąga się panorama miasta z wysokimi wieżowcami.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jakie elementy na ekranie, biurku oraz w tle wskazują na to, że rozmowa dotyczy analizy danych i infrastruktury? Uzasadnij swoją odpowiedź.',
          cliche: 'Wskazują na to wykresy słupkowe i kołowe, schemat sieciowy z ikoną tarczy na monitorze oraz szafa serwerowa widoczna za szklaną ścianą w tle.'
        },
        {
          question: 'Czy w pracy zespołowej nad systemami i bezpieczeństwem informacji skuteczniejsza jest wspólna praca przy jednym stanowisku, czy podział zadań na odległość? Przedstaw swoje stanowisko.',
          cliche: 'Moim zdaniem oba modele się uzupełniają: wspólna analiza przy jednym ekranie przyspiesza rozwiązywanie złożonych problemów, a praca zdalna sprzyja skupieniu.'
        }
      ]
    }
  },
  {
    id: 'LESSON_B2_23',
    course: 'pl-b2',
    pakiet: 8,
    clusterIndex: 23,
    title: 'Klaster 23: Projektowanie interfejsów, współpraca zespołowa i proces twórczy',
    subtitle: 'Проєктування інтерфейсів, командна співпраця та творчий процес',
    duration: '30–40 хв',
    media: './media/b2_coworking_design_teamwork.jpg',
    module1: {
      vocab: [
        {
          term: 'projektowanie interfejsu / makieta',
          translation: 'проєктування інтерфейсу / макет',
          example: 'opracować przejrzysty układ makiety'
        },
        {
          term: 'ergonomia i użyteczność',
          translation: 'ергономіка та зручність використання',
          example: 'dbać o wysoką użyteczność ekranów'
        },
        {
          term: 'spójność wizualna',
          translation: 'візуальна узгодженість',
          example: 'zachować spójność wizualną całego projektu'
        },
        {
          term: 'iteracyjny proces projektowy',
          translation: 'ітераційний процес проєктування',
          example: 'dopracowywać projekt w kolejnych iteracjach'
        },
        {
          term: 'wymiana uwag w zespole',
          translation: 'обмін зауваженнями в команді',
          example: 'prowadzić konstruktywną wymianę uwag w zespole'
        },
        {
          term: 'prototypowanie / układ elementów',
          translation: 'прототипування / компонування елементів',
          example: 'testować układ elementów na ekranie'
        },
        {
          term: 'dopracowanie szczegółów',
          translation: 'доопрацювання деталей',
          example: 'zwracać uwagę na dopracowanie szczegółów'
        },
        {
          term: 'środowisko pracy twórczej',
          translation: 'середовище творчої праці',
          example: 'tworzyć sprzyjające środowisko pracy twórczej'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Praca nad nowoczesnymi aplikacjami i serwisami cyfrowymi rzadko przebiega w izolacji — zazwyczaj opiera się na ścisłej współpracy osób odpowiedzialnych za strukturę układu, warstwę wizualną oraz logikę działania. Podczas omawiania makiet i układów ekranów zespół weryfikuje, czy rozmieszczenie przycisków, kart oraz pól tekstowych jest intuicyjne i czytelne dla użytkownika. Łączenie cyfrowych narzędzi projektowych z tradycyjnym notatnikiem pozwala szybko zapisywać pomysły, porównywać warianty oraz wychwytywać drobne niespójności, zanim projekt trafi do dalszego etapu realizacji. Specjaliści podkreślają, że otwarta, rzeczowa dyskusja przy jednym stanowisku ułatwia wypracowanie spójnych decyzji i skraca czas wprowadzania poprawek. Dzięki temu końcowy produkt staje się bardziej przyjazny w codziennym użytkowaniu i odpowiada realnym potrzebom odbiorców.”',
      questions: [
        {
          statement: 'Według tekstu łączenie cyfrowych narzędzi projektowych z tradycyjnym notatnikiem pomaga szybko notować pomysły i zauważać niespójności.',
          correctIndex: 0,
          explanation: 'Prawda — łączenie narzędzi cyfrowych z tradycyjnym notatnikiem pozwala szybko zapisywać pomysły i wychwytywać niespójności.'
        },
        {
          statement: 'Autor tekstu uważa, że podczas pracy nad układem ekranów zespół nie powinien weryfikować czytelności elementów dla użytkownika.',
          correctIndex: 1,
          explanation: 'Fałsz — zespół weryfikuje, czy rozmieszczenie elementów jest intuicyjne i czytelne dla użytkownika.'
        },
        {
          statement: 'W tekście podano informację, że zespół na ilustracji pracuje nad aplikacją przeznaczoną wyłącznie dla księgowych.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie ma mowy o aplikacji dla księgowych.'
        }
      ],
      openQuestion: {
        question: 'Jakie korzyści przynosi otwarta, rzeczowa dyskusja w zespole projektowym według tekstu?',
        sampleAnswer:
          'Ułatwia ona wypracowanie spójnych decyzji oraz skraca czas wprowadzania poprawek.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Przyimki miejsca i położenia (przy stole, przed monitorem, na półce, w notatniku):\n' +
        '• przy + Miejscownik: siedzieć przy stole.\n' +
        '• przed + Narzędnik: siedzieć przed monitorem.\n\n' +
        '2) Stopniowanie przymiotników i przysłówków:\n' +
        '• czytelny → czytelniejszy / bardziej czytelny; wygodny → wygodniejszy.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Kobieta robi notatki w otwartym (NOTATNIK → Miejscownik) ___________, siedząc przy stole.',
            answers: ['notatniku']
          },
          {
            prompt: 'Zespół dba o (SPÓJNY → rzeczownik) ___________ wizualną projektowanych ekranów.',
            answers: ['spójność']
          },
          {
            prompt: 'Mężczyzna wskazuje na makietę i omawia (UKŁADAĆ → rzeczownik) ___________ elementów.',
            answers: ['układ']
          },
          {
            prompt: 'Projektanci starają się, aby interfejs był jak najbardziej (CZYTELNY → przymiotnik) ___________.',
            answers: ['czytelny', 'bardziej czytelny']
          }
        ],
        clozeExercises: [
          {
            before: '',
            options: ['Jak widać na ilustracji', 'W przeciwieństwie do', 'Gdyby'],
            answer: 'Jak widać na ilustracji',
            after: ', kobieta i mężczyzna omawiają projekt układu na monitorze, siedząc przy stole.'
          },
          {
            before: '',
            options: ['Z jednej strony', 'Mimo to', 'Ponieważ'],
            answer: 'Z jednej strony',
            after: 'kobieta notuje w zeszycie,'
          },
          {
            before: '',
            options: ['z drugiej zaś strony', 'w rezultacie', 'gdyż'],
            answer: 'z drugiej zaś strony',
            after: 'mężczyzna wskazuje na ekran i korzysta z tabletu.'
          },
          {
            before: '',
            options: ['Podsumowując', 'Zamiast tego', 'Aczkolwiek'],
            answer: 'Podsumowując',
            after: ', scena przedstawia zaangażowaną współpracę w jasnym, przyjaznym biurze.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Dziewczyna w okularach pisze coś w zeszycie, a facet w swetrze z logo pokazuje na ekran z układami i trzyma tablet.',
            options: [
              'Kobieta w okularach notuje w zeszycie, a mężczyzna w swetrze wskazuje na ekran i dotyka tabletu.',
              'Kobieta w okularach sporządza notatki w otwartym notatniku, podczas gdy mężczyzna w swetrze z logo wskazuje na ekran z makietami i obsługuje tablet.',
              'Pani pisze w notatniku, a pan w swetrze pokazuje palcem na ekran i ma tablet.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Dobrze omówić wygląd ekranów razem, żeby nie było pomyłek później.',
            options: [
              'Lepiej omówić wygląd ekranów razem, żeby później nie było błędów.',
              'Wspólne omówienie makiet na wczesnym etapie pozwala wychwycić ewentualne nieścisłości i usprawnić dalsze prace.',
              'Trzeba razem sprawdzić ekrany, żeby wszystko było dobrze zrobione.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Kobieta siedzi przy stole i pisze w notatniku, ponieważ omawia układ ekranów z mężczyzną w swetrze. Na półce regału wygląda mały opos,', isError: false },
            {
              text: 'ktury',
              isError: true,
              options: ['który', 'ktura', 'których'],
              correct: 'który',
              explanation: 'У відносному займеннику „który” завжди пишеться „ó”.'
            },
            { text: 'obserwuje pracę zespołu. Współpraca', isError: false },
            {
              text: 'przy tym projekcie',
              isError: true,
              options: ['nad tym projektem', 'przy tym projekcie,', 'do tego projektu'],
              correct: 'nad tym projektem',
              explanation: 'Стійка керувальна конструкція: „praca / współpraca nad projektem” (праця над проєктом).'
            },
            { text: 'jest bardzo owocna i', isError: false },
            {
              text: 'nie trudna',
              isError: true,
              options: ['nietrudna', 'nie-trudna', 'nietrudną'],
              correct: 'nietrudna',
              explanation: 'Частка „nie” з прикметниками у звичайному ступені пишеться разом: „nietrudna”.'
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
            'Na pierwszym planie przy drewnianym stole siedzą kobieta w okularach i oliwkowej haftowanej bluzce pisząca w notatniku oraz mężczyzna z brodą w szarym swetrze z naszywką z logo oposa wskazujący na ekran.',
            'Na pierwszym planie turyści oglądają zabytkowe kamienice na rynku.',
            'W centrum kadru widzimy pacjenta rozmawiającego z lekarką w gabinecie.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Kobieta pakuje warzywa i owoce do materiałowej torby przy straganie.',
            'Na monitorze widoczne są makiety z elementami układu, mężczyzna dotyka tabletu, na stole stoją trzy wzorzyste kubki, rysik, smartfon i mała roślina w doniczce, a na półce regału wygląda mały opos.',
            'Mężczyzna klęczy na brukowanym tarasie i trzyma pudełeczko z pierścionkiem.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'Za postaciami widać szafę serwerową z kolorowymi kablami.',
            'W tle rozciągają się zaśnieżone szczyty górskie o zmierzchu.',
            'W tle widoczne są duże okna, regały z książkami, rośliny, zegar na ścianie oraz inne osoby pracujące w biurze, co tworzy twórczą, skupioną atmosferę.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst B2',
          options: [
            'Moim zdaniem ilustracja dobrze oddaje wartość bezpośredniej współpracy w zespole przy omawianiu koncepcji i szczegółów projektu.',
            'Uważam, że projektanci są niezadowoleni z wyników i przerywają spotkanie.',
            'Sądzę, że biuro jest zamknięte i nikogo poza nimi nie ma w budynku.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Projektanci siedzą',
          options: ['przy drewnianym stole', 'na drewnianej ławce', 'na kocu'],
          answer: 'przy drewnianym stole',
          after: 'w jasnej przestrzeni coworkingowej.'
        },
        {
          before: 'Kobieta w okularach zapisuje uwagi długopisem',
          options: ['w otwartym notatniku', 'na tablicy', 'na kopercie'],
          answer: 'w otwartym notatniku',
          after: '.'
        },
        {
          before: 'Przed uczestnikami spotkania',
          options: ['na monitorze', 'na oknie', 'na ścianie'],
          answer: 'na monitorze',
          after: 'widoczne są makiety interfejsu.'
        },
        {
          before: 'Mężczyzna w swetrze wskazuje',
          options: ['lewą ręką', 'długopisem', 'linijką'],
          answer: 'lewą ręką',
          after: 'na układ elementów na ekranie.'
        },
        {
          before: '',
          options: ['Na stole', 'Pod biurkiem', 'Na parapecie'],
          answer: 'Na stole',
          after: 'stoją trzy wzorzyste kubki, rysik, smartfon i mała roślina.'
        },
        {
          before: 'W tle',
          options: ['na półce regału', 'na krześle', 'za oknem'],
          answer: 'na półce regału',
          after: 'wygląda mały opos obserwujący pracę zespołu.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jakie detale na stole, ekranie oraz w otoczeniu wskazują na to, że jest to praca zespołowa nad projektem interfejsu? Uzasadnij swoją odpowiedź.',
          cliche: 'Wskazują na to makiety układu na monitorze, tablet z rysikiem, otwarty notatnik, a także zaangażowana wymiana zdań między obojgiem projektantów.'
        },
        {
          question: 'Czy w pracy projektowej bardziej liczy się szybkość tworzenia kolejnych wersji, czy staranne dopracowanie każdego detalu na etapie koncepcji? Przedstaw swoje stanowisko.',
          cliche: 'Moim zdaniem na etapie koncepcji warto szybko testować prototypy, jednak przed finalnym wdrożeniem kluczowe jest dopracowanie detali i wygody użytkownika.'
        }
      ]
    }
  }
);
