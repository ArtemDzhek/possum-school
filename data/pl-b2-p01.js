window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_B2_01',
    course: 'pl-b2',
    pakiet: 1,
    clusterIndex: 1,
    title: 'Klaster 1: Rynek pracy, negocjacje i rozmowa kwalifikacyjna',
    subtitle: 'Ринок праці, переговори та співбесіда',
    duration: '30–40 хв',
    media: './media/b2_job_interview_negotiation.jpg',
    module1: {
      vocab: [
        {
          term: 'rozmowa kwalifikacyjna',
          translation: 'співбесіда',
          example: 'zaprosić na rozmowę kwalifikacyjną, przebieg rozmowy'
        },
        {
          term: 'zakres obowiązków',
          translation: 'коло обов\'язків',
          example: 'określić zakres obowiązków'
        },
        {
          term: 'umowa o pracę / umowa zlecenie / kontrakt B2B',
          translation: 'трудовий договір / договір доручення / B2B-контракт',
          example: 'wybór między stabilną umową o pracę a elastycznym kontraktem B2B'
        },
        {
          term: 'okres próbny / okres wypowiedzenia',
          translation: 'випробувальний термін / строк попередження про звільнення',
          example: 'analizować kwestię płatnego urlopu oraz okresu wypowiedzenia'
        },
        {
          term: 'wynagrodzenie zasadnicze i premia uznaniowa',
          translation: 'базовий оклад і премія на розсуд роботодавця',
          example: 'omówić wynagrodzenie zasadnicze oraz warunki premiowania'
        },
        {
          term: 'świadczenia pozapłacowe (benefity)',
          translation: 'негрошові бонуси (соцпакет)',
          example: 'pakiet medyczny i karta sportowa jako świadczenia pozapłacowe'
        },
        {
          term: 'kwalifikacje i kompetencje miękkie',
          translation: 'кваліфікація та м\'які навички',
          example: 'łączyć twarde kwalifikacje z kompetencjami miękkimi'
        },
        {
          term: 'awans zawodowy / wypalenie zawodowe',
          translation: 'кар\'єрне зростання / професійне вигорання',
          example: 'możliwości awansu zawodowego w strukturach firmy'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Współczesna rozmowa kwalifikacyjna coraz rzadziej przypomina jednostronne przesłuchanie, a coraz częściej przybiera formę partnerskich negocjacji. Doświadczeni rekruterzy zwracają uwagę nie tylko na twarde kompetencje zapisane w życiorysie, lecz także na sposób argumentacji oraz opanowanie kandydata. Gdyby kandydat ograniczył się wyłącznie do powtarzania informacji z CV, prawdopodobnie nie wyróżniłby się na tle innych aplikujących. Zamiast tego warto odwołać się do konkretnych projektów, wyjaśniając, jakie przeszkody udało się pokonać i jakie wnioski wyciągnięto z ewentualnych niepowodzeń. Równie istotnym etapem spotkania jest omówienie warunków zatrudnienia. W Polsce kandydaci często stają przed wyborem między stabilną umową o pracę a bardziej elastycznym kontraktem B2B. Przed podjęciem ostatecznej decyzji należy dokładnie przeanalizować nie tylko stawkę netto, ale również kwestię płatnego urlopu, okresu wypowiedzenia oraz możliwości rozwoju w strukturach firmy.”',
      questions: [
        {
          statement: 'Współczesna rekrutacja opiera się wyłącznie na weryfikacji danych zawartych w CV.',
          correctIndex: 1,
          explanation: 'Fałsz — rekruterzy zwracają uwagę także na sposób argumentacji, opanowanie oraz wnioski z projektów.'
        },
        {
          statement: 'Kandydat powinien unikać wspominania o trudnościach napotkanych w poprzednich projektach.',
          correctIndex: 1,
          explanation: 'Fałsz — warto wyjaśnić, jakie przeszkody udało się pokonać i jakie wnioski wyciągnięto z niepowodzeń.'
        },
        {
          statement: 'W tekście wspomniano, że kontrakt B2B gwarantuje w Polsce dłuższy płatny urlop niż umowa o pracę.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście wskazano jedynie konieczność przeanalizowania kwestii płatnego urlopu.'
        }
      ],
      openQuestion: {
        question: 'Dlaczego zdaniem autora tekstu nie warto ograniczać się na rozmowie do streszczania własnego życiorysu?',
        sampleAnswer:
          'Ponieważ samo streszczanie CV nie pozwala wyróżnić się spośród innych aplikujących; warto zamiast tego pokazać sposób argumentacji, opanowanie oraz opisać konkretne projekty i wnioski z wyciągniętych niepowodzeń.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Tryb przypuszczający (Умовний спосіб — gdybym... to bym...):\n' +
        'На рівні B2 частка -by приєднується до особових закінчень дієслова в минулому часі (zrobiłbym, zrobiłabyś, podjęlibyśmy) або до сполучника gdyby (gdybym dostał, gdybyśmy podpisali). Наголос падає на 3-й склад від кінця: zro-BIŁ-bym, pod-pi-SA-li-by-śmy!\n\n' +
        '2) Imiesłowy przysłówkowe (Дієприслівники на -ąc та -wszy / -łszy):\n' +
        '• Współczesny (-ąc — одночасна дія): wyjaśniają → wyjaśniając, analizują → analizując.\n' +
        '• Uprzedni (-wszy / -łszy — попередня дія від доконаного виду): przeczytać → przeczytawszy, zjeść → zjadłszy.\n' +
        '• Правило іспиту B2: підмет у головному реченні та в дієприслівниковому звороті мусить бути однаковим!',
      step2a: {
        fillExercises: [
          {
            prompt: 'Gdyby kandydat (przygotować się) ___________ lepiej do rozmowy, nie miałby problemów z odpowiedzią.',
            answers: ['przygotował się', 'przygotowałaby się']
          },
          {
            prompt: 'Gdybyśmy podpisali kontrakt B2B, (musieć) ___________ samodzielnie rozliczać podatki.',
            answers: ['musielibyśmy', 'musiałybyśmy']
          },
          {
            prompt: 'Czy (zgodzić się) ___________ Pan na zmianę zakresu obowiązków, gdyby firma zaoferowała wyższą premię?',
            answers: ['zgodziłby się']
          },
          {
            prompt: 'Gdyby rekruterzy nie zauważyli jego potencjału, nie (zaproponować) ___________ mu drugiego etapu.',
            answers: ['zaproponowaliby']
          },
          {
            prompt: 'Na Pańskim miejscu (przeanalizować) ___________ dokładnie wszystkie zapisy w umowie o pracę.',
            answers: ['przeanalizowałbym', 'przeanalizowałabym']
          }
        ],
        clozeExercises: [
          {
            before: 'Wybór optymalnej formy zatrudnienia rzadko bywa prosty,',
            options: ['tym bardziej że', 'jakkolwiek', 'mimo to'],
            answer: 'tym bardziej że',
            after: 'wiąże się ze zróżnicowanymi zobowiązaniami podatkowymi.'
          },
          {
            before: '',
            options: ['W związku z tym', 'O ile', 'Niemniej jednak'],
            answer: 'O ile',
            after: 'kontrakt B2B oferuje wyższe wynagrodzenie na rękę, o tyle pozbawia pracownika gwarancji kodeksowego okresu wypowiedzenia.'
          },
          {
            before: '',
            options: ['Wskutek tego', 'Z tego względu', 'Co prawda'],
            answer: 'Z tego względu',
            after: 'przed podpisaniem umowy należy dokładnie sprecyzować zakres obowiązków,'
          },
          {
            before: '',
            options: ['aczkolwiek', 'aby', 'pomimo'],
            answer: 'aby',
            after: 'uniknąć ewentualnych rozczarowań w przyszłości.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Chcę więcej kasy i lepszy gabinet.',
            options: [
              'Oczekuję podwyższenia wynagrodzenia zasadniczego oraz zapewnienia odpowiednich warunków lokalowych.',
              'Zależy mi na większej forsie i ładniejszym pokoju do roboty.',
              'Chciałbym dostać lepszą pensję oraz większy stół biurowy.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Szef dał mi za dużo roboty i chyba rzucę tę pracę.',
            options: [
              'Przełożony dał mi za dużo zadań, więc zaraz stąd ucieknę.',
              'Ze względu na nadmierne rozszerzenie zakresu obowiązków rozważam rozwiązanie umowy o pracę.',
              'Praca jest zbyt ciężka, dlatego przestanę przychodzić do biura.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Na rozmowie gadaliśmy o premii i benefitach.',
            options: [
              'Podczas rozmowy kwalifikacyjnej poruszono kwestię premii uznaniowej oraz świadczeń pozapłacowych.',
              'Na spotkaniu rekruter opowiadał mi o różnych dodatkach do wypłaty.',
              'W trakcie przesłuchania negocjowaliśmy darmowe karnety na siłownię.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Podczas rozmowy kwalifikacyjnej kandydat wykazał się dużym opanowaniem,', isError: false },
            {
              text: 'niemniej',
              isError: true,
              options: ['niemniej jednak', 'dlatego', 'ponieważ'],
              correct: 'niemniej jednak',
              explanation: 'Частка „niemniej” у ролі сполучника в офіційному стилі B2 вимагає „jednak” („niemniej jednak” / „jednakże”).'
            },
            { text: 'nie potrafił precyzyjnie określić swoich oczekiwań finansowych. Rekruterzy zapytali go o powody zmiany zatrudnienia', isError: false },
            {
              text: 'dlatego że',
              isError: true,
              options: [', dlatego że', 'dlatego, że', 'ponieważ,'],
              correct: ', dlatego że',
              explanation: 'Перед складним підрядним сполучником причини обовʼязково ставиться кома: „..., dlatego że”.'
            },
            { text: 'zależało im na weryfikacji stabilności zawodowej. Po zakończeniu spotkania kandydat podziękował za zaproszenie, oczekując na', isError: false },
            {
              text: 'informacje zwrotną',
              isError: true,
              options: ['informację zwrotną', 'informacji zwrotnej', 'informacją zwrotną'],
              correct: 'informację zwrotną',
              explanation: 'Знахідний відмінок (Biernik) однини жіночого роду вимагає закінчення -ę: „informację zwrotną”.'
            },
            { text: 'ze strony działu kadr.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Wstęp i pierwszy plan',
          options: [
            'Ilustracja przedstawia rozmowę kwalifikacyjną w nowoczesnym biurze; przy drewnianym stole siedzi kandydat w marynarce smart casual oraz dwoje rekruterów — kobieta z laptopem i mężczyzna z notatnikiem.',
            'Na obrazku widzimy czterech pracowników korporacji kłócących się przy metalowym stoliku w stołówce pracowniczej.',
            'Na pierwszym planie znajduje się lekarz rozmawiający z pacjentem w gabinecie lekarskim.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Mężczyzna pisze na maszynie do pisania, a kobieta pije kawę z dużego kubka termicznego.',
            'Kandydat gestykuluje prawą dłonią, omawiając leżące na stole CV, podczas gdy rekruterka uważnie go słucha, a siedzący obok mężczyzna sporządza notatki; na blacie stoją też szklanki z wodą.',
            'Uczestnicy spotkania podpisują wspólnie wielką umowę i wznoszą toast kieliszkami szampana.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'W tle za szklaną ścianą widać przestrzeń biurową typu open space, a w samej sali konferencyjnej stoi flipchart z wykresem oraz okazała roślina doniczkowa, co podkreśla profesjonalną atmosferę.',
            'Za oknem rozciąga się widok na las sosnowy, a w rogu pokoju pali się kominek.',
            'Na ścianach widać liczne plakaty filmowe oraz instrumenty muzyczne świadczące o artystycznym charakterze spotkania.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst egzaminacyjny B2',
          options: [
            'Moim zdaniem spotkanie to ma charakter burzliwej kłótni o zaległe wynagrodzenie za nadgodziny.',
            'Uważam, że opanowanie kandydata oraz partnerska postawa rekruterów dowodzą wysokiej kultury organizacyjnej przedsiębiorstwa, sprzyjającej merytorycznym negocjacjom.',
            'W mojej ocenie kandydat natychmiast opuści salę, ponieważ rekruterzy wyglądają na znudzonych i nieprzygotowanych.'
          ],
          correctIndex: 1
        }
      ],
      spatialTasks: [
        {
          before: '',
          options: ['Na pierwszym planie', 'Za szklaną ścianą', 'W głębi pomieszczenia'],
          answer: 'Na pierwszym planie',
          after: 'przy stole widzimy kandydata ubiegającego się o stanowisko.'
        },
        {
          before: 'Rekruterzy siedzą',
          options: ['naprzeciwko', 'za', 'nad'],
          answer: 'naprzeciwko',
          after: 'rozmówcy i uważnie słuchają jego argumentów.'
        },
        {
          before: 'Rozmowa',
          options: ['wydaje się', 'na pewno nie', 'rzadko'],
          answer: 'wydaje się',
          after: 'przebiegać w bardzo konstruktywnej atmosferze.'
        },
        {
          before: 'Mężczyzna trzymający długopis to',
          options: ['najpewniej', 'wcale nie', 'nigdy'],
          answer: 'najpewniej',
          after: 'kierownik działu HR.'
        },
        {
          before: '',
          options: ['Za szklaną ścianą', 'Pod stołem', 'Na suficie'],
          answer: 'Za szklaną ścianą',
          after: 'widać inne biurka oraz pracowników firmy.'
        },
        {
          before: '',
          options: ['W głębi pomieszczenia', 'Na pierwszym planie', 'Przed drzwiami'],
          answer: 'W głębi pomieszczenia',
          after: 'po prawej stronie znajduje się flipchart z wykresem oraz duża roślina doniczkowa.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jak sądzisz, o czym w tym momencie rozmawiają uczestnicy spotkania? Uzasadnij swoją opinię na podstawie szczegółów widocznych na obrazku.',
          cliche: 'Moim zdaniem uczestnicy omawiają doświadczenie zawodowe kandydata zapisane w CV oraz zakres obowiązków, ponieważ na stole leżą dokumenty, a rekruter zapisuje kluczowe informacje w notatniku.'
        },
        {
          question: 'Czy wolisz stabilną umowę o pracę, czy większą swobodę finansową i czasową, jaką daje własna działalność (B2B)? Przedstaw po dwa argumenty za każdym rozwiązaniem.',
          cliche: 'Z jednej strony umowa o pracę zapewnia płatny urlop i stabilność zatrudnienia, z drugiej zaś kontrakt B2B daje wyższe wynagrodzenie netto oraz elastyczność.'
        }
      ]
    }
  },
  {
    id: 'LESSON_B2_02',
    course: 'pl-b2',
    pakiet: 1,
    clusterIndex: 2,
    title: 'Klaster 2: Zdrowie, profilaktyka i konsultacja lekarska',
    subtitle: 'Здоров\'я, профілактика та консультація лікаря',
    duration: '30–40 хв',
    media: './media/b2_medical_consultation_doctor_patient.jpg',
    module1: {
      vocab: [
        {
          term: 'badania profilaktyczne / kontrolne',
          translation: 'профілактичні / контрольні обстеження',
          example: 'wykonywać regularne badania profilaktyczne'
        },
        {
          term: 'wyniki badań laboratoryjnych',
          translation: 'результати лабораторних аналізів',
          example: 'omówić wyniki badań laboratoryjnych podczas wizyty'
        },
        {
          term: 'skierowanie do poradni specjalistycznej',
          translation: 'направлення до профільного спеціаліста',
          example: 'wystawić skierowanie na dalszą diagnostykę'
        },
        {
          term: 'recepta elektroniczna (e-recepta) i dawkowanie',
          translation: 'електронний рецепт і дозування',
          example: 'wykupić leki na podstawie e-recepty'
        },
        {
          term: 'ciśnienie tętnicze / ciśnieniomierz',
          translation: 'артеріальний тиск / тонометр',
          example: 'kontrolować wahania ciśnienia tętniczego'
        },
        {
          term: 'objawy przewlekłe / dolegliwości',
          translation: 'хронічні симптоми / нездужання',
          example: 'zgłosić lekarzowi uciążliwe dolegliwości'
        },
        {
          term: 'zwolnienie lekarskie (L4)',
          translation: 'лікарняний лист',
          example: 'wystawić zaświadczenie o czasowej niezdolności do pracy'
        },
        {
          term: 'odporność organizmu / niedobór witamin',
          translation: 'імунітет організму / дефіцит вітамінів',
          example: 'wzmacniać odporność organizmu poprzez zbilansowaną dietę'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Regularne badania profilaktyczne pozwalają wykryć wiele schorzeń na wczesnym etapie, zanim jeszcze pojawią się uciążliwe dolegliwości. Niestety, w natłoku codziennych obowiązków wizyta u lekarza bywa odkładana na później, aż do momentu, gdy organizm zaczyna wysyłać wyraźne sygnały ostrzegawcze, takie jak przewlekłe zmęczenie czy wahania ciśnienia tętniczego. Podczas konsultacji lekarskiej kluczowa jest otwarta komunikacja między specjalistą a pacjentem. Dokładne omówienie wyników morfologii oraz wskazanie norm na ekranie monitora pomaga pacjentowi zrozumieć, z czego wynikają zalecenia dotyczące zmiany trybu życia. Warto pamiętać, że samo wykupienie leków na podstawie e-recepty nie zastąpi zbilansowanej diety, regularnej aktywności fizycznej ani odpowiedniej higieny snu. W polskim systemie opieki zdrowotnej lekarz pierwszego kontaktu może wystawić skierowanie na dalszą diagnostykę, o ile uzna, że podstawowe badania wymagają pogłębionej konsultacji.”',
      questions: [
        {
          statement: 'Regularne badania profilaktyczne pozwalają zdiagnozować wiele chorób jeszcze przed wystąpieniem dokuczliwych objawów.',
          correctIndex: 0,
          explanation: 'Prawda — badania pozwalają wykryć schorzenia na wczesnym etapie.'
        },
        {
          statement: 'E-recepta i regularne przyjmowanie leków całkowicie zastępują konieczność dbania o higienę snu.',
          correctIndex: 1,
          explanation: 'Fałsz — wykupienie leków nie zastąpi diety, aktywności fizycznej ani higieny snu.'
        },
        {
          statement: 'W tekście podano, jak długo w Polsce czeka się na wizytę u kardiologa po otrzymaniu skierowania.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie ma danych o czasie oczekiwania na wizytę.'
        }
      ],
      openQuestion: {
        question: 'Co według tekstu pomaga pacjentowi lepiej zrozumieć zalecenia lekarskie dotyczące zmiany trybu życia?',
        sampleAnswer:
          'Pomaga w tym dokładne omówienie wyników morfologii oraz wskazanie norm na ekranie monitora podczas konsultacji.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Strona bierna i formy bezosobowe (zostać / być + imiesłów bierny, formy na -no / -to):\n' +
        '• Доконаний вид: Wyniki badań zostały omówione. Безособово: Pacjentce zalecono zmianę diety, Wystawiono e-receptę.\n\n' +
        '2) Rekcja czasowników (керування дієслів — типові помилки україномовних!):\n' +
        '• chorować na + Biernik (chorować na grypę / na nadciśnienie)\n' +
        '• skarżyć się na + Biernik (skarżyć się na ból głowy)\n' +
        '• zapobiegać + Celownik (zapobiegać chorobom / powikłaniom — Давальний відмінок!)\n' +
        '• skierować na + Biernik (на обстеження), але skierować do + Dopełniacz (до лікаря).',
      step2a: {
        fillExercises: [
          {
            prompt: 'Lekarka wystawiła e-receptę. → Strona bierna: E-recepta ___________ przez lekarkę.',
            answers: ['została wystawiona']
          },
          {
            prompt: 'Pielęgniarka zmierzyła ciśnienie. → Forma bezosobowa: ___________ ciśnienie tętnicze.',
            answers: ['Zmierzono']
          },
          {
            prompt: 'Specjalista przeanalizował wyniki. → Strona bierna: Wyniki morfologii ___________ przez specjalistę.',
            answers: ['zostały przeanalizowane']
          },
          {
            prompt: 'Odpowiednia dieta pomaga zapobiegać (groźne choroby → Celownik) ___________.',
            answers: ['groźnym chorobom']
          },
          {
            prompt: 'Jak skutecznie zapobiegać (powikłania → Celownik) ___________ po grypie?',
            answers: ['powikłaniom']
          }
        ],
        clozeExercises: [
          {
            before: 'Wielu pacjentów ignoruje wczesne objawy przewlekłego zmęczenia,',
            options: ['co z kolei', 'chociaż', 'pomimo że'],
            answer: 'co z kolei',
            after: 'może prowadzić do poważnych powikłań kardiologicznych.'
          },
          {
            before: '',
            options: ['Zamiast', 'Dopóki', 'O ile'],
            answer: 'O ile',
            after: 'profilaktyczne badania laboratoryjne pozwalają wykryć schorzenie w początkowym stadium,'
          },
          {
            before: '',
            options: ['o tyle', 'przeto', 'jednakże'],
            answer: 'o tyle',
            after: 'ich zaniechanie zmusza lekarza do wdrożenia natychmiastowej farmakoterapii.'
          },
          {
            before: '',
            options: ['Tym samym', 'Mimo to', 'Aczkolwiek'],
            answer: 'Tym samym',
            after: 'regularne wykonywanie morfologii stanowi fundament profilaktyki zdrowotnej.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Doktor kazał mi mniej jeść i brać te tabletki.',
            options: [
              'Lekarz zalecił modyfikację nawyków żywieniowych oraz regularne przyjmowanie zaleconych farmaceutyków.',
              'Medyk powiedział, żebym schudł i kupił sobie jakieś pigułki w aptece.',
              'Doktor poprosił o dietę i łykanie leków na czczo.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Źle się czuję i muszę dostać zwolnienie z roboty.',
            options: [
              'Z powodu dolegliwości i złego stanu zdrowia wnoszę o wystawienie zaświadczenia o czasowej niezdolności do pracy (L4).',
              'Boli mnie brzuch, więc potrzebuję papierka, żeby nie iść jutro do pracy.',
              'Źle stoję ze zdrowiem, więc lekarz musi dać mi wolne na parę dni.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Zbadali mi krew i wyszły złe wyniki.',
            options: [
              'Krew została pobrana i okazało się, że parametry są całkiem do niczego.',
              'Po przeprowadzeniu rutynowej morfologii krwi stwierdzono odchylenia od obowiązujących norm referencyjnych.',
              'Pielęgniarka wbiła igłę i w laboratorium powiedzieli, że jestem chory.'
            ],
            correctIndex: 1
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Lekarka poinformowała pacjentkę, że konieczne jest wykonanie dodatkowych', isError: false },
            {
              text: 'badań ponieważ',
              isError: true,
              options: ['badań, ponieważ', 'badań ponieważ,', 'badaniom ponieważ'],
              correct: 'badań, ponieważ',
              explanation: 'Перед підрядним сполучником „ponieważ” обовʼязково ставиться кома.'
            },
            { text: 'dotychczasowa kuracja nie przyniosła oczekiwanych rezultatów. Choć pacjentka regularnie zażywała leki, wciąż skarżyła się', isError: false },
            {
              text: 'o przewlekły ból',
              isError: true,
              options: ['na przewlekły ból', 'za przewlekły ból', 'do przewlekłego bólu'],
              correct: 'na przewlekły ból',
              explanation: 'Керування дієслова: „skarżyć się na coś” + Biernik („na przewlekły ból”).'
            },
            { text: 'w klatce piersiowej. W tej sytuacji lekarz skierował ją', isError: false },
            {
              text: 'na kardiologa',
              isError: true,
              options: ['do kardiologa', 'u kardiologa', 'dla kardiologa'],
              correct: 'do kardiologa',
              explanation: 'До лікаря-спеціаліста направляємо з прийменником „do” + Dopełniacz: „skierować do kardiologa”.'
            },
            { text: 'oraz zlecił powtórzenie EKG.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Wstęp i pierwszy plan',
          options: [
            'Na pierwszym planie w jasnym gabinecie lekarskim siedzi lekarka w białym fartuchu ze stetoskopem na szyi, wskazująca długopisem na ekran komputera, oraz pacjentka słuchająca jej w skupieniu.',
            'Obrazek przedstawia salę operacyjną, w której chirurdzy przeprowadzają skomplikowany zabieg na otwartym sercu.',
            'W centralnej części widzimy aptekarkę wydającą syrop starszemu mężczyźnie przy ladzie aptecznej.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły przedmiotów',
          options: [
            'Na biurku leżą strzykawki, bandaże gipsowe oraz zestaw narzędzi chirurgicznych ze stali nierdzewnej.',
            'Na blacie biurka znajdują się rekwizyty medyczne: elektroniczny ciśnieniomierz, teczka z dokumentacją medyczną oraz bloczek recept.',
            'Na stole lekarki widać wyłącznie filiżankę kawy i stos kolorowych magazynów modowych.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i nastrój',
          options: [
            'Za oknem panuje burza śnieżna, a na korytarzu gromadzi się tłum zniecierpliwionych pacjentów.',
            'W głębi gabinetu pod ścianą stoi kozetka lekarska, nad którą wisi plakat anatomiczny, a przez okno wpada dzienne światło, tworząc atmosferę profesjonalnej, spokojnej konsultacji.',
            'W tle widoczne są łóżka szpitalne z podłączonymi respiratorami i monitorami funkcji życiowych.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst egzaminacyjny B2',
          options: [
            'Wyraz twarzy pacjentki oraz brak pośpiechu sugerują, że jest to planowa wizyta kontrolna, podczas której specjalista kładzie nacisk na profilaktykę i edukację zdrowotną.',
            'Uważam, że pacjentka znajduje się w stanie zagrożenia życia i powinna zostać natychmiast przewieziona na oddział ratunkowy.',
            'Sądzę, że lekarka nie posiada odpowiednich kwalifikacji, ponieważ posiłkuje się danymi z monitora komputerowego.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Stetoskop wisi',
          options: ['na szyi lekarki', 'na oparciu krzesła', 'pod biurkiem'],
          answer: 'na szyi lekarki',
          after: 'ubranej w biały fartuch.'
        },
        {
          before: 'Elektroniczny ciśnieniomierz leży',
          options: ['na blacie biurka', 'na kozetce lekarskiej', 'na parapecie'],
          answer: 'na blacie biurka',
          after: 'obok teczki z dokumentacją medyczną.'
        },
        {
          before: 'Kozetka lekarska znajduje się',
          options: ['w głębi gabinetu pod ścianą', 'na samym środku pokoju', 'przed drzwiami wejściowymi'],
          answer: 'w głębi gabinetu pod ścianą',
          after: 'tuż pod plakatem anatomicznym.'
        },
        {
          before: 'Lekarka wskazuje długopisem',
          options: ['na wykresy na monitorze', 'na okno za plecami', 'na zegarek na ręce'],
          answer: 'na wykresy na monitorze',
          after: 'omawiając wyniki badań.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Na podstawie wyrazu twarzy pacjentki oraz rekwizytów na biurku oceń, czy jest to nagły wypadek, czy planowana wizyta kontrolna. Uzasadnij odpowiedź.',
          cliche: 'Moim zdaniem jest to planowana wizyta kontrolna, ponieważ obie kobiety rozmawiają spokojnie, a lekarka szczegółowo analizuje wykresy wyników na monitorze.'
        },
        {
          question: 'Co Twoim zdaniem jest skuteczniejsze w walce z chorobami cywilizacyjnymi: nowoczesna farmakologia czy zmiana codziennych nawyków? Uzasadnij swoje stanowisko.',
          cliche: 'Uważam, że fundamentem profilaktyki jest zmiana nawyków żywieniowych i ruch, natomiast farmakologia stanowi niezbędne wsparcie w stadium zaawansowanym.'
        }
      ]
    }
  },
  {
    id: 'LESSON_B2_03',
    course: 'pl-b2',
    pakiet: 1,
    clusterIndex: 3,
    title: 'Klaster 3: Mieszkanie, najem okazjonalny i usterki domowe',
    subtitle: 'Житло, оказійна оренда та побутові несправності',
    duration: '30–40 хв',
    media: './media/b2_apartment_key_handover_lease.jpg',
    module1: {
      vocab: [
        {
          term: 'wynajmujący a najemca',
          translation: 'орендодавець та орендар (критична різниця на іспиті!)',
          example: 'wynajmujący przekazuje lokal najemcy'
        },
        {
          term: 'umowa najmu okazjonalnego',
          translation: 'договір оказійної оренди (з нотаріальним засвідченням)',
          example: 'zawrzeć umowę najmu okazjonalnego u notariusza'
        },
        {
          term: 'kaucja zwrotna',
          translation: 'поворотний завдаток',
          example: 'wpłacić lub potrącić kaucję przy rozwiązaniu umowy'
        },
        {
          term: 'czynsz administracyjny i opłaty licznikowe',
          translation: 'адміністративний чинш та оплата за лічильниками',
          example: 'rozliczać media według stanu liczników'
        },
        {
          term: 'protokół zdawczo-odbiorczy',
          translation: 'акт приймання-передачі приміщення',
          example: 'sporządzić protokół zdawczo-odbiorczy w dniu odbioru lokalu'
        },
        {
          term: 'usterka techniczna / awaria instalacji',
          translation: 'технічна несправність / аварія мережі',
          example: 'zgłosić usterkę techniczną właścicielowi mieszkania'
        },
        {
          term: 'odpowietrzyć grzejnik (kaloryfer)',
          translation: 'спустити повітря з радіатора',
          example: 'usunąć zapowietrzenie grzejnika przed sezonem grzewczym'
        },
        {
          term: 'przeprowadzka / rozpakować kartony',
          translation: 'переїзд / розпакувати коробки',
          example: 'wnieść kartony przeprowadzkowe z książkami i lampką'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Przekazanie kluczy do wynajmowanego mieszkania to moment, który powinien zostać poprzedzony starannym dopełnieniem formalności. W Polsce coraz większą popularnością cieszy się umowa najmu okazjonalnego, ponieważ skuteczniej zabezpiecza interesy właściciela lokalu. Zanim jednak najemca wniesie swoje kartony z rzeczami osobistymi, obie strony powinny wspólnie sporządzić protokół zdawczo-odbiorczy. Dokument ten zawiera spis wyposażenia, stan liczników mediów oraz opis ewentualnych usterek zauważonych w dniu odbioru lokalu. Dzięki temu przy rozwiązaniu umowy uniknie się nieporozumień dotyczących zwrotu kaucji. Jeżeli w mieszkaniu tuż przed wprowadzeniem się nowego lokatora pojawi się drobny problem techniczny, na przykład zapowietrzony grzejnik przed sezonem grzewczym, jego usunięcie zazwyczaj leży po stronie wynajmującego. Natomiast bieżąca konserwacja oraz drobne naprawy wynikające ze zwykłego użytkowania obciążają już najemcę.”',
      questions: [
        {
          statement: 'Protokół zdawczo-odbiorczy sporządza się dopiero w dniu wyprowadzki najemcy z mieszkania.',
          correctIndex: 1,
          explanation: 'Fałsz — protokół sporządza się wspólnie już w dniu odbioru lokalu przed wniesieniem rzeczy.'
        },
        {
          statement: 'Za usunięcie zapowietrzonego grzejnika przed wprowadzeniem się nowego lokatora zazwyczaj odpowiada wynajmujący.',
          correctIndex: 0,
          explanation: 'Prawda — usunięcie usterek przed wprowadzeniem się najemcy leży po stronie wynajmującego.'
        },
        {
          statement: 'W tekście wspomniano, że umowę najmu okazjonalnego w Polsce można zawrzeć wyłącznie na okres minimum dwóch lat.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie podano minimalnego okresu trwania umowy.'
        }
      ],
      openQuestion: {
        question: 'Jakie informacje zawiera protokół zdawczo-odbiorczy i dlaczego jego sporządzenie jest ważne?',
        sampleAnswer:
          'Dokument ten zawiera spis wyposażenia, stan liczników mediów oraz opis ewentualnych usterek w dniu odbioru lokalu, co pozwala uniknąć nieporozumień dotyczących zwrotu kaucji przy rozwiązaniu umowy.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Aspekt w trybie rozkazującym z przeczeniem (Заперечення в наказовому способі):\n' +
        'Після заперечення „nie” у наказовому способі майже завжди вживається НЕДОКОНАНИЙ вид: Podpisz umowę! → Nie podpisuj umowy! Otwórz okno! → Nie otwieraj okna!\n\n' +
        '2) Przyimki złożone z Dopełniaczem (Складні прийменники з родовим відмінком):\n' +
        'obok (поруч із), naprzeciwko (навпроти), w głębi (у глибині), z powodu (через), wskutek (внаслідок) + Dopełniacz.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Podpisz ten protokół! → Przeczenie: Nie ___________ tego protokołu zdawczo-odbiorczego!',
            answers: ['podpisuj']
          },
          {
            prompt: 'Otwórz okno w ogrzewanym pokoju! → Przeczenie: Nie ___________ okna w ogrzewanym pokoju!',
            answers: ['otwieraj']
          },
          {
            prompt: 'Wpłać kaucję przed obejrzeniem mieszkania! → Przeczenie: Nie ___________ kaucji przed obejrzeniem mieszkania!',
            answers: ['wpłacaj']
          },
          {
            prompt: 'Odpowietrz grzejnik samodzielnie! → Przeczenie: Nie ___________ grzejnika samodzielnie!',
            answers: ['odpowietrzaj']
          },
          {
            prompt: 'Wyrzuć stare kartony! → Przeczenie: Nie ___________ starych kartonów przeprowadzkowych!',
            answers: ['wyrzucaj']
          }
        ],
        clozeExercises: [
          {
            before: 'Zawarcie umowy najmu okazjonalnego staje się standardem na polskim rynku nieruchomości,',
            options: ['przede wszystkim dlatego że', 'pomimo iż', 'chociażby'],
            answer: 'przede wszystkim dlatego że',
            after: 'gwarantuje wynajmującemu szybszą egzekucję opróżnienia lokalu.'
          },
          {
            before: '',
            options: ['Co więcej', 'Jednakże', 'W przeciwieństwie do'],
            answer: 'Co więcej',
            after: 'najemca musi wskazać inny lokal, w którym będzie mógł zamieszkać w razie eksmisji.'
          },
          {
            before: '',
            options: ['Wprawdzie', 'Wskutek tego', 'Niemniej jednak'],
            answer: 'Wprawdzie',
            after: 'procedura ta wymaga wizyty u notariusza,'
          },
          {
            before: '',
            options: ['to jednak', 'skutkiem czego', 'aczkolwiek'],
            answer: 'to jednak',
            after: 'obie strony zyskują poczucie prawnego bezpieczeństwa.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Właścicielka oddała mi kaucję, bo nic nie zepsułem.',
            options: [
              'Wynajmująca zwróciła kaucję w pełnej wysokości, ponieważ w protokole zdawczo-odbiorczym nie stwierdzono żadnych zniszczeń.',
              'Baba oddała mi kasę z zaliczki, bo mieszkanie było całe i czyste.',
              'Kaucja powróciła do mojej kieszeni po sprawdzeniu wszystkich kątów w pokoju.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Kaloryfer nie grzeje i trzeba zawołać majstra.',
            options: [
              'Grzejnik ścienny uległ zapowietrzeniu, w związku z czym niezbędna jest interwencja wykwalifikowanego hydraulika.',
              'Kaloryfer jest zimny jak lód, więc musimy znaleźć jakiegoś złotą rączkę.',
              'Ogrzewanie padło i trzeba zadzwonić po jakiegoś pana od rur.'
            ],
            correctIndex: 0
          },
          {
            prompt: 'Podpisaliśmy papier i dała mi klucze do chaty.',
            options: [
              'Po dopełnieniu formalności i podpisaniu umowy najmu doszło do protokolarnego przekazania kluczy do lokalu.',
              'Złożyliśmy podpisy na świstku i wreszcie dostałem kluczyki do mieszkania.',
              'Machnęliśmy parafki na umowie i mogłem wnosić swoje manatki.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Przed podpisaniem umowy najmu lokator dokładnie obejrzał', isError: false },
            {
              text: 'mieszkanie zwracając',
              isError: true,
              options: ['mieszkanie, zwracając', 'mieszkanie zwracając,', 'mieszkaniu zwracając'],
              correct: 'mieszkanie, zwracając',
              explanation: 'Дієприслівниковий зворот на -ąc завжди відокремлюється комою: „..., zwracając uwagę”.'
            },
            { text: 'uwagę na stan techniczny urządzeń sanitarnych. Właścicielka zobowiązała się do usunięcia', isError: false },
            {
              text: 'usterki kaloryfiera',
              isError: true,
              options: ['usterki kaloryfera', 'usterki kaloryferu', 'usterkę kaloryfiera'],
              correct: 'usterki kaloryfera',
              explanation: 'Орфографія: у польській мові пишемо „kaloryfer” (без мʼякого „-fi-”), родовий відмінок: „kaloryfera”.'
            },
            { text: 'przed rozpoczęciem okresu grzewczego. W protokole zdawczo-odbiorczym zapisano', isError: false },
            {
              text: 'bieżące stany',
              isError: true,
              options: ['bieżący stan', 'bieżącego stanu', 'bieżącym stanie'],
              correct: 'bieżący stan',
              explanation: 'Стійка сполучуваність в актах: вживаємо однину „bieżący stan liczników”.'
            },
            { text: 'liczników wody i prądu.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Wstęp i pierwszy plan',
          options: [
            'Na pierwszym planie w jasnym salonie starsza kobieta wręcza pęk kluczy młodemu mężczyźnie obok stolika z umową najmu.',
            'Ilustracja przedstawia grupę studentów urządzających głośną parapetówkę w wynajętym lokalu.',
            'W centrum kadru widać agenta nieruchomości pokazującego puste mieszkanie zamożnemu małżeństwu.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły przeprowadzki',
          options: [
            'Na podłodze po lewej stronie stoją dwa kartony przeprowadzkowe z książkami i lampką biurkową, co wskazuje na proces wprowadzania się nowego lokatora.',
            'Na podłodze leżą porozrzucane walizki podróżne oraz sprzęt narciarski.',
            'W pokoju nie ma żadnych przedmiotów osobistych poza pustą szafą wnękową.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 3: Drugi plan i akcja poboczna',
          options: [
            'W tle za drzwiami widać policjanta spisującego dane awanturujących się sąsiadów.',
            'W głębi pokoju przy oknie i drzwiach balkonowych pochyla się fachowiec w stroju roboczym ze skrzynką narzędziową, sprawdzający grzejnik ścienny.',
            'Za oknem robotnicy budowlani stawiają rusztowanie na elewacji bloku mieszkalnego.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst egzaminacyjny B2',
          options: [
            'Obecność fachowca usuwającego usterkę kaloryfera w dniu przekazania kluczy świadczy o odpowiedzialnym podejściu wynajmującej do zapisów protokołu zdawczo-odbiorczego.',
            'Sądzę, że najemca natychmiast zrezygnuje z umowy z powodu fatalnego stanu technicznego instalacji grzewczej.',
            'Moim zdaniem właścicielka mieszkania próbuje zataić przed najemcą poważną awarię pieca gazowego.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Mały drewniany stolik z umową najmu stoi',
          options: ['obok', 'nad', 'za'],
          answer: 'obok',
          after: 'starszej kobiety wręczającej klucze.'
        },
        {
          before: 'Fachowiec ze skrzynką narzędziową klęczy',
          options: ['w głębi pokoju', 'na pierwszym planie', 'na balkonie'],
          answer: 'w głębi pokoju',
          after: 'tuż przy oknie i drzwiach balkonowych.'
        },
        {
          before: 'Właścicielka mieszkania stoi',
          options: ['naprzeciwko', 'pod', 'wśród'],
          answer: 'naprzeciwko',
          after: 'nowego najemcy.'
        },
        {
          before: 'Dwa kartony przeprowadzkowe z książkami stoją na podłodze',
          options: ['po lewej stronie', 'na suficie', 'za oknem'],
          answer: 'po lewej stronie',
          after: 'na pierwszym planie.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Opisz dokładnie, co dzieje się na drugim planie ilustracji i jak Twoim zdaniem ta sytuacja wiąże się z podpisaniem protokołu zdawczo-odbiorczego.',
          cliche: 'W głębi salonu przy oknie fachowiec sprawdza grzejnik ścienny, co oznacza, że usterka została zauważona i jest usuwana od razu przy przekazywaniu kluczy.'
        },
        {
          question: 'Na jakie trzy rzeczy należy zwrócić szczególną uwagę przed podpisaniem umowy najmu mieszkania w obcym kraju? Uzasadnij swój wybór.',
          cliche: 'Przede wszystkim należy sprawdzić wysokość kaucji i warunki jej zwrotu, okres wypowiedzenia umowy oraz zapisy w protokole zdawczo-odbiorczym.'
        }
      ]
    }
  }
);
