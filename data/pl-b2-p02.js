window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_B2_04',
    course: 'pl-b2',
    pakiet: 2,
    clusterIndex: 4,
    title: 'Klaster 4: Nauka, technika i cyberbezpieczeństwo',
    subtitle: 'Наука, техніка та кібербезпека',
    duration: '30–40 хв',
    media: './media/b2_cybersecurity_office_data_analysis.jpg',
    module1: {
      vocab: [
        {
          term: 'sztuczna inteligencja (SI)',
          translation: 'штучний інтелект',
          example: 'wdrażać algorytmy sztucznej inteligencji'
        },
        {
          term: 'cyberbezpieczeństwo / zapora sieciowa',
          translation: 'кібербезпека / мережевий екран',
          example: 'wzmocnić cyberbezpieczeństwo firmy'
        },
        {
          term: 'ochrona danych osobowych',
          translation: 'захист персональних даних',
          example: 'przestrzegać przepisów o ochronie danych'
        },
        {
          term: 'wyłudzanie danych (phishing)',
          translation: 'фішинг, виманювання даних',
          example: 'rozpoznać próbę wyłudzania danych'
        },
        {
          term: 'uwierzytelnianie dwuskładnikowe',
          translation: 'двофакторна автентифікація',
          example: 'włączyć uwierzytelnianie dwuskładnikowe'
        },
        {
          term: 'weryfikacja informacji / źródła',
          translation: 'перевірка інформації / джерела',
          example: 'dokonać weryfikacji informacji'
        },
        {
          term: 'wyciek danych / naruszenie bezpieczeństwa',
          translation: 'витік даних / порушення безпеки',
          example: 'zapobiec wyciekowi danych'
        },
        {
          term: 'szyfrowanie połączenia',
          translation: 'шифрування з\'єднання',
          example: 'stosować szyfrowanie danych'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„W dobie błyskawicznej cyfryzacji cyberbezpieczeństwo przestało być wyłącznie domeną działów IT, stając się strategicznym priorytetem każdego przedsiębiorstwa. Nowoczesne algorytmy analizujące ruch sieciowy pozwalają wykryć podejrzaną aktywność w ułamku sekundy, zanim dojdzie do nieautoryzowanego dostępu lub wycieku danych osobowych. Niemniej jednak specjaliści podkreślają, że najsłabszym ogniwem systemu pozostaje człowiek. Cyberprzestępcy coraz częściej wykorzystują zaawansowane techniki socjotechniczne oraz sztuczną inteligencję, aby tworzyć wiarygodne wiadomości służące do wyłudzania poufnych informacji. Z tego względu firmy inwestują nie tylko w szyfrowanie połączeń i nowoczesne zapory sieciowe, lecz także w regularne szkolenia pracowników. Wdrożenie uwierzytelniania dwuskładnikowego oraz nawyk krytycznej weryfikacji źródeł pozwalają skutecznie zminimalizować ryzyko cyberataku.”',
      questions: [
        {
          statement: 'Nowoczesne algorytmy potrafią zidentyfikować podejrzany ruch sieciowy jeszcze przed wystąpieniem wycieku danych.',
          correctIndex: 0,
          explanation: 'Prawda — algorytmy wykrywają podejrzaną aktywność, zanim dojdzie do nieautoryzowanego dostępu lub wycieku danych.'
        },
        {
          statement: 'Zdaniem specjalistów najsłabszym elementem ochrony informacji w firmach są przestarzałe serwery.',
          correctIndex: 1,
          explanation: 'Fałsz — specjaliści podkreślają, że najsłabszym ogniwem systemu pozostaje człowiek.'
        },
        {
          statement: 'W tekście podano informację, że polskie prawo nakłada na każdą firmę obowiązek comiesięcznych szkoleń z phishingu.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście wspomniano jedynie o inwestowaniu w regularne szkolenia pracowników.'
        }
      ],
      openQuestion: {
        question: 'Jakie dwa działania organizacyjno-techniczne wymienione w tekście pozwalają skutecznie ograniczyć ryzyko cyberataku?',
        sampleAnswer:
          'Są to wdrożenie uwierzytelniania dwuskładnikowego oraz wyrabianie nawyku krytycznej weryfikacji źródeł (obok szyfrowania połączeń i szkoleń pracowników).'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Imiesłowy przymiotnikowe czynne (-ący, -ąca, -ące) i bierne (-ny, -ty, -ony):\n' +
        '• Активні дієприкметники (czynne) утворюються від дієслів недоконаного виду: algorytm analizujący dane, migające kontrolki.\n' +
        '• Пасивні дієприкметники (bierne) утворюються від перехідних дієслів: zaszyfrowane połączenie, otwarty laptop.\n\n' +
        '2) Zdania celowe ze spójnikami aby / żeby / by:\n' +
        '• Однаковий підмет → інфінітив: Zainstalowaliśmy zaporę, aby chronić bazę klientów.\n' +
        '• Різні підмети → форма минулого часу без -by на кінці дієслова: Administrator poprosił, żebyśmy zmienili hasła.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Program (analizować) ___________ ruch sieciowy wykrył próbę włamania.',
            answers: ['analizujący']
          },
          {
            prompt: 'Wszystkie pliki (przesyłać) ___________ przez pracowników są automatycznie szyfrowane.',
            answers: ['przesyłane']
          },
          {
            prompt: 'W szafie serwerowej widać (migać) ___________ kontrolki oraz kolorowe kable.',
            answers: ['migające']
          },
          {
            prompt: 'Dane (zabezpieczyć) ___________ podwójnym hasłem są znacznie trudniejsze do przejęcia.',
            answers: ['zabezpieczone']
          },
          {
            prompt: 'Analityczka wskazała na wykres (przedstawiać) ___________ poziom zagrożeń w sieci.',
            answers: ['przedstawiający']
          },
          {
            prompt: 'Firma organizuje szkolenia, aby pracownicy (potrafić) ___________ rozpoznać phishing.',
            answers: ['potrafili']
          }
        ],
        clozeExercises: [
          {
            before: 'Rozwój sztucznej inteligencji otwiera przed przedsiębiorstwami nowe możliwości analityczne,',
            options: ['niemniej jednak', 'dlatego że', 'dopóki'],
            answer: 'niemniej jednak',
            after: 'stwarza również nieznane dotąd zagrożenia w cyberprzestrzeni.'
          },
          {
            before: '',
            options: ['Zamiast', 'O ile', 'Wskutek'],
            answer: 'O ile',
            after: 'tradycyjne filtry antyspamowe radziły sobie z prostymi oszustwami, o tyle współczesne ataki socjotechniczne wymagają zaawansowanej weryfikacji.'
          },
          {
            before: '',
            options: ['W związku z tym', 'Mimo to', 'Jakkolwiek'],
            answer: 'W związku z tym',
            after: 'wdrożenie uwierzytelniania dwuskładnikowego staje się koniecznością,'
          },
          {
            before: '',
            options: ['aby', 'aczkolwiek', 'ponieważ'],
            answer: 'aby',
            after: 'skutecznie chronić zasoby firmy.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Hakerzy chcieli ukraść nasze hasła przez fałszywego maila.',
            options: [
              'Cyberprzestępcy podjęli próbę wyłudzenia danych uwierzytelniających za pomocą wiadomości phishingowej.',
              'Złodzieje internetowi próbowali wyciągnąć od nas loginy przez podejrzaną pocztę.',
              'Jacyś oszuści wysłali nam lipnego maila, żeby zabrać dostęp do konta.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Musimy sprawdzić, czy te informacje w sieci to nie jest ściema.',
            options: [
              'Trzeba szybko zerknąć w internet, czy ten news nie jest przypadkiem zmyślony.',
              'Należy dokonać rzetelnej weryfikacji wiarygodności informacji publikowanych w przestrzeni cyfrowej.',
              'Powinniśmy obczaić, czy autor tego artykułu nie kłamie.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Informatyk kazał nam włączyć drugie potwierdzenie logowania.',
            options: [
              'Pan od komputerów powiedział, żebyśmy kliknęli dodatkowy kod na telefonie.',
              'Administrator sieci zalecił wdrożenie uwierzytelniania dwuskładnikowego na wszystkich kontach służbowych.',
              'Kolega z IT poprosił o podanie numeru telefonu do logowania się w biurze.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Specjaliści analizujący ruch sieciowy zauważyli', isError: false },
            {
              text: 'nie typową',
              isError: true,
              options: ['nietypową', 'nie-typową', 'nietypowe'],
              correct: 'nietypową',
              explanation: 'Частка „nie” з прикметниками в звичайному ступені пишеться разом: „nietypową”.'
            },
            { text: 'aktywność na serwerze głównym. Natychmiast zablokowali podejrzane', isError: false },
            {
              text: 'połączenie aby',
              isError: true,
              options: ['połączenie, aby', 'połączenie aby,', 'połączenia aby'],
              correct: 'połączenie, aby',
              explanation: 'Перед підрядним сполучником мети „aby” обовʼязково ставиться кома.'
            },
            { text: 'zapobiec nieautoryzowanemu dostępowi do bazy danych. Następnie przygotowali raport, w którym opisali', isError: false },
            {
              text: 'przebieg awari',
              isError: true,
              options: ['przebieg awarii', 'przebieg awarji', 'przebiegu awarii'],
              correct: 'przebieg awarii',
              explanation: 'У родовому відмінку іменників жіночого роду на -ia пишеться подвійне -ii: „awarii”.'
            },
            { text: 'oraz zalecane środki ostrożności.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Wstęp i pierwszy plan',
          options: [
            'Na pierwszym planie w nowoczesnym biurze IT siedzi kobieta wskazująca prawą ręką na duży monitor oraz mężczyzna w okularach trzymający dłoń na myszce komputerowej.',
            'Ilustracja przedstawia grupę studentów piszących egzamin z informatyki w dużej auli wykładowej.',
            'W centrum kadru widzimy sprzedawcę w sklepie elektronicznym prezentującego klientowi nowy telewizor.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły na ekranie i blacie biurka',
          options: [
            'Na ekranie monitora widoczne są wykresy słupkowe, wykres kołowy, schemat sieciowy oraz ikona tarczy, natomiast na drewnianym blacie stoi otwarty srebrny laptop, kubek z kawą, otwarty notes z długopisem i czarny smartfon.',
            'Na monitorze wyświetlony jest film przyrodniczy, a na biurku leżą wyłącznie segregatory i dziurkacz.',
            'Kobieta pisze kredą na czarnej tablicy, a mężczyzna rozmawia przez telefon stacjonarny.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'Za oknem rozciąga się widok na górskie szczyty, a w rogu pokoju stoi ekspres do kawy.',
            'W tle za szklaną przegrodą po lewej stronie znajduje się szafa serwerowa z kolorowymi kablami i migającymi kontrolkami, a za oknem po prawej widać panoramę miasta z wieżowcami, co podkreśla profesjonalny charakter miejsca pracy.',
            'W głębi pomieszczenia widać magazyn pełen kartonowych pudeł oraz wózek widłowy.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst egzaminacyjny B2',
          options: [
            'Moim zdaniem pracownicy kłócą się o zepsuty sprzęt biurowy i planują złożyć wypowiedzenie.',
            'Uważam, że ikona tarczy na monitorze oraz skupienie obojga specjalistów świadczą o tym, iż przeprowadzają oni audyt bezpieczeństwa sieci i analizują skuteczność ochrony danych.',
            'Sądzę, że biuro jest opuszczone, ponieważ na ekranie komputera nie ma żadnych danych.'
          ],
          correctIndex: 1
        }
      ],
      spatialTasks: [
        {
          before: '',
          options: ['Na pierwszym planie', 'Za szklaną przegrodą', 'Po prawej stronie'],
          answer: 'Na pierwszym planie',
          after: 'widzimy dwoje analityków pracujących przy jednym biurku.'
        },
        {
          before: '',
          options: ['Na ekranie monitora', 'Pod drewnianym blatem', 'Za oknem'],
          answer: 'Na ekranie monitora',
          after: 'widoczne są wykresy oraz symbol tarczy oznaczający ochronę systemu.'
        },
        {
          before: 'Mężczyzna w okularach trzyma',
          options: ['dłoń na myszce', 'kubek z kawą', 'otwarty notes'],
          answer: 'dłoń na myszce',
          after: 'i uważnie śledzi prezentowane dane.'
        },
        {
          before: 'Na drewnianym blacie obok notesu leży czarny smartfon',
          options: ['ekranem do góry', 'w etui skórzanym', 'pod laptopem'],
          answer: 'ekranem do góry',
          after: '.'
        },
        {
          before: '',
          options: ['Za szklaną przegrodą', 'Na pierwszym planie', 'Na parapecie'],
          answer: 'Za szklaną przegrodą',
          after: 'po lewej stronie umieszczono szafę serwerową z kolorowymi przewodami.'
        },
        {
          before: 'Za dużym oknem',
          options: ['po prawej stronie', 'na środku podłogi', 'w szafie serwerowej'],
          answer: 'po prawej stronie',
          after: 'rozciąga się panorama nowoczesnego miasta.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jakie elementy widoczne na ilustracji wskazują na to, że rozmowa dotyczy bezpieczeństwa danych lub analizy systemów informatycznych? Uzasadnij swoją odpowiedź.',
          cliche: 'Wskazują na to przede wszystkim ikona tarczy, schemat sieciowy i wykresy na dużym monitorze, a także szafa serwerowa widoczna za szklaną ścianą w tle.'
        },
        {
          question: 'Czy rozwój sztucznej inteligencji bardziej ułatwia ochronę naszych danych, czy raczej ułatwia działanie cyberprzestępcom? Przedstaw po dwa argumenty na poparcie każdej tezy.',
          cliche: 'Z jednej strony algorytmy AI błyskawicznie wykrywają anomalie w ruchu sieciowym, z drugiej zaś strony cyberprzestępcy wykorzystują je do tworzenia coraz bardziej wiarygodnych ataków phishingowych.'
        }
      ]
    }
  },
  {
    id: 'LESSON_B2_05',
    course: 'pl-b2',
    pakiet: 2,
    clusterIndex: 5,
    title: 'Klaster 5: Ekologia, klimat i świadoma konsumpcja',
    subtitle: 'Екологія, клімат та усвідомлене споживання',
    duration: '30–40 хв',
    media: './media/b2_ecology_recycling_zero_waste_market.jpg',
    module1: {
      vocab: [
        {
          term: 'zrównoważony rozwój',
          translation: 'сталий розвиток',
          example: 'strategia zrównoważonego rozwoju'
        },
        {
          term: 'segregacja odpadów / recykling',
          translation: 'сортування відходів / переробка',
          example: 'prowadzić selektywną segregację odpadów'
        },
        {
          term: 'odnawialne źródła energii (OZE)',
          translation: 'відновлювані джерела енергії',
          example: 'inwestować w odnawialne źródła energii'
        },
        {
          term: 'ślad węglowy',
          translation: 'вуглецевий слід',
          example: 'ograniczać ślad węglowy'
        },
        {
          term: 'świadoma konsumpcja',
          translation: 'свідоме споживання',
          example: 'promować postawy świadomej konsumpcji'
        },
        {
          term: 'opakowania wielokrotnego użytku',
          translation: 'багаторазова упаковка',
          example: 'korzystać z opakowań wielokrotnego użytku'
        },
        {
          term: 'gospodarka obiegu zamkniętego',
          translation: 'циркулярна економіка',
          example: 'wdrażać model gospodarki obiegu zamkniętego'
        },
        {
          term: 'marnowanie żywności',
          translation: 'марнування їжі',
          example: 'przeciwdziałać marnowaniu żywności'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Świadoma konsumpcja przestaje być niszowym trendem, a staje się codziennym wyborem mieszkańców nowoczesnych miast. Coraz więcej konsumentów rezygnuje z jednorazowych reklamówek foliowych na rzecz płóciennych toreb oraz szklanych słoików, robiąc zakupy bezpośrednio u lokalnych producentów. Taki model ogranicza nie tylko ilość plastikowych odpadów, lecz także ślad węglowy związany z dalekim transportem żywności. Równolegle samorządy rozbudowują infrastrukturę proekologiczną: wyznaczają bezpieczne ścieżki rowerowe, instalują pojemniki do selektywnej zbiórki surowców oraz dofinansowują montaż paneli fotowoltaicznych na dachach budynków. Mimo że zmiana przyzwyczajeń wymaga od społeczeństwa systematyczności, korzyści dla środowiska i jakości życia w mieście są odczuwalne niemal natychmiast.”',
      questions: [
        {
          statement: 'Kupowanie żywności u lokalnych dostawców pomaga zmniejszyć ślad węglowy wynikający z transportu.',
          correctIndex: 0,
          explanation: 'Prawda — zakupy bezpośrednio u lokalnych producentów ograniczają ślad węglowy związany z dalekim transportem.'
        },
        {
          statement: 'Według tekstu mieszkańcy miast całkowicie zrezygnowali już z używania plastikowych opakowań.',
          correctIndex: 1,
          explanation: 'Fałsz — coraz więcej konsumentów z nich rezygnuje, ale nie oznacza to całkowitego wyeliminowania plastiku.'
        },
        {
          statement: 'W tekście wspomniano, ile dokładnie procent energii w Polsce pochodzi obecnie z paneli fotowoltaicznych.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie podano danych procentowych dotyczących produkcji energii.'
        }
      ],
      openQuestion: {
        question: 'Jakie działania władz lokalnych (samorządów) wspierające ekologię zostały wymienione w tekście?',
        sampleAnswer:
          'Samorządy wyznaczają bezpieczne ścieżki rowerowe, instalują pojemniki do selektywnej zbiórki odpadów oraz dofinansowują montaż paneli fotowoltaicznych na dachach budynków.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Zdania przyzwolenia: mimo że / chociaż vs mimo / pomimo + Dopełniacz:\n' +
        '• Сполучники mimo że, chociaż, aczkolwiek вводять підрядне речення з дієсловом: Mimo że zakupy trwają dłużej, warto zrezygnować z plastiku.\n' +
        '• Прийменники mimo, pomimo вживаються БЕЗ дієслова + Dopełniacz: Pomimo wyższych cen wiele osób wybiera lokalne stragany.\n\n' +
        '2) Konstrukcje porównawcze z im..., tym...:\n' +
        '• Відповідають «чим..., тим...» і вимагають вищого ступеня порівняння в обох частинах: Im mniej plastiku zużywamy, tym czystsze jest otoczenie.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Mimo że ceny rosną, klienci kupują ekożywność. → Pomimo (wzrost → Dopełniacz) ___________ cen żywności ekologicznej klienci chętnie ją kupują.',
            answers: ['wzrostu']
          },
          {
            prompt: 'Chociaż segregacja wymaga czasu, staje się nawykiem. → Mimo (konieczność → Dopełniacz) ___________ poświęcenia czasu segregacja staje się nawykiem.',
            answers: ['konieczności']
          },
          {
            prompt: 'Mimo że brakowało ścieżek rowerowych, wielu dojeżdżało rowerem. → Pomimo (brak → Dopełniacz) ___________ ścieżek rowerowych wielu mieszkańców dojeżdżało rowerem.',
            answers: ['braku']
          },
          {
            prompt: 'Im (często → stopień wyższy) ___________ korzystamy z roweru zamiast samochodu, tym mniejsza jest emisja spalin.',
            answers: ['częściej']
          },
          {
            prompt: 'Im mniej plastiku zużywamy, tym (czysty → stopień wyższy) ___________ będzie środowisko naturalne.',
            answers: ['czystsze']
          },
          {
            prompt: 'Im krótsza jest droga produktu od rolnika, tym (świeży → stopień wyższy, r. niemęskoosobowy) ___________ są warzywa na straganie.',
            answers: ['świeższe']
          }
        ],
        clozeExercises: [
          {
            before: 'Ograniczenie produkcji odpadów z tworzyw sztucznych stanowi jedno z najważniejszych wyzwań współczesnej ekologii,',
            options: ['tym bardziej że', 'dopóki', 'jakkolwiek'],
            answer: 'tym bardziej że',
            after: 'czas rozkładu plastiku wynosi kilkaset lat.'
          },
          {
            before: '',
            options: ['Wprawdzie', 'Wskutek tego', 'Ponieważ'],
            answer: 'Wprawdzie',
            after: 'przepisy unijne stopniowo wycofują jednorazowe opakowania,'
          },
          {
            before: '',
            options: ['to jednak', 'zatem', 'skutkiem czego'],
            answer: 'to jednak',
            after: 'kluczową rolę odgrywają codzienne decyzje konsumentów.'
          },
          {
            before: '',
            options: ['W związku z tym', 'Mimo to', 'Aczkolwiek'],
            answer: 'W związku z tym',
            after: 'warto zastąpić foliowe torebki wielorazowymi opakowaniami z tkaniny lub szkła.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Ludzie wyrzucają mnóstwo jedzenia do kosza i to jest słabe.',
            options: [
              'Zjawisko marnowania żywności na masową skalę stanowi poważny problem ekonomiczny i ekologiczny.',
              'Ludzie wywalają pełno żarcia na śmietnik i bardzo źle robią.',
              'Wyrzucanie dobrego jedzenia do kubła jest po prostu okropne dla przyrody.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Założyliśmy na dachu solary, żeby mieć prąd ze słońca.',
            options: [
              'Wrzuciliśmy na dach panele, bo chcemy darmową elektryczność z nieba.',
              'Zainstalowaliśmy panele fotowoltaiczne na dachu budynku w celu pozyskiwania energii ze źródeł odnawialnych.',
              'Zamontowaliśmy baterie słoneczne, żeby nie płacić rachunków za światło.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Biorę ze sobą materiałową torbę, żeby nie brać foliówek w sklepie.',
            options: [
              'Zabieram na zakupy opakowania wielokrotnego użytku, aby ograniczyć zużycie jednorazowych toreb foliowych.',
              'Noszę własny worek z materiału, bo nie lubię szeleszczących reklamówek.',
              'Mam swoją szmacianą torbę i nie potrzebuję plastiku od sprzedawcy.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Mieszkańcy osiedla coraz chętniej angażują się w', isError: false },
            {
              text: 'ochronę srodowiska',
              isError: true,
              options: ['ochronę środowiska', 'ochrone środowiska', 'ochronę śródowiska'],
              correct: 'ochronę środowiska',
              explanation: 'Пропущено діакритичний знак „ś” у корені слова „środowisko”.'
            },
            { text: 'oraz lokalne inicjatywy ekologiczne. Wielu z nich dojeżdża do pracy', isError: false },
            {
              text: 'rowerem mimo że',
              isError: true,
              options: ['rowerem, mimo że', 'rowerem mimo, że', 'rowerem mimo że,'],
              correct: 'rowerem, mimo że',
              explanation: 'Перед підрядним сполучником допусту „mimo że” обовʼязково ставиться кома.'
            },
            { text: 'poranki bywają chłodne. Ponadto na każdym podwórku ustawiono kolorowe pojemniki, które ułatwiają', isError: false },
            {
              text: 'segregacje odpadów',
              isError: true,
              options: ['segregację odpadów', 'segregacji odpadów', 'segregacją odpadów'],
              correct: 'segregację odpadów',
              explanation: 'Знахідний відмінок (Biernik) однини жіночого роду вимагає закінчення -ę: „segregację”.'
            },
            { text: 'komunalnych.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Wstęp i pierwszy plan',
          options: [
            'Ilustracja przedstawia słoneczną ulicę miejską, gdzie na pierwszym planie młoda para pakuje warzywa do wielorazowych płóciennych torebek przy drewnianym straganie, a starszy sprzedawca w fartuchu waży pieczarki.',
            'Na obrazku widzimy wnętrze wielkiego hipermarketu, w którym klienci stoją w długiej kolejce do kasy samoobsługowej.',
            'W centrum kadru znajduje się grupa wolontariuszy sprzątających śmieci w parku miejskim.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły na straganie i czynności',
          options: [
            'Na straganie leżą wyłącznie owoce egzotyczne zapakowane w plastikowe tacki i folię spożywczą.',
            'W drewnianych skrzynkach widać świeżą marchew, pomidory, cukinię i zieleninę, a także szklane słoiki z przetworami; sprzedawca po prawej stronie używa tradycyjnej wagi szalkowej.',
            'Kobieta płaci kartą płatniczą, a mężczyzna rozpakowuje kartonowe pudła z napojami.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i elementy proekologiczne',
          options: [
            'W głębi ulicy widać korek samochodowy oraz fabrykę z dymiącymi kominami.',
            'Za straganem widać stację benzynową oraz parking pełen samochodów dostawczych.',
            'W tle widoczna jest ścieżka rowerowa z jadącą rowerzystką, trzy kolorowe pojemniki do segregacji odpadów z symbolem recyklingu oraz budynek z panelami słonecznymi na dachu.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst egzaminacyjny B2',
          options: [
            'Moim zdaniem scena ta doskonale ilustruje ideę zrównoważonego rozwoju w mieście, łącząc zakupy w duchu zero waste, ekologiczny transport rowerowy oraz odnawialne źródła energii.',
            'Uważam, że zakupy na świeżym powietrzu są niehigieniczne i powinny zostać całkowicie zakazane.',
            'Sądzę, że sprzedawca nie chce obsłużyć klientów, ponieważ nie posiada elektronicznej kasy fiskalnej.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Para pakuje warzywa do płóciennych torebek',
          options: ['na pierwszym planie po lewej stronie', 'na dachu budynku', 'za pojemnikami na śmieci'],
          answer: 'na pierwszym planie po lewej stronie',
          after: 'tuż przy drewnianym straganie.'
        },
        {
          before: 'Starszy sprzedawca w fartuchu waży pieczarki na wadze szalkowej',
          options: ['po prawej stronie', 'w tle na ścieżce rowerowej', 'pod ladą'],
          answer: 'po prawej stronie',
          after: '.'
        },
        {
          before: 'Trzy kolorowe pojemniki do segregacji odpadów stoją',
          options: ['w tle przy chodniku', 'na drewnianym straganie', 'w skrzynkach z marchwią'],
          answer: 'w tle przy chodniku',
          after: 'obok ścieżki rowerowej.'
        },
        {
          before: 'Panele słoneczne zamontowano',
          options: ['na spadzistym dachu budynku w głębi ulicy', 'na drewnianym straganie', 'obok wagi szalkowej'],
          answer: 'na spadzistym dachu budynku w głębi ulicy',
          after: '.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jakie proekologiczne rozwiązania można dostrzec zarówno na pierwszym, jak i na drugim planie ilustracji? Wymień przynajmniej cztery elementy.',
          cliche: 'Na ilustracji widać wielorazowe płócienne torby, szklane słoiki zamiast plastiku, ścieżkę rowerową, kolorowe pojemniki do segregacji odpadów oraz panele fotowoltaiczne na dachu.'
        },
        {
          question: 'Czy zakupy w duchu zero waste są w praktyce łatwe do zrealizowania dla przeciętnej rodziny? Przedstaw zalety i trudności takiego stylu życia.',
          cliche: 'Z jednej strony zakupy bez plastiku ograniczają ilość odpadów i poprawiają jakość żywności, z drugiej zaś wymagają lepszego planowania oraz zabierania własnych opakowań.'
        }
      ]
    }
  },
  {
    id: 'LESSON_B2_06',
    course: 'pl-b2',
    pakiet: 2,
    clusterIndex: 6,
    title: 'Klaster 6: Edukacja, rozwój osobisty i rynek szkoleń',
    subtitle: 'Освіта, особистий розвиток та ринок тренінгів',
    duration: '30–40 хв',
    media: './media/b2_adult_education_workshop_library.jpg',
    module1: {
      vocab: [
        {
          term: 'kształcenie ustawiczne',
          translation: 'навчання протягом усього життя',
          example: 'idea kształcenia ustawicznego'
        },
        {
          term: 'przekwalifikowanie się',
          translation: 'перекваліфікація',
          example: 'zdecydować się na przekwalifikowanie się'
        },
        {
          term: 'podnoszenie kwalifikacji',
          translation: 'підвищення кваліфікації',
          example: 'kursy służące podnoszeniu kwalifikacji'
        },
        {
          term: 'warsztaty praktyczne',
          translation: 'практичні воркшопи',
          example: 'wziąć udział w warsztatach praktycznych'
        },
        {
          term: 'wymiana doświadczeń',
          translation: 'обмін досвідом',
          example: 'międzypokoleniowa wymiana doświadczeń'
        },
        {
          term: 'myślenie krytyczne i analityczne',
          translation: 'критичне та аналітичне мислення',
          example: 'rozwijać myślenie krytyczne'
        },
        {
          term: 'kompetencje cyfrowe',
          translation: 'цифрові компетенції',
          example: 'uzupełnić kompetencje cyfrowe'
        },
        {
          term: 'rynek usług szkoleniowych',
          translation: 'ринок освітніх/тренінгових послуг',
          example: 'dynamiczny rynek usług szkoleniowych'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Dynamiczne zmiany na rynku pracy sprawiają, że dyplom ukończenia studiów przestaje wystarczać na całą karierę zawodową. Współczesny rynek wymaga od pracowników gotowości do kształcenia ustawicznego, czyli systematycznego uzupełniania wiedzy i nabywania nowych umiejętności niezależnie od wieku. Coraz większą popularnością cieszą się kameralne warsztaty praktyczne organizowane w bibliotekach oraz centrach rozwoju lokalnego. W przeciwieństwie do tradycyjnych wykładów akademickich spotkania te opierają się na aktywnej pracy w grupach, analizie schematów oraz międzypokoleniowej wymianie doświadczeń. Dla osób dojrzałych udział w takich szkoleniach to doskonała okazja do rozwijania kompetencji cyfrowych, natomiast młodsi uczestnicy mogą czerpać z bogatej praktyki życiowej starszych kolegów. Kluczem do sukcesu okazuje się otwartość na współpracę oraz umiejętność krytycznego myślenia.”',
      questions: [
        {
          statement: 'Zdaniem autora tekstu ukończenie studiów wyższych gwarantuje obecnie stabilną karierę bez potrzeby dalszego dokształcania się.',
          correctIndex: 1,
          explanation: 'Fałsz — dyplom ukończenia studiów przestaje wystarczać na całą karierę zawodową.'
        },
        {
          statement: 'Kameralne warsztaty w bibliotekach stawiają na aktywną współpracę w grupach oraz wymianę doświadczeń między pokoleniami.',
          correctIndex: 0,
          explanation: 'Prawda — spotkania opierają się na aktywnej pracy w grupach, analizie schematów i wymianie doświadczeń.'
        },
        {
          statement: 'W tekście podano informację, że wszystkie warsztaty organizowane w polskich bibliotekach są bezpłatne dla seniorów.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie wspomniano o odpłatności lub bezpłatności warsztatów.'
        }
      ],
      openQuestion: {
        question: 'Jakie korzyści z udziału w warsztatach międzypokoleniowych odnoszą według tekstu osoby dojrzałe, a jakie młodsi uczestnicy?',
        sampleAnswer:
          'Osoby dojrzałe mogą rozwijać swoje kompetencje cyfrowe, natomiast młodsi uczestnicy zyskują możliwość czerpania z bogatego doświadczenia życiowego starszych kolegów.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Mowa zależna (Непряма мова у польській мові):\n' +
        '• У польській мові немає узгодження часів: зберігаємо час прямої мови, змінюючи лише особу дієслова та займенники:\n' +
        'Prowadząca powiedziała: „Omówimy ten schemat” → Prowadząca powiedziała, że omówią ten schemat.\n\n' +
        '2) Rekcja przymiotników i czasowników w edukacji:\n' +
        '• zainteresowany + Narzędnik (zainteresowany rozwojem osobistym)\n' +
        '• zdolny do + Dopełniacz (zdolny do szybkiej nauki)\n' +
        '• polegać na + Miejscownik (polegać na wspólnej analizie)\n' +
        '• uczyć się / uczyć kogoś + Dopełniacz (uczyć się języków obcych, uczyć krytycznego myślenia).',
      step2a: {
        fillExercises: [
          {
            prompt: 'Trenerka wyjaśniła: „Na tablicy przedstawiłam główny etap”. → Trenerka wyjaśniła, że na tablicy ___________ główny etap projektu.',
            answers: ['przedstawiła']
          },
          {
            prompt: 'Starsza uczestniczka powiedziała: „Chcę opanować obsługę laptopa”. → Starsza uczestniczka powiedziała, że ___________ lepiej opanować obsługę laptopa.',
            answers: ['chce']
          },
          {
            prompt: 'Młody mężczyzna przyznał: „Wiele nauczyłem się od seniorów”. → Młody mężczyzna przyznał, że wiele ___________ od starszych uczestników kursu.',
            answers: ['nauczył się']
          },
          {
            prompt: 'Słuchacze są bardzo zainteresowani (nowoczesne metody → Narzędnik) ___________ nauczania.',
            answers: ['nowoczesnymi metodami']
          },
          {
            prompt: 'Nasze zajęcia polegają na (aktywna dyskusja → Miejscownik) ___________ oraz rozwiązywaniu zadań w grupie.',
            answers: ['aktywnej dyskusji']
          },
          {
            prompt: 'Podczas kursu seniorzy uczą się (bezpieczne korzystanie → Dopełniacz) ___________ z internetu.',
            answers: ['bezpiecznego korzystania']
          }
        ],
        clozeExercises: [
          {
            before: 'Kształcenie ustawiczne staje się obecnie nieodzownym elementem kariery zawodowej,',
            options: ['ponieważ', 'chociażby', 'dopóki'],
            answer: 'ponieważ',
            after: 'postęp technologiczny wymusza ciągłą aktualizację wiedzy.'
          },
          {
            before: '',
            options: ['Co więcej', 'Jednakże', 'Wskutek'],
            answer: 'Co więcej',
            after: 'udział w grupowych warsztatach pozwala przełamać barierę wieku i nawiązać cenne kontakty.'
          },
          {
            before: '',
            options: ['Wprawdzie', 'Zatem', 'Mimo to'],
            answer: 'Wprawdzie',
            after: 'nauka nowych umiejętności w dorosłym życiu wymaga systematyczności,'
          },
          {
            before: '',
            options: ['to jednak', 'skutkiem czego', 'gdyż'],
            answer: 'to jednak',
            after: 'satysfakcja z osiągniętych postępów w pełni rekompensuje włożony wysiłek.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Starsze panie przyszły na kurs, żeby nauczyć się klikać w komputer.',
            options: [
              'Babcie zapisały się na lekcje, żeby ogarnąć internet i laptopy.',
              'Seniorki wzięły udział w szkoleniu w celu podniesienia swoich kompetencji cyfrowych.',
              'Starsze kobiety przyszły posiedzieć przy komputerach w bibliotece.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Nauczycielka narysowała strzałki na tablicy i wszystko nam wytłumaczyła.',
            options: [
              'Prowadząca warsztaty zilustrowała omawiane zagadnienie za pomocą schematu na tablicy i szczegółowo je wyjaśniła.',
              'Pani pokazała palcem na obrazki i opowiedziała, o co chodzi.',
              'Trenerka pomazała tablicę flamastrem, żebyśmy zrozumieli zadanie.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Wszyscy siedzieliśmy razem i gadaliśmy o tym projekcie.',
            options: [
              'Uczestnicy szkolenia wspólnie analizowali założenia projektu podczas dyskusji grupowej.',
              'Siedzieliśmy w kółku i plotkowaliśmy o pracy domowej.',
              'Grupa rozmawiała sobie o różnych sprawach przy kawie.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Uczestnicy warsztatów uważnie słuchali prowadzącej, która', isError: false },
            {
              text: 'wyjasniała',
              isError: true,
              options: ['wyjaśniała', 'wyjażniała', 'wyjaśniala'],
              correct: 'wyjaśniała',
              explanation: 'Пропущено діакритичний знак „ś” у слові „wyjaśniać”.'
            },
            { text: 'zasady tworzenia schematów logicznych. Następnie podzielili się na mniejsze', isError: false },
            {
              text: 'zespoły żeby',
              isError: true,
              options: ['zespoły, żeby', 'zespoły żeby,', 'zespołach żeby'],
              correct: 'zespoły, żeby',
              explanation: 'Перед підрядним сполучником мети „żeby” обовʼязково ставиться кома.'
            },
            { text: 'wspólnie opracować koncepcję nowego projektu. Wszyscy zgodnie podkreślali, że takie zajęcia uczą', isError: false },
            {
              text: 'krytyczne myślenie',
              isError: true,
              options: ['krytycznego myślenia', 'krytycznym myśleniem', 'krytycznemu myśleniu'],
              correct: 'krytycznego myślenia',
              explanation: 'Керування дієслова: „uczyć czegoś” вимагає родового відмінка (Dopełniacz) — „krytycznego myślenia”.'
            },
            { text: 'oraz pracy w grupie.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Wstęp i pierwszy plan',
          options: [
            'Na pierwszym planie w jasnej, nowoczesnej bibliotece czworo dorosłych uczestników w różnym wieku siedzi przy okrągłym drewnianym stole, biorąc udział w praktycznych warsztatach.',
            'Ilustracja przedstawia dzieci w szkole podstawowej piszące dyktando w ławkach szkolnych.',
            'W centrum kadru widzimy konferencję prasową polityków przemawiających do mikrofonów.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły na stole i rola prowadzącej',
          options: [
            'Na stole leżą wyłącznie książki kucharskie oraz zastawa stołowa do obiadu.',
            'Uczestnicy mają przed sobą otwarte laptopy, kołozeszyty, długopisy i białe kubki, natomiast stojąca obok prowadząca z markerem wskazuje na tablicę suchościeralną pokrytą kolorowymi diagramami i strzałkami.',
            'Prowadząca siedzi tyłem do grupy i czyta gazetę przy oknie.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i wyposażenie wnętrza',
          options: [
            'W tle widać wysokie drewniane regały z książkami, duże okna zapewniające dzienne światło oraz kącik wypoczynkowy po lewej stronie z niebieskimi fotelami, pufami i rośliną doniczkową.',
            'Za plecami uczestników znajduje się basen pływacki oraz sala gimnastyczna.',
            'W głębi pomieszczenia widać regały magazynowe z częściami samochodowymi.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst egzaminacyjny B2',
          options: [
            'Moim zdaniem uczestnicy są znudzeni szkoleniem i wkrótce opuszczą salę bez zabrania głosu.',
            'Uważam, że zaangażowanie zarówno młodszych mężczyzn, jak i starszych kobiet stanowi doskonały przykład kształcenia ustawicznego oraz wartościowej wymiany doświadczeń międzypokoleniowych.',
            'Sądzę, że biblioteka jest zamknięta dla czytelników z powodu remontu dachu.'
          ],
          correctIndex: 1
        }
      ],
      spatialTasks: [
        {
          before: 'Warsztaty zgromadziły grupę dorosłych słuchaczy',
          options: ['w różnym wieku', 'w strojach sportowych', 'na korytarzu'],
          answer: 'w różnym wieku',
          after: '.'
        },
        {
          before: 'Uczestnicy siedzą',
          options: ['przy okrągłym stole', 'na niebieskich pufach', 'przy oknie'],
          answer: 'przy okrągłym stole',
          after: ', co sprzyja swobodnej dyskusji i współpracy.'
        },
        {
          before: 'Prowadząca stoi',
          options: ['z markerem w dłoni', 'za regałem z książkami', 'tyłem do tablicy'],
          answer: 'z markerem w dłoni',
          after: 'i omawia kolejne etapy schematu.'
        },
        {
          before: '',
          options: ['Na tablicy suchościeralnej', 'Na ekranie laptopa', 'Na ścianie w tle'],
          answer: 'Na tablicy suchościeralnej',
          after: 'widać kolorowe figury geometryczne połączone strzałkami.'
        },
        {
          before: 'Wzdłuż ścian biblioteki ustawiono wysokie drewniane',
          options: ['regały z książkami', 'szafy serwerowe', 'ławki szkolne'],
          answer: 'regały z książkami',
          after: '.'
        },
        {
          before: 'Po lewej stronie w tle urządzono przytulny',
          options: ['kącik wypoczynkowy', 'bufet kawowy', 'punkt informacyjny'],
          answer: 'kącik wypoczynkowy',
          after: 'z niebieskimi fotelami.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jak oceniasz atmosferę panującą podczas warsztatów przedstawionych na ilustracji? Odwołaj się do mowy ciała uczestników oraz aranżacji przestrzeni.',
          cliche: 'Atmosfera jest bardzo otwarta i sprzyja współpracy, ponieważ uczestnicy siedzą przy okrągłym stole, aktywnie notują, a jasna biblioteka z wygodnym kącikiem wypoczynkowym zapewnia komfort.'
        },
        {
          question: 'Czy nauka w grupach zróżnicowanych wiekowo przynosi więcej korzyści niż zajęcia wyłącznie wśród rówieśników? Uzasadnij swoje stanowisko.',
          cliche: 'Moim zdaniem grupy zróżnicowane wiekowo przynoszą ogromną wartość, ponieważ łączą świeże spojrzenie i znajomość technologii młodszych osób z praktycznym doświadczeniem starszego pokolenia.'
        }
      ]
    }
  }
);
