window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_B2_24',
    course: 'pl-b2',
    pakiet: 9,
    clusterIndex: 24,
    title: 'Klaster 24: Nowoczesne technologie w edukacji i wizualizacja wiedzy',
    subtitle: 'Сучасні технології в освіті та візуалізація знань',
    duration: '30–40 хв',
    media: './media/b2_classroom_vr_anatomy_heart.jpg',
    module1: {
      vocab: [
        {
          term: 'rzeczywistość wirtualna (VR)',
          translation: 'віртуальна реальність',
          example: 'wykorzystać rzeczywistość wirtualną na zajęciach'
        },
        {
          term: 'wizualizacja trójwymiarowa / przekrój',
          translation: 'тривимірна візуалізація / розріз',
          example: 'analizować strukturę na przekroju anatomicznym'
        },
        {
          term: 'zaangażowanie uczniów',
          translation: 'залученість учнів',
          example: 'zwiększyć zaangażowanie uczniów dzięki interaktywnym narzędziom'
        },
        {
          term: 'metodyka nauczania',
          translation: 'методика викладання',
          example: 'wzbogacić metodykę nauczania o nowe technologie'
        },
        {
          term: 'percepcja i zapamiętywanie',
          translation: 'сприйняття та запам\'ятовування',
          example: 'ułatwić percepcję i zapamiętywanie trudnych pojęć'
        },
        {
          term: 'wsparcie dydaktyczne',
          translation: 'дидактична підтримка',
          example: 'zapewnić odpowiednie wsparcie dydaktyczne'
        },
        {
          term: 'samodzielna eksploracja',
          translation: 'самостійне дослідження',
          example: 'umożliwić uczniom bezpieczną eksplorację'
        },
        {
          term: 'równowaga między technologią a tradycyjną lekcją',
          translation: 'баланс між технологіями та традиційним уроком',
          example: 'zachować równowagę między technologią a tradycyjną pracą w klasie'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Współczesna edukacja coraz śmielej sięga po narzędzia cyfrowe, które pozwalają uczniom nie tylko czytać opisy zjawisk, lecz także obserwować je w bardziej poglądowy i angażujący sposób. Wykorzystanie gogli rzeczywistości wirtualnej na lekcjach przyrody czy biologii umożliwia zaprezentowanie złożonych struktur — takich jak budowa ludzkiego serca — w formie czytelnego przekroju, który łatwiej zrozumieć niż płaski rysunek w podręczniku. Pedagodzy zauważają, że interaktywne bodźce wzmacniają ciekawość poznawczą i ułatwiają skupienie uwagi, pod warunkiem że technologia jest jasno powiązana z celami lekcji. Jednocześnie nauczyciele podkreślają, że nowoczesne urządzenia nie zastępują obecności pedagoga, wspólnej rozmowy ani pracy z notatkami i tabletami w klasie. Najlepsze efekty przynosi harmonijne łączenie innowacji z przemyślaną organizacją zajęć, w której każdy uczeń ma przestrzeń do aktywnego udziału.”',
      questions: [
        {
          statement: 'Według tekstu narzędzia cyfrowe, takie jak rzeczywistość wirtualna, mogą ułatwiać zrozumienie złożonych struktur w bardziej poglądowy sposób.',
          correctIndex: 0,
          explanation: 'Prawda — wykorzystanie gogli VR umożliwia zaprezentowanie złożonych struktur w formie czytelnego przekroju.'
        },
        {
          statement: 'Autor tekstu uważa, że gogle VR całkowicie eliminują potrzebę obecności nauczyciela oraz pracy w klasie.',
          correctIndex: 1,
          explanation: 'Fałsz — nauczyciele podkreślają, że nowoczesne urządzenia nie zastępują obecności pedagoga ani wspólnej rozmowy.'
        },
        {
          statement: 'W tekście podano informację, że szkoły w Polsce otrzymują dotacje rządowe na zakup gogli VR dla każdej klasy.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie ma mowy o dotacjach rządowych.'
        }
      ],
      openQuestion: {
        question: 'Od jakiego warunku zależy skuteczność wykorzystania nowych technologii na lekcji według tekstu?',
        sampleAnswer:
          'Skuteczność ta zależy od tego, czy technologia jest jasno powiązana z celami lekcji oraz harmonijnie połączona z przemyślaną organizacją zajęć i rolą nauczyciela.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Rzeczowniki i przymiotniki oznaczające położenie i akcesoria w klasie (na ekranie, na regale, w goglach, w słuchawkach):\n' +
        '• Одяг та аксесуари на комусь — w + Miejscownik: uczeń w goglach i słuchawkach.\n' +
        '• Інструмент у роботі — z + Narzędnik: pracować z tabletem / tabletami.\n\n' +
        '2) Imiesłowy i przymiotniki w opisie reakcji oraz pisownia „nie”:\n' +
        '• uśmiechnięty, zaciekawiony, widoczny узгоджуються з іменником у роді, числі й відмінку; частка nie з прикметниками у звичайному ступені пишеться разом (niezwykły, nietrudna).',
      step2a: {
        fillExercises: [
          {
            prompt: 'Na dużym ekranie wyświetlono szczegółowy (PRZEKROIĆ → rzeczownik) ___________ ludzkiego serca.',
            answers: ['przekrój']
          },
          {
            prompt: 'Wykorzystanie nowych narzędzi zwiększa (ANGAŻOWAĆ → rzeczownik) ___________ uczniów podczas zajęć.',
            answers: ['zaangażowanie']
          },
          {
            prompt: 'Nauczycielka stoi po prawej stronie i z (UŚMIECHNĄĆ SIĘ → rzeczownik, Narzędnik) ___________ obserwuje klasę.',
            answers: ['uśmiechem']
          },
          {
            prompt: 'Pozostali uczniowie siedzą przy ławkach i pracują z (TABLET → Narzędnik l.mn.) ___________.',
            answers: ['tabletami']
          }
        ],
        clozeExercises: [
          {
            before: '',
            options: ['Jak widać na ilustracji', 'W przeciwieństwie do', 'Gdyby'],
            answer: 'Jak widać na ilustracji',
            after: ', uczeń w goglach VR i słuchawkach unosi dłonie przed ekranem z przekrojem serca.'
          },
          {
            before: '',
            options: ['Z jednej strony', 'Mimo to', 'Ponieważ'],
            answer: 'Z jednej strony',
            after: 'ten uczeń jest w centrum uwagi,'
          },
          {
            before: '',
            options: ['z drugiej jednak strony', 'w rezultacie', 'gdyż'],
            answer: 'z drugiej jednak strony',
            after: 'inni uczestnicy lekcji korzystają z tabletów i laptopów, a nauczycielka czuwa nad przebiegiem zajęć.'
          },
          {
            before: '',
            options: ['Podsumowując', 'Zamiast tego', 'Aczkolwiek'],
            answer: 'Podsumowując',
            after: ', scena przedstawia nowoczesną lekcję łączącą technologię z pracą grupową.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Chłopak w okularach VR i słuchawkach macha rękami przed ekranem z sercem, a reszta klasy siedzi przy tabletach.',
            options: [
              'Uczeń w goglach VR i słuchawkach podnosi ręce przed ekranem z sercem, a inni siedzą przy tabletach.',
              'Uczeń w goglach rzeczywistości wirtualnej oraz słuchawkach unosi dłonie przed ekranem z przekrojem serca, podczas gdy pozostali uczniowie pracują na tabletach i laptopach.',
              'Chłopak ma gogle na oczach i słuchawki na uszach, podnosi ręce, a inni patrzą w tablety.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Nowe technologie pomagają lepiej zrozumieć trudne tematy na lekcjach.',
            options: [
              'Nowe technologie pomagają zrozumieć trudne rzeczy w szkole.',
              'Zastosowanie narzędzi wizualnych i wirtualnych ułatwia przyswajanie złożonych treści oraz pobudza ciekawość uczniów.',
              'Technologia na lekcjach pomaga uczyć się trudnych tematów szybciej.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Uczeń w goglach VR i słuchawkach unosi dłonie przed ekranem, ponieważ poznaje budowę serca', isError: false },
            {
              text: 'w wirtualnym środowisku',
              isError: true,
              options: ['w środowisku wirtualnym', 'w wirtualnym środowisku,', 'w wirtualnego środowiska'],
              correct: 'w środowisku wirtualnym',
              explanation: 'У польській мові термінологічне означення ставиться після іменника („w środowisku wirtualnym”) і уникає збігу приголосних „w w-”.'
            },
            { text: '. Na regale po lewej stronie siedzi mały opos,', isError: false },
            {
              text: 'ktury',
              isError: true,
              options: ['który', 'ktura', 'których'],
              correct: 'który',
              explanation: 'У відносному займеннику „który” завжди пишеться „ó”.'
            },
            { text: 'obserwuje klasę. Taka forma nauki jest bardzo ciekawa i', isError: false },
            {
              text: 'nie trudna',
              isError: true,
              options: ['nietrudna', 'nie-trudna', 'nietrudną'],
              correct: 'nietrudna',
              explanation: 'Частка „nie” з прикметниками у звичайному ступені пишеться разом: „nietrudna”.'
            },
            { text: 'w odbiorze.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Pierwszy plan',
          options: [
            'Na pierwszym planie w klasie uczeń w jasnej bluzie z kapturem i logo oposa, w białych goglach VR oraz słuchawkach unosi dłonie z uśmiechem przed ekranem z przekrojem serca.',
            'Na pierwszym planie na skalistym występie górskim siedzi młoda kobieta o zmierzchu.',
            'W centrum kadru widzimy rodzinę siedzącą na wzorzystym kocu piknikowym w parku.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Kobieta wkłada wypieki do papierowej torby na wyspie kuchennej.',
            'Na ekranie widoczny jest przekrój anatomiczny serca, po lewej na regale siedzi mały opos, po prawej stoi nauczycielka w haftowanej bluzce, a przy ławkach uczniowie korzystają z tabletów i laptopów.',
            'Mężczyzna w garniturze idzie po bruku przed ceglanym kościołem.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'Za postaciami widać szafę serwerową z kolorowymi kablami.',
            'W tle rozciągają się zaśnieżone szczyty górskie o zmierzchu.',
            'W tle widoczne są duże okna po lewej, regał z książkami, tablica oraz inne ławki, co nadaje scenie dynamiczny, edukacyjny i zaangażowany charakter.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst B2',
          options: [
            'Moim zdaniem ilustracja dobrze pokazuje, jak nowoczesne wizualizacje mogą uatrakcyjnić naukę i pomóc uczniom lepiej wyobrazić sobie omawiane zagadnienia.',
            'Uważam, że uczniowie są znudzeni lekcją i nie korzystają z żadnego sprzętu.',
            'Sądzę, że w klasie wystąpiła awaria prądu i ekrany są wyłączone.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: '',
          options: ['W centralnej części', 'Na parapecie', 'Za tablicą'],
          answer: 'W centralnej części',
          after: 'klasy stoi uczeń w białych goglach VR i słuchawkach.'
        },
        {
          before: 'Za uczniem',
          options: ['na dużym ekranie', 'na zielonej tablicy', 'na blacie biurka'],
          answer: 'na dużym ekranie',
          after: 'wyświetlono szczegółowy przekrój ludzkiego serca.'
        },
        {
          before: '',
          options: ['Na regale', 'Pod ławką', 'Na suficie'],
          answer: 'Na regale',
          after: 'wśród książek siedzi mały opos obserwujący lekcję.'
        },
        {
          before: '',
          options: ['Po prawej stronie', 'W głębi korytarza', 'Przed oknem'],
          answer: 'Po prawej stronie',
          after: 'stoi uśmiechnięta nauczycielka w haftowanej bluzce.'
        },
        {
          before: 'Pozostali uczniowie siedzą',
          options: ['przy ławkach', 'na podłodze', 'na parapecie'],
          answer: 'przy ławkach',
          after: 'i pracują z tabletami.'
        },
        {
          before: '',
          options: ['Po lewej stronie', 'Za ekranem', 'Pod tablicą'],
          answer: 'Po lewej stronie',
          after: 'znajdują się duże okna wpuszczające dzienne światło.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jakie elementy na ekranie, w zachowaniu ucznia oraz w otoczeniu klasy wskazują na to, że jest to nowoczesna lekcja z wykorzystaniem technologii? Uzasadnij swoją odpowiedź.',
          cliche: 'Wskazują na to białe gogle VR i słuchawki na głowie ucznia, trójwymiarowy przekrój serca na dużym ekranie oraz tablety i laptopy na ławkach innych uczniów.'
        },
        {
          question: 'Czy wirtualna rzeczywistość w szkole powinna być stosowana regularnie w wielu przedmiotach, czy wyłącznie jako uzupełnienie tradycyjnych metod nauczania? Przedstaw swoje stanowisko.',
          cliche: 'Moim zdaniem VR najlepiej sprawdza się jako wartościowe uzupełnienie tradycyjnych metod, szczególnie na lekcjach biologii, geografii czy fizyki, gdzie ważna jest wizualizacja.'
        }
      ]
    }
  },
  {
    id: 'LESSON_B2_25',
    course: 'pl-b2',
    pakiet: 9,
    clusterIndex: 25,
    title: 'Klaster 25: Praca projektowa, planowanie przestrzenne i współdziałanie w pracowni',
    subtitle: 'Проєктна робота, просторове планування та взаємодія в майстерні',
    duration: '30–40 хв',
    media: './media/b2_architectural_studio_teamwork.jpg',
    module1: {
      vocab: [
        {
          term: 'praca projektowa / koncepcja',
          translation: 'проєктна робота / концепція',
          example: 'dopracować wspólną koncepcję projektu'
        },
        {
          term: 'rzut / plan techniczny',
          translation: 'креслення / технічний план',
          example: 'przeanalizować szczegóły na planie'
        },
        {
          term: 'makieta / model przestrzenny',
          translation: 'макет / просторова модель',
          example: 'ocenić proporcje na makiecie budynku'
        },
        {
          term: 'podział ról w zespole',
          translation: 'розподіл ролей у команді',
          example: 'ustalić jasny podział ról w zespole'
        },
        {
          term: 'weryfikacja założeń',
          translation: 'перевірка припущень / задумів',
          example: 'zweryfikować założenia projektowe na wczesnym etapie'
        },
        {
          term: 'narzędzia pomiarowe i szkicowe',
          translation: 'вимірювальні та креслярські інструменти',
          example: 'korzystać z linijki, miarki i ołówka'
        },
        {
          term: 'konsultacja w toku prac',
          translation: 'консультація під час роботи',
          example: 'skonsultować poprawki w toku prac'
        },
        {
          term: 'spójność koncepcji z realizacją',
          translation: 'узгодженість концепції з реалізацією',
          example: 'dbać o spójność koncepcji z realizacją'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Praca nad projektem przestrzennym czy technicznym rzadko przebiega liniowo — zazwyczaj wymaga ciągłego przechodzenia między szkicem, rysunkiem technicznym a modelem przestrzennym. Kiedy zespół omawia projekt przy jednym stole, połączenie planu z makietą pozwala szybciej zauważyć zależności między poszczególnymi bryłami, proporcjami oraz układem wnętrz. Specjaliści zwracają uwagę, że wymiana spostrzeżeń w gronie osób o różnym doświadczeniu pomaga spojrzeć na zadanie z szerszej perspektywy i wychwycić detale, które mogłyby umknąć przy pracy w pojedynkę. Notatniki, przybory kreślarskie oraz monitory z rysunkami w tle tworzą przestrzeń, w której pomysły są na bieżąco testowane i korygowane. Taka współpraca sprzyja odpowiedzialności za wspólny efekt oraz pozwala lepiej przygotować kolejne etapy realizacji.”',
      questions: [
        {
          statement: 'Według tekstu łączenie planu z makietą pomaga szybciej dostrzec zależności między proporcjami oraz układem elementów.',
          correctIndex: 0,
          explanation: 'Prawda — połączenie planu z makietą pozwala szybciej zauważyć zależności między bryłami, proporcjami i układem wnętrz.'
        },
        {
          statement: 'Autor tekstu uważa, że praca w gronie osób o różnym doświadczeniu utrudnia zauważanie drobnych detali.',
          correctIndex: 1,
          explanation: 'Fałsz — wymiana spostrzeżeń w zespole pozwala wychwycić detale, które mogłyby umknąć przy pracy w pojedynkę.'
        },
        {
          statement: 'W tekście podano informację, że makieta budynku na stole została wykonana z drewna dębowego.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie określono materiału wykonania makiety.'
        }
      ],
      openQuestion: {
        question: 'Jakie korzyści przynosi wymiana spostrzeżeń w zespole o zróżnicowanym doświadczeniu według tekstu?',
        sampleAnswer:
          'Pozwala ona spojrzeć na zadanie z szerszej perspektywy oraz wychwycić detale, które mogłyby umknąć przy pracy w pojedynkę.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Czasowniki oznaczające wskazywanie, przyglądanie się i trzymanie:\n' +
        '• przyglądać się + Celownik: przyglądać się makiecie.\n' +
        '• wskazywać / wskazać na + Biernik: wskazywać na plan / rysunek.\n\n' +
        '2) Narzędnik (Орудний відмінок) для позначення знаряддя дії:\n' +
        '• trzymać w dłoni ołówek, notować długopisem, mierzyć linijką.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Kobieta po lewej wskazuje palcem na rozłożony (PLANOWAĆ → rzeczownik) ___________ na stole.',
            answers: ['plan']
          },
          {
            prompt: 'Kobieta po prawej uważnie przygląda się (MAKIETA → Celownik) ___________ budynku.',
            answers: ['makiecie']
          },
          {
            prompt: 'Wspólne omawianie koncepcji sprzyja lepszemu (POROZUMIEĆ SIĘ → rzeczownik odczasownikowy) ___________ zespołu.',
            answers: ['porozumieniu']
          },
          {
            prompt: 'Na stole leżą przybory do (MIERZYĆ → rzeczownik odczasownikowy) ___________ oraz notatniki.',
            answers: ['mierzenia']
          }
        ],
        clozeExercises: [
          {
            before: '',
            options: ['Jak widać na ilustracji', 'W przeciwieństwie do', 'Gdyby'],
            answer: 'Jak widać na ilustracji',
            after: ', trzy osoby pracują wspólnie przy dużym stole nad planem i makietą.'
          },
          {
            before: '',
            options: ['Z jednej strony', 'Mimo to', 'Ponieważ'],
            answer: 'Z jednej strony',
            after: 'kobieta wskazuje na rysunek, a mężczyzna trzyma ołówek,'
          },
          {
            before: '',
            options: ['z drugiej zaś strony', 'w rezultacie', 'gdyż'],
            answer: 'z drugiej zaś strony',
            after: 'kobieta po prawej przygląda się modelowi budynku.'
          },
          {
            before: '',
            options: ['Podsumowując', 'Zamiast tego', 'Aczkolwiek'],
            answer: 'Podsumowując',
            after: ', scena przedstawia uważną, zespołową pracę projektową w jasnej pracowni.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Trzy osoby stoją przy stole z planem i makietą domku, kobieta pokazuje na rysunek, facet ma ołówek, a blondynka patrzy na makietę.',
            options: [
              'Trzy osoby stoją przy stole, kobieta pokazuje na plan, mężczyzna trzyma ołówek, a kobieta po prawej patrzy na model.',
              'Trzy osoby współpracują przy stole roboczym, analizując plan oraz makietę budynku, podczas gdy mężczyzna z ołówkiem uczestniczy w omawianiu szczegółów.',
              'Trzy osoby są przy stole z planem i makietą, jedna pokazuje palcem, a reszta patrzy.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Lepiej sprawdzić projekt razem na makiecie i planie, zanim zacznie się budować.',
            options: [
              'Lepiej sprawdzić plan i makietę razem, zanim zacznie się budowę.',
              'Weryfikacja założeń na etapie planów i makiet pozwala ograniczyć ryzyko kosztownych korekt w dalszej realizacji.',
              'Trzeba razem obejrzeć plan i model, żeby nie było problemów później.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Trzy osoby pracują przy stole w jasnej pracowni, a na blacie', isError: false },
            {
              text: 'leżą linijka oraz',
              isError: true,
              options: ['leżą linijka i', 'leżą linijka, oraz', 'leży linijka oraz'],
              correct: 'leżą linijka i',
              explanation: 'У простому переліку двох предметів природнішим є сполучник „i” замість „oraz”.'
            },
            { text: 'taśma miernicza. Na górnej półce regału wygląda mały opos,', isError: false },
            {
              text: 'ktury',
              isError: true,
              options: ['który', 'ktura', 'których'],
              correct: 'który',
              explanation: 'У відносному займеннику „który” завжди пишеться „ó”.'
            },
            { text: 'ma na szyi muszkę. Taka wspólna praca jest bardzo owocna i', isError: false },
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
            'Na pierwszym planie przy dużym drewnianym stole pracują trzy osoby: kobieta w koszuli w paski i fartuchu wskazująca na plan, mężczyzna z siwą brodą w swetrze trzymający ołówek oraz blondynka w haftowanej bluzce i kamizelce przyglądająca się makiecie.',
            'Na pierwszym planie w gabinecie lekarskim siedzi lekarka z pacjentką przy biurku.',
            'W centrum kadru widzimy cztery osoby zbierające śmieci w parku miejskim.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Kobieta wkłada wypieki do papierowej torby na wyspie kuchennej.',
            'Na stole leżą rozłożony plan, makieta budynku, linijka, taśma miernicza, notesy, długopisy i kubki, obok stoją rulony papieru, a na górnej półce regału wygląda mały opos z muszką.',
            'Mężczyzna w garniturze idzie po bruku przed ceglanym kościołem.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'Za postaciami widać szafę serwerową z kolorowymi kablami.',
            'W tle rozciągają się zaśnieżone szczyty górskie o zmierzchu.',
            'W tle widoczne są duże okna, regały, monitory z rysunkami technicznymi oraz inne elementy pracowni, co tworzy skupioną, twórczą i roboczą atmosferę.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst B2',
          options: [
            'Moim zdaniem ilustracja dobrze oddaje wartość współpracy zespołowej przy łączeniu rysunków technicznych z modelami przestrzennymi podczas dopracowywania projektu.',
            'Uważam, że pracownicy są znudzeni i przerywają pracę nad projektem.',
            'Sądzę, że pracownia jest zamknięta i nie ma w niej żadnych narzędzi.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Trzy osoby pracują wspólnie',
          options: ['przy dużym drewnianym stole', 'na drewnianej ławce', 'na kocu piknikowym'],
          answer: 'przy dużym drewnianym stole',
          after: 'w jasnej pracowni.'
        },
        {
          before: 'Kobieta po lewej wskazuje palcem',
          options: ['na rozłożony plan', 'na okno', 'na zegar'],
          answer: 'na rozłożony plan',
          after: 'budynku.'
        },
        {
          before: 'Mężczyzna z siwą brodą trzyma',
          options: ['w dłoni', 'za uchem', 'w kieszeni'],
          answer: 'w dłoni',
          after: 'ołówek.'
        },
        {
          before: 'Blondynka po prawej przygląda się makiecie stojącej',
          options: ['na stole', 'na parapecie', 'na podłodze'],
          answer: 'na stole',
          after: '.'
        },
        {
          before: '',
          options: ['Na blacie', 'Pod stołem', 'Za regałem'],
          answer: 'Na blacie',
          after: 'leżą również linijka, taśma miernicza, notesy oraz kubki.'
        },
        {
          before: 'W tle',
          options: ['na górnej półce', 'na krześle', 'za oknem'],
          answer: 'na górnej półce',
          after: 'regału wygląda mały opos z muszką.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jakie przedmioty na stole oraz czynności uczestników wskazują na to, że jest to praca nad projektem przestrzennym lub architektonicznym? Uzasadnij swoją odpowiedź.',
          cliche: 'Wskazują na to rozłożony rysunek techniczny, makieta budynku, linijka, taśma miernicza, rulony papieru oraz monitory z planami w tle.'
        },
        {
          question: 'Czy w pracy nad projektami technicznymi i przestrzennymi lepiej najpierw dokładnie dopracować plan i model, czy szybciej przechodzić do testów praktycznych? Przedstaw swoje stanowisko.',
          cliche: 'Moim zdaniem dokładny plan i model pozwalają uniknąć błędów konstrukcyjnych, ale najlepiej połączyć je z szybkim prototypowaniem i weryfikacją założeń.'
        }
      ]
    }
  }
);
