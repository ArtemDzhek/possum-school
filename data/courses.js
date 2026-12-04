const COURSES = {
  "pl-b2": {
    id: "pl-b2",
    title: "Польська мова — B2",
    shortTitle: "Польська B2",
    flag: "🇵🇱",
    mascotHint: "Впевнено крокуємо до державного іспиту B2!",
    diacritics: ["ą", "ć", "ę", "ł", "ń", "ó", "ś", "ź", "ż"],
    clusters: [
      {
        id: "LESSON_B2_01",
        number: 1,
        titleUa: "Ринок праці, переговори та співбесіда",
        titleTarget: "Rynek pracy, negocjacje i rozmowa kwalifikacyjna",
        duration: "30–40 хв",
        maxXp: 60,
        image: "./media/b2_job_interview_negotiation.jpg",
        sceneDescription: "Nowoczesna sala konferencyjna ze szklaną ścianą oddzielającą ją od biura. Przy drewnianym stole siedzi kandydat (mężczyzna ok. 32 lat w marynarce smart casual) oraz dwoje rekruterów (kobieta z otwartym laptopem oraz mężczyzna zapisujący uwagi w notatniku). Na stole leży wydrukowane CV i szklanki z wodą. W tle widać flipchart z wykresem oraz dużą roślinę doniczkową.",
        module1: {
          maxXp: 15,
          vocabLabel: "Колокації",
          vocabulary: [
            { term: "rozmowa kwalifikacyjna", translation: "співбесіда", extra: "zaprosić na rozmowę kwalifikacyjną, przebieg rozmowy" },
            { term: "zakres obowiązków", translation: "коло обов'язків", extra: "określić zakres obowiązków" },
            { term: "umowa o pracę / umowa zlecenie / kontrakt B2B", translation: "трудовий договір / договір доручення / B2B-контракт", extra: "wybór formy zatrudnienia" },
            { term: "okres próbny / okres wypowiedzenia", translation: "випробувальний термін / строк попередження про звільнення", extra: "trzymiesięczny okres wypowiedzenia" },
            { term: "wynagrodzenie zasadnicze i premia uznaniowa", translation: "базовий оклад і премія на розсуд роботодавця", extra: "negocjować wynagrodzenie zasadnicze" },
            { term: "świadczenia pozapłacowe (benefity)", translation: "негрошові бонуси (соцпакет)", extra: "pakiet świadczeń pozapłacowych" },
            { term: "kwalifikacje i kompetencje miękkie", translation: "кваліфікація та м'які навички", extra: "potwierdzić kwalifikacje i kompetencje miękkie" },
            { term: "awans zawodowy / wypalenie zawodowe", translation: "кар'єрне зростання / професійне вигорання", extra: "zapobiegać wypaleniu zawodowemu" }
          ],
          readingTitle: "Tekst do czytania (Poziom B2)",
          readingLines: [
            "Współczesna rozmowa kwalifikacyjna coraz rzadziej przypomina jednostronne przesłuchanie, a coraz częściej przybiera formę partnerskich negocjacji. Doświadczeni rekruterzy zwracają uwagę nie tylko na twarde kompetencje zapisane w życiorysie, lecz także na sposób argumentacji oraz opanowanie kandydata. Gdyby kandydat ograniczył się wyłącznie do powtarzania informacji z CV, prawdopodobnie nie wyróżniłby się na tle innych aplikujących. Zamiast tego warto odwołać się do konkretnych projektów, wyjaśniając, jakie przeszkody udało się pokonać i jakie wnioski wyciągnięto z ewentualnych niepowodzeń. Równie istotnym etapem spotkania jest omówienie warunków zatrudnienia. W Polsce kandydaci często stają przed wyborem między stabilną umową o pracę a bardziej elastycznym kontraktem B2B. Przed podjęciem ostatecznej decyzji należy dokładnie przeanalizować nie tylko stawkę netto, ale również kwestię płatnego urlopu, okresu wypowiedzenia oraz możliwości rozwoju w strukturach firmy."
          ],
          closedQuestions: [
            {
              id: "pl1_q1",
              question: "Współczesna rekrutacja opiera się wyłącznie na weryfikacji danych zawartych w CV.",
              options: ["Prawda", "Fałsz", "Brak informacji"],
              correct: "Fałsz"
            },
            {
              id: "pl1_q2",
              question: "Kandydat powinien unikać wspominania o trudnościach napotkanych w poprzednich projektach.",
              options: ["Prawda", "Fałsz", "Brak informacji"],
              correct: "Fałsz"
            },
            {
              id: "pl1_q3",
              question: "W tekście wspomniano, że kontrakt B2B gwarantuje w Polsce dłuższy płatny urlop niż umowa o pracę.",
              options: ["Prawda", "Fałsz", "Brak informacji"],
              correct: "Brak informacji"
            }
          ],
          openQuestion: {
            question: "Dlaczego zdaniem autora tekstu nie warto ograniczać się na rozmowie do streszczania własnego życiorysu?",
            modelAnswer: "Ponieważ samo streszczanie CV nie pozwala wyróżnić się spośród innych aplikujących; warto zamiast tego pokazać sposób argumentacji, opanowanie oraz opisać konkretne projekty i wnioski z wyciągniętych niepowodzeń."
          }
        },
        module2: {
          maxXp: 20,
          grammarRules: [
            {
              title: "1) Tryb przypuszczający (Умовний спосіб — gdybym... to bym...)",
              content: "На рівні B2 частка -by приєднується до особових закінчень дієслова в минулому часі (zrobiłbym, zrobiłabyś, podjęlibyśmy) або до сполучника gdyby (gdybym dostał, gdybyśmy podpisali). Наголос падає на 3-й склад від кінця: zro-BIŁ-bym, pod-pi-SA-li-by-śmy!"
            },
            {
              title: "2) Imiesłowy przysłówkowe (-ąc та -wszy / -łszy)",
              content: "Imiesłów przysłówkowy współczesny (-ąc — одночасна дія): wyjaśniają → wyjaśniając. Imiesłów przysłówkowy uprzedni (-wszy / -łszy — попередня дія, від доконаного виду): przeczytać → przeczytawszy. Підмет у головному реченні та в дієприслівниковому звороті мусить бути однаковим!"
            }
          ],
          exercise1: {
            title: "Вправа 1 (Крок 2А): Умовний спосіб та дієприслівники — коротке введення",
            items: [
              { id: "pl1_e1_1", prompt: "Gdyby kandydat (przygotować się) _____ lepiej do rozmowy, nie miałby problemów.", accepted: ["przygotował się", "przygotowal sie"] },
              { id: "pl1_e1_2", prompt: "Gdybyśmy podpisali kontrakt B2B, _____ samodzielnie rozliczać podatki.", accepted: ["musielibyśmy"] },
              { id: "pl1_e1_3", prompt: "Czy _____ Pan na zmianę zakresu obowiązków przy wyższej premii?", accepted: ["zgodziłby się", "zgodzilby sie"] },
              { id: "pl1_e1_4", prompt: "Omówiwszy warunki finansowe, strony _____ umowę o pracę.", accepted: ["podpisały", "podpisaly"] }
            ]
          },
          exercise2: {
            title: "Вправа 2 (Крок 2А): Конструктор тексту — вибір конекторів B2",
            segments: [
              { type: "text", value: "Wybór optymalnej formy zatrudnienia rzadko bywa prosty, " },
              { type: "select", id: "pl1_c1", options: ["tym bardziej że", "jakkolwiek", "mimo to"], answer: "tym bardziej że" },
              { type: "text", value: " wiąże się ze zróżnicowanymi zobowiązaniami podatkowymi. " },
              { type: "select", id: "pl1_c2", options: ["W związku z tym", "O ile", "Niemniej jednak"], answer: "O ile" },
              { type: "text", value: " kontrakt B2B oferuje wyższe wynagrodzenie na rękę, o tyle pozbawia pracownika gwarancji kodeksowego okresu wypowiedzenia. " },
              { type: "select", id: "pl1_c3", options: ["Wskutek tego", "Z tego względu", "Co prawda"], answer: "Z tego względu" },
              { type: "text", value: " przed podpisaniem umowy należy dokładnie sprecyzować zakres obowiązków, " },
              { type: "select", id: "pl1_c4", options: ["aczkolwiek", "aby", "pomimo"], answer: "aby" },
              { type: "text", value: " uniknąć ewentualnych rozczarowań w przyszłości." }
            ]
          },
          exercise3: {
            title: "Вправа 3 (Крок 2Б): Стилістичний фільтр («Підніми рівень до B2»)",
            items: [
              {
                id: "pl1_d1",
                prompt: "Chcę więcej kasy i lepszy gabinet.",
                options: [
                  "Oczekuję podwyższenia wynagrodzenia zasadniczego oraz zapewnienia odpowiednich warunków lokalowych.",
                  "Zależy mi na większej forsie i ładniejszym pokoju do roboty.",
                  "Chciałbym dostać lepszą pensję oraz większy stół biurowy."
                ],
                answer: "Oczekuję podwyższenia wynagrodzenia zasadniczego oraz zapewnienia odpowiednich warunków lokalowych."
              },
              {
                id: "pl1_d2",
                prompt: "Szef dał mi za dużo roboty i chyba rzucę tę pracę.",
                options: [
                  "Przełożony dał mi za dużo zadań, więc zaraz stąd ucieknę.",
                  "Ze względu na nadmierne rozszerzenie zakresu obowiązków rozważam rozwiązanie umowy o pracę.",
                  "Praca jest zbyt ciężka, dlatego przestanę przychodzić do biura."
                ],
                answer: "Ze względu na nadmierne rozszerzenie zakresu obowiązków rozważam rozwiązanie umowy o pracę."
              },
              {
                id: "pl1_d3",
                prompt: "Na rozmowie gadaliśmy o premii i benefitach.",
                options: [
                  "Podczas rozmowy kwalifikacyjnej poruszono kwestię premii uznaniowej oraz świadczeń pozapłacowych.",
                  "Na spotkaniu rekruter opowiadał mi o różnych dodatkach do wypłaty.",
                  "W trakcie przesłuchania negocjowaliśmy darmowe karnety na siłownię."
                ],
                answer: "Podczas rozmowy kwalifikacyjnej poruszono kwestię premii uznaniowej oraz świadczeń pozapłacowych."
              }
            ]
          },
          exercise4: {
            title: "Вправа 4 (Крок 2Б): Детектор помилок екзаменатора",
            tokens: [
              { id: "pl1_t0", text: "Podczas", isError: false },
              { id: "pl1_t1", text: "rozmowy", isError: false },
              { id: "pl1_t2", text: "kwalifikacyjnej", isError: false },
              { id: "pl1_t3", text: "kandydat", isError: false },
              { id: "pl1_t4", text: "wykazał", isError: false },
              { id: "pl1_t5", text: "się", isError: false },
              { id: "pl1_t6", text: "dużym", isError: false },
              { id: "pl1_t7", text: "opanowaniem,", isError: false },
              { id: "pl1_t8", text: "niemniej", isError: true, candidates: ["niemniej jednak", "dlatego że", "informację zwrotną"], correct: "niemniej jednak", note: "Частка «niemniej» у ролі сполучника потребує «jednak» або «jednakże»." },
              { id: "pl1_t9", text: "nie", isError: false },
              { id: "pl1_t10", text: "potrafił", isError: false },
              { id: "pl1_t11", text: "precyzyjnie", isError: false },
              { id: "pl1_t12", text: "określić", isError: false },
              { id: "pl1_t13", text: "swoich", isError: false },
              { id: "pl1_t14", text: "oczekiwań", isError: false },
              { id: "pl1_t15", text: "finansowych.", isError: false },
              { id: "pl1_t16", text: "Rekruterzy", isError: false },
              { id: "pl1_t17", text: "zapytali", isError: false },
              { id: "pl1_t18", text: "go", isError: false },
              { id: "pl1_t19", text: "o", isError: false },
              { id: "pl1_t20", text: "powody", isError: false },
              { id: "pl1_t21", text: "zmiany", isError: false },
              { id: "pl1_t22", text: "zatrudnienia", isError: true, candidates: ["zatrudnienia, dlatego że", "zatrudnienia jednakże", "zatrudnienia informację"], correct: "zatrudnienia, dlatego że", note: "Перед складним сполучником причини «dlatego że» ставиться кома." },
              { id: "pl1_t23", text: "dlatego", isError: false },
              { id: "pl1_t24", text: "że", isError: false },
              { id: "pl1_t25", text: "zależało", isError: false },
              { id: "pl1_t26", text: "im", isError: false },
              { id: "pl1_t27", text: "na", isError: false },
              { id: "pl1_t28", text: "weryfikacji", isError: false },
              { id: "pl1_t29", text: "stabilności", isError: false },
              { id: "pl1_t30", text: "zawodowej.", isError: false },
              { id: "pl1_t31", text: "Po", isError: false },
              { id: "pl1_t32", text: "zakończeniu", isError: false },
              { id: "pl1_t33", text: "spotkania", isError: false },
              { id: "pl1_t34", text: "kandydat", isError: false },
              { id: "pl1_t35", text: "podziękował", isError: false },
              { id: "pl1_t36", text: "za", isError: false },
              { id: "pl1_t37", text: "zaproszenie,", isError: false },
              { id: "pl1_t38", text: "oczekując", isError: false },
              { id: "pl1_t39", text: "na", isError: false },
              { id: "pl1_t40", text: "informacje", isError: true, candidates: ["informację zwrotną", "informacja zwrotna", "informacji zwrotnej"], correct: "informację zwrotną", note: "Biernik liczby pojedynczej rodzaju żeńskiego вимагає закінчення -ę: «informację»." },
              { id: "pl1_t41", text: "zwrotną", isError: false },
              { id: "pl1_t42", text: "ze", isError: false },
              { id: "pl1_t43", text: "strony", isError: false },
              { id: "pl1_t44", text: "działu", isError: false },
              { id: "pl1_t45", text: "kadr.", isError: false }
            ]
          }
        },
        module3: {
          maxXp: 25,
          steps4: [
            {
              step: "Крок 1: Pierwszy plan",
              options: [
                "Ilustracja przedstawia rozmowę kwalifikacyjną w nowoczesnym biurze; przy drewnianym stole siedzi kandydat w marynarce smart casual oraz dwoje rekruterów — kobieta z laptopem i mężczyzna z notatnikiem.",
                "Na obrazku widzimy czterech pracowników korporacji kłócących się przy metalowym stoliku w stołówce pracowniczej.",
                "Na pierwszym planie znajduje się lekarz rozmawiający z pacjentem w gabinecie lekarskim."
              ],
              correct: "Ilustracja przedstawia rozmowę kwalifikacyjną w nowoczesnym biurze; przy drewnianym stole siedzi kandydat w marynarce smart casual oraz dwoje rekruterów — kobieta z laptopem i mężczyzna z notatnikiem."
            },
            {
              step: "Крок 2: Szczegóły i czynności",
              options: [
                "Mężczyzna pisze na maszynie do pisania, a kobieta pije kawę z dużego kubka termicznego.",
                "Kandydat gestykuluje prawą dłonią, omawiając leżące na stole CV, podczas gdy rekruterka uważnie go słucha, a siedzący obok mężczyzna sporządza notatki; na blacie stoją też szklanki z wodą.",
                "Uczestnicy spotkania podpisują wspólnie wielką umowę i wznoszą toast kieliszkami szampana."
              ],
              correct: "Kandydat gestykuluje prawą dłonią, omawiając leżące na stole CV, podczas gdy rekruterka uważnie go słucha, a siedzący obok mężczyzna sporządza notatki; na blacie stoją też szklanki z wodą."
            },
            {
              step: "Крок 3: Tło i atmosfera",
              options: [
                "W tle za szklaną ścianą widać przestrzeń biurową typu open space, a w samej sali konferencyjnej stoi flipchart z wykresem oraz okazała roślina doniczkowa, co podkreśla profesjonalną atmosferę.",
                "Za oknem rozciąga się widok na las sosnowy, a w rogu pokoju pali się kominek.",
                "Na ścianach widać liczne plakaty filmowe oraz instrumenty muzyczne świadczące o artystycznym charakterze spotkania."
              ],
              correct: "W tle za szklaną ścianą widać przestrzeń biurową typu open space, a w samej sali konferencyjnej stoi flipchart z wykresem oraz okazała roślina doniczkowa, co podkreśla profesjonalną atmosferę."
            },
            {
              step: "Крок 4: Własna opinia i kontekst",
              options: [
                "Moim zdaniem spotkanie to ma charakter burzliwej kłótni o zaległe wynagrodzenie za nadgodziny.",
                "Uważam, że opanowanie kandydata oraz partnerska postawa rekruterów dowodzą wysokiej kultury organizacyjnej przedsiębiorstwa, sprzyjającej merytorycznym negocjacjom.",
                "W mojej ocenie kandydat natychmiast opuści salę, ponieważ rekruterzy wyglądają na znudzonych i nieprzygotowanych."
              ],
              correct: "Uważam, że opanowanie kandydata oraz partnerska postawa rekruterów dowodzą wysokiej kultury organizacyjnej przedsiębiorstwa, sprzyjającej merytorycznym negocjacjom."
            }
          ],
          speakingQuestions: [
            {
              question: "Jak sądzisz, o czym w tym momencie rozmawiają uczestnicy spotkania? Uzasadnij swoją opinię na podstawie szczegółów widocznych na obrazku.",
              cliches: "Wydaje się, że... / Na podstawie widocznych na stole dokumentów można przypuszczać, iż...",
              arguments: "Na stole leży wydrukowane CV, a kandydat omawia swoje doświadczenie, podczas gdy rekruterzy notują spostrzeżenia."
            },
            {
              question: "Czy wolisz stabilną umowę o pracę, czy większą swobodę finansową i czasową, jaką daje własna działalność (B2B)? Przedstaw po dwa argumenty za każdym rozwiązaniem.",
              cliches: "Z jednej strony... / Z drugiej strony... / Biorąc pod uwagę stabilność...",
              arguments: "Umowa o pracę daje płatny urlop i okres wypowiedzenia; B2B pozwala na wyższe stawki i elastyczne rozliczenia."
            }
          ],
          spatialTask: {
            title: "Інтерактивне завдання: Просторова та модальна лексика",
            bank: ["na pierwszym planie", "naprzeciwko", "za szklaną ścianą", "najpewniej", "wydaje się, że", "w głębi pomieszczenia"],
            items: [
              { id: "pl1_s1", prompt: "_____ przy stole widzimy kandydata ubiegającego się o stanowisko.", answer: "na pierwszym planie" },
              { id: "pl1_s2", prompt: "Rekruterzy siedzą _____ rozmówcy i uważnie słuchają jego argumentów.", answer: "naprzeciwko" },
              { id: "pl1_s3", prompt: "Rozmowa _____ przebiegać w bardzo konstruktywnej atmosferze.", answer: "wydaje się, że" },
              { id: "pl1_s4", prompt: "Mężczyzna trzymający długopis to _____ kierownik działu HR.", answer: "najpewniej" },
              { id: "pl1_s5", prompt: "_____ widać inne biurka oraz pracowników firmy.", answer: "za szklaną ścianą" },
              { id: "pl1_s6", prompt: "_____ po prawej stronie znajduje się flipchart z wykresem oraz duża roślina doniczkowa.", answer: "w głębi pomieszczenia" }
            ]
          }
        }
      },
      {
        id: "LESSON_B2_02",
        number: 2,
        titleUa: "Здоров'я, профілактика та консультація лікаря",
        titleTarget: "Zdrowie, profilaktyka i konsultacja lekarska",
        duration: "30–40 хв",
        maxXp: 60,
        image: "./media/b2_medical_consultation_doctor_patient.jpg",
        sceneDescription: "Jasny gabinet lekarski. Za biurkiem siedzi lekarka w białym fartuchu ze stetoskopem na szyi i wskazuje długopisem na wykresy badań na monitorze komputera. Naprzeciwko siedzi pacjentka (ok. 35 lat), uważnie słuchająca wyjaśnień. Na biurku leży elektroniczny ciśnieniomierz, teczka z dokumentacją medyczną oraz bloczek recept. W tle widoczna jest kozetka lekarska, plakat anatomiczny na ścianie oraz okno.",
        module1: {
          maxXp: 15,
          vocabLabel: "Колокації",
          vocabulary: [
            { term: "badania profilaktyczne / kontrolne", translation: "профілактичні / контрольні обстеження", extra: "wykonywać regularne badania profilaktyczne" },
            { term: "wyniki badań laboratoryjnych", translation: "результати лабораторних аналізів", extra: "omówić wyniki badań laboratoryjnych" },
            { term: "skierowanie do poradni specjalistycznej", translation: "направлення до профільного спеціаліста", extra: "wystawić skierowanie do poradni" },
            { term: "recepta elektroniczna (e-recepta) i dawkowanie", translation: "електронний рецепт і дозування", extra: "wykupić e-receptę i przestrzegać dawkowania" },
            { term: "ciśnienie tętnicze / ciśnieniomierz", translation: "артеріальний тиск / тонометр", extra: "kontrolować ciśnienie tętnicze" },
            { term: "objawy przewlekłe / dolegliwości", translation: "хронічні симптоми / нездужання", extra: "łagodzić przewlekłe dolegliwości" },
            { term: "zwolnienie lekarskie (L4)", translation: "лікарняний лист", extra: "otrzymać zwolnienie lekarskie (L4)" },
            { term: "odporność organizmu / niedobór witamin", translation: "імунітет організму / дефіцит вітамінів", extra: "wzmocnić odporność organizmu" }
          ],
          readingTitle: "Tekst do czytania (Poziom B2)",
          readingLines: [
            "Regularne badania profilaktyczne pozwalają wykryć wiele schorzeń na wczesnym etapie, zanim jeszcze pojawią się uciążliwe dolegliwości. Niestety, w natłoku codziennych obowiązków wizyta u lekarza bywa odkładana na później, aż do momentu, gdy organizm zaczyna wysyłać wyraźne sygnały ostrzegawcze, takie jak przewlekłe zmęczenie czy wahania ciśnienia tętniczego. Podczas konsultacji lekarskiej kluczowa jest otwarta komunikacja między specjalistą a pacjentem. Dokładne omówienie wyników morfologii oraz wskazanie norm na ekranie monitora pomaga pacjentowi zrozumieć, z czego wynikają zalecenia dotyczące zmiany trybu życia. Warto pamiętać, że samo wykupienie leków na podstawie e-recepty nie zastąpi zbilansowanej diety, regularnej aktywności fizycznej ani odpowiedniej higieny snu. W polskim systemie opieki zdrowotnej lekarz pierwszego kontaktu może wystawić skierowanie na dalszą diagnostykę, o ile uzna, że podstawowe badania wymagają pogłębionej konsultacji."
          ],
          closedQuestions: [
            {
              id: "pl2_q1",
              question: "Regularne badania profilaktyczne pozwalają zdiagnozować wiele chorób jeszcze przed wystąpieniem dokuczliwych objawów.",
              options: ["Prawda", "Fałsz", "Brak informacji"],
              correct: "Prawda"
            },
            {
              id: "pl2_q2",
              question: "E-recepta i regularne przyjmowanie leków całkowicie zastępują konieczność dbania o higienę snu.",
              options: ["Prawda", "Fałsz", "Brak informacji"],
              correct: "Fałsz"
            },
            {
              id: "pl2_q3",
              question: "W tekście podano, jak długo w Polsce czeka się na wizytę u kardiologa po otrzymaniu skierowania.",
              options: ["Prawda", "Fałsz", "Brak informacji"],
              correct: "Brak informacji"
            }
          ],
          openQuestion: {
            question: "Co według tekstu pomaga pacjentowi lepiej zrozumieć zalecenia lekarskie dotyczące zmiany trybu życia?",
            modelAnswer: "Pomaga w tym dokładne omówienie wyników morfologii oraz wskazanie norm na ekranie monitora podczas konsultacji."
          }
        },
        module2: {
          maxXp: 20,
          grammarRules: [
            {
              title: "1) Strona bierna i formy bezosobowe (-no / -to)",
              content: "Доконаний вид: zostać + imiesłów (Wyniki badań zostały omówione). Недоконаний вид: być + imiesłów (Pacjentka jest badana). Безособові форми на -no / -to: Pacjentce zalecono zmianę diety, Wystawiono e-receptę."
            },
            {
              title: "2) Rekcja czasowników (Керування дієслів)",
              content: "chorować na + Biernik; skarżyć się na + Biernik; zapobiegać + Celownik (zapobiegać chorobom / powikłaniom); skierować na + Biernik (badania), skierować do + Dopełniacz (kardiologa)."
            }
          ],
          exercise1: {
            title: "Вправа 1 (Крок 2А): Страдальний стан, форми на -no/-to та керування",
            items: [
              { id: "pl2_e1_1", prompt: "E-recepta _____ wystawiona przez lekarkę.", accepted: ["została", "zostala"] },
              { id: "pl2_e1_2", prompt: "Pacjentce _____ e-receptę (forma na -no/-to).", accepted: ["wystawiono"] },
              { id: "pl2_e1_3", prompt: "Odpowiednia dieta pomaga zapobiegać groźnym _____.", accepted: ["chorobom"] },
              { id: "pl2_e1_4", prompt: "Skierowano mnie _____ kardiologa w celu dalszej diagnostyki.", accepted: ["do"] }
            ]
          },
          exercise2: {
            title: "Вправа 2 (Крок 2А): Конструктор тексту — вибір конекторів B2",
            segments: [
              { type: "text", value: "Wielu pacjentów ignoruje wczesne objawy przewlekłego zmęczenia, " },
              { type: "select", id: "pl2_c1", options: ["co z kolei", "chociaż", "pomimo że"], answer: "co z kolei" },
              { type: "text", value: " może prowadzić do poważnych powikłań kardiologicznych. " },
              { type: "select", id: "pl2_c2", options: ["Zamiast", "Dopóki", "O ile"], answer: "O ile" },
              { type: "text", value: " profilaktyczne badania laboratoryjne pozwalają wykryć schorzenie w początkowym stadium, " },
              { type: "select", id: "pl2_c3", options: ["o tyle", "przeto", "jednakże"], answer: "o tyle" },
              { type: "text", value: " ich zaniechanie zmusza lekarza do wdrożenia natychmiastowej farmakoterapii. " },
              { type: "select", id: "pl2_c4", options: ["Tym samym", "Mimo to", "Aczkolwiek"], answer: "Tym samym" },
              { type: "text", value: " regularne wykonywanie morfologii stanowi fundament profilaktyki zdrowotnej." }
            ]
          },
          exercise3: {
            title: "Вправа 3 (Крок 2Б): Стилістичний фільтр («Підніми рівень до B2»)",
            items: [
              {
                id: "pl2_d1",
                prompt: "Doktor kazał mi mniej jeść i brać te tabletki.",
                options: [
                  "Lekarz zalecił modyfikację nawyków żywieniowych oraz regularne przyjmowanie zaleconych farmaceutyków.",
                  "Medyk powiedział, żebym schudł i kupił sobie jakieś pigułki w aptece.",
                  "Doktor poprosił o dietę i łykanie leków na czczo."
                ],
                answer: "Lekarz zalecił modyfikację nawyków żywieniowych oraz regularne przyjmowanie zaleconych farmaceutyków."
              },
              {
                id: "pl2_d2",
                prompt: "Źle się czuję i muszę dostać zwolnienie z roboty.",
                options: [
                  "Z powodu dolegliwości i złego stanu zdrowia wnoszę o wystawienie zaświadczenia o czasowej niezdolności do pracy (L4).",
                  "Boli mnie brzuch, więc potrzebuję papierka, żeby nie iść jutro do pracy.",
                  "Źle stoję ze zdrowiem, więc lekarz musi dać mi wolne na parę dni."
                ],
                answer: "Z powodu dolegliwości i złego stanu zdrowia wnoszę o wystawienie zaświadczenia o czasowej niezdolności do pracy (L4)."
              },
              {
                id: "pl2_d3",
                prompt: "Zbadali mi krew i wyszły złe wyniki.",
                options: [
                  "Krew została pobrana i okazało się, że parametry są całkiem do niczego.",
                  "Po przeprowadzeniu rutynowej morfologii krwi stwierdzono odchylenia od obowiązujących norm referencyjnych.",
                  "Pielęgniarka wbiła igłę i w laboratorium powiedzieli, że jestem chory."
                ],
                answer: "Po przeprowadzeniu rutynowej morfologii krwi stwierdzono odchylenia od obowiązujących norm referencyjnych."
              }
            ]
          },
          exercise4: {
            title: "Вправа 4 (Крок 2Б): Детектор помилок екзаменатора",
            tokens: [
              { id: "pl2_t0", text: "Lekarka", isError: false },
              { id: "pl2_t1", text: "poinformowała", isError: false },
              { id: "pl2_t2", text: "pacjentkę,", isError: false },
              { id: "pl2_t3", text: "że", isError: false },
              { id: "pl2_t4", text: "konieczne", isError: false },
              { id: "pl2_t5", text: "jest", isError: false },
              { id: "pl2_t6", text: "wykonanie", isError: false },
              { id: "pl2_t7", text: "dodatkowych", isError: false },
              { id: "pl2_t8", text: "badań", isError: true, candidates: ["badań, ponieważ", "badań o ile", "badań mimo to"], correct: "badań, ponieważ", note: "Перед підрядним сполучником «ponieważ» ставиться кома." },
              { id: "pl2_t9", text: "ponieważ", isError: false },
              { id: "pl2_t10", text: "dotychczasowa", isError: false },
              { id: "pl2_t11", text: "kuracja", isError: false },
              { id: "pl2_t12", text: "nie", isError: false },
              { id: "pl2_t13", text: "przyniosła", isError: false },
              { id: "pl2_t14", text: "oczekiwanych", isError: false },
              { id: "pl2_t15", text: "rezultatów.", isError: false },
              { id: "pl2_t16", text: "Choć", isError: false },
              { id: "pl2_t17", text: "pacjentka", isError: false },
              { id: "pl2_t18", text: "regularnie", isError: false },
              { id: "pl2_t19", text: "zażywała", isError: false },
              { id: "pl2_t20", text: "leki,", isError: false },
              { id: "pl2_t21", text: "wciąż", isError: false },
              { id: "pl2_t22", text: "skarżyła", isError: false },
              { id: "pl2_t23", text: "się", isError: false },
              { id: "pl2_t24", text: "o", isError: true, candidates: ["na przewlekły ból", "do przewlekłego bólu", "nad przewlekłym bólem"], correct: "na przewlekły ból", note: "«Skarżyć się na coś + Biernik» (калька з укр. «скаржитися на» вимагає «na»)." },
              { id: "pl2_t25", text: "przewlekły", isError: false },
              { id: "pl2_t26", text: "ból", isError: false },
              { id: "pl2_t27", text: "w", isError: false },
              { id: "pl2_t28", text: "klatce", isError: false },
              { id: "pl2_t29", text: "piersiowej.", isError: false },
              { id: "pl2_t30", text: "W", isError: false },
              { id: "pl2_t31", text: "tej", isError: false },
              { id: "pl2_t32", text: "sytuacji", isError: false },
              { id: "pl2_t33", text: "zalecono", isError: false },
              { id: "pl2_t34", text: "jej", isError: true, candidates: ["jej wystawiono skierowanie", "jej zalecono skierowanie", "jej zaleca się skierowania"], correct: "jej wystawiono skierowanie", note: "Для направлення до спеціаліста уживається «wystawiono skierowanie»." },
              { id: "pl2_t35", text: "natychmiastową", isError: false },
              { id: "pl2_t36", text: "konsultację", isError: false },
              { id: "pl2_t37", text: "kardiologiczną.", isError: false }
            ]
          }
        },
        module3: {
          maxXp: 25,
          steps4: [
            {
              step: "Крок 1: Pierwszy plan",
              options: [
                "Na pierwszym planie w jasnym gabinecie lekarskim siedzi lekarka w białym fartuchu ze stetoskopem na szyi, wskazująca długopisem na ekran komputera, oraz pacjentka słuchająca jej w skupieniu.",
                "Obrazek przedstawia salę operacyjną, w której chirurdzy przeprowadzają skomplikowany zabieg na otwartym sercu.",
                "W centralnej części widzimy aptekarkę wydającą syrop starszemu mężczyźnie przy ladzie aptecznej."
              ],
              correct: "Na pierwszym planie w jasnym gabinecie lekarskim siedzi lekarka w białym fartuchu ze stetoskopem na szyi, wskazująca długopisem na ekran komputera, oraz pacjentka słuchająca jej w skupieniu."
            },
            {
              step: "Крок 2: Szczegóły przedmiotów",
              options: [
                "Na biurku leżą strzykawki, bandaże gipsowe oraz zestaw narzędzi chirurgicznych ze stali nierdzewnej.",
                "Na blacie biurka znajdują się rekwizyty medyczne: elektroniczny ciśnieniomierz, teczka z dokumentacją medyczną oraz bloczek recept.",
                "Na stole lekarki widać wyłącznie filiżankę kawy i stos kolorowych magazynów modowych."
              ],
              correct: "Na blacie biurka znajdują się rekwizyty medyczne: elektroniczny ciśnieniomierz, teczka z dokumentacją medyczną oraz bloczek recept."
            },
            {
              step: "Крок 3: Tło i nastrój",
              options: [
                "Za oknem panuje burza śnieżna, a na korytarzu gromadzi się tłum zniecierpliwionych pacjentów.",
                "W głębi gabinetu pod ścianą stoi kozetka lekarska, nad którą wisi plakat anatomiczny, a przez okno wpada dzienne światło, tworząc atmosferę profesjonalnej, spokojnej konsultacji.",
                "W tle widoczne są łóżka szpitalne z podłączonymi respiratorami i monitorami funkcji życiowych."
              ],
              correct: "W głębi gabinetu pod ścianą stoi kozetka lekarska, nad którą wisi plakat anatomiczny, a przez okno wpada dzienne światło, tworząc atmosferę profesjonalnej, spokojnej konsultacji."
            },
            {
              step: "Крок 4: Własna opinia i kontekst",
              options: [
                "Wyraz twarzy pacjentki oraz brak pośpiechu sugerują, że jest to planowa wizyta kontrolna, podczas której specjalista kładzie nacisk na profilaktykę i edukację zdrowotną.",
                "Uważam, że pacjentka znajduje się w stanie zagrożenia życia i powinna zostać natychmiast przewieziona na oddział ratunkowy.",
                "Sądzę, że lekarka nie posiada odpowiednich kwalifikacji, ponieważ posiłkuje się danymi z monitora komputerowego."
              ],
              correct: "Wyraz twarzy pacjentki oraz brak pośpiechu sugerują, że jest to planowa wizyta kontrolna, podczas której specjalista kładzie nacisk na profilaktykę i edukację zdrowotną."
            }
          ],
          speakingQuestions: [
            {
              question: "Na podstawie wyrazu twarzy pacjentki oraz rekwizytów na biurku oceń, czy jest to nagły wypadek, czy planowana wizyta kontrolna. Uzasadnij odpowiedź.",
              cliches: "Spokojny przebieg rozmowy wskazuje, że... / Zarówno postawa pacjentki, jak i wyposażenie gabinetu świadczą o...",
              arguments: "Brak pośpiechu, omawianie wyników na monitorze oraz obecność ciśnieniomierza i dokumentacji wskazują na wizytę kontrolną."
            },
            {
              question: "Co Twoim zdaniem jest skuteczniejsze w walce z chorobami cywilizacyjnymi: nowoczesna farmakologia czy zmiana codziennych nawyków? Uzasadnij swoje stanowisko.",
              cliches: "Moim zdaniem kluczowe znaczenie ma... / Farmakoterapia bywa niezbędna, jednak...",
              arguments: "Zmiana nawyków (dieta, ruch, sen) usuwa przyczyny ryzyka, a leczenie farmakologiczne wspiera terapię."
            }
          ],
          spatialTask: {
            title: "Інтерактивне завдання: Просторова та медична лексика",
            bank: ["na szyi lekarki", "na blacie biurka", "w głębi gabinetu", "na ścianie", "obok komputera", "na ekranie monitora"],
            items: [
              { id: "pl2_s1", prompt: "Stetoskop wisi _____ w białym fartuchu.", answer: "na szyi lekarki" },
              { id: "pl2_s2", prompt: "Elektroniczny ciśnieniomierz leży _____.", answer: "na blacie biurka" },
              { id: "pl2_s3", prompt: "Kozetka lekarska stoi _____ pod ścianą.", answer: "w głębi gabinetu" },
              { id: "pl2_s4", prompt: "Plakat anatomiczny wisi _____ i przedstawia budowę ciała.", answer: "na ścianie" },
              { id: "pl2_s5", prompt: "Teczka z dokumentacją medyczną spoczywa _____.", answer: "obok komputera" },
              { id: "pl2_s6", prompt: "Lekarka pokazuje wykresy długopisem _____.", answer: "na ekranie monitora" }
            ]
          }
        }
      },
      {
        id: "LESSON_B2_03",
        number: 3,
        titleUa: "Житло, оказійна оренда та побутові несправності",
        titleTarget: "Mieszkanie, najem okazjonalny i usterki domowe",
        duration: "30–40 хв",
        maxXp: 60,
        image: "./media/b2_apartment_key_handover_lease.jpg",
        sceneDescription: "Jasny salon współczesnego mieszkania z wyjściem na balkon. Na pierwszym planie starsza kobieta (właścicielka mieszkania) przekazuje klucze młodemu mężczyźnie (najemcy) obok stolika, na którym leży umowa najmu. Na podłodze stoją dwa kartony przeprowadzkowe z książkami i lampką biurkową. W tle przy oknie i drzwiach balkonowych fachowiec w stroju roboczym ze skrzynką narzędziową sprawdza grzejnik ścienny (kaloryfer).",
        module1: {
          maxXp: 15,
          vocabLabel: "Колокації",
          vocabulary: [
            { term: "wynajmujący a najemca", translation: "орендодавець та орендар", extra: "strony umowy najmu (wynajmujący i najemca)" },
            { term: "umowa najmu okazjonalnego", translation: "договір оказійної оренди", extra: "zawrzeć umowę najmu okazjonalnego" },
            { term: "kaucja zwrotna", translation: "поворотний завдаток", extra: "wpłacić lub zwrócić kaucję" },
            { term: "czynsz administracyjny i opłaty licznikowe", translation: "адміністративний чинш та оплата за лічильниками", extra: "uregulować czynsz i opłaty licznikowe" },
            { term: "protokół zdawczo-odbiorczy", translation: "акт приймання-передачі приміщення", extra: "sporządzić protokół zdawczo-odbiorczy" },
            { term: "usterka techniczna / awaria instalacji", translation: "технічна несправність / аварія мережі", extra: "usunąć usterkę techniczną" },
            { term: "odpowietrzyć grzejnik (kaloryfer)", translation: "спустити повітря з радіатора", extra: "odpowietrzyć grzejnik przed sezonem" },
            { term: "przeprowadzka / rozpakować kartony", translation: "переїзд / розпакувати коробки", extra: "rozpakować kartony po przeprowadzce" }
          ],
          readingTitle: "Tekst do czytania (Poziom B2)",
          readingLines: [
            "Przekazanie kluczy do wynajmowanego mieszkania to moment, który powinien zostać poprzedzony starannym dopełnieniem formalności. W Polsce coraz większą popularnością cieszy się umowa najmu okazjonalnego, ponieważ skuteczniej zabezpiecza interesy właściciela lokalu. Zanim jednak najemca wniesie swoje kartony z rzeczami osobistymi, obie strony powinny wspólnie sporządzić protokół zdawczo-odbiorczy. Dokument ten zawiera spis wyposażenia, stan liczników mediów oraz opis ewentualnych usterek zauważonych w dniu odbioru lokalu. Dzięki temu przy rozwiązaniu umowy uniknie się nieporozumień dotyczących zwrotu kaucji. Jeżeli w mieszkaniu tuż przed wprowadzeniem się nowego lokatora pojawi się drobny problem techniczny, na przykład zapowietrzony grzejnik przed sezonem grzewczym, jego usunięcie zazwyczaj leży po stronie wynajmującego. Natomiast bieżąca konserwacja oraz drobne naprawy wynikające ze zwykłego użytkowania obciążają już najemcę."
          ],
          closedQuestions: [
            {
              id: "pl3_q1",
              question: "Protokół zdawczo-odbiorczy sporządza się dopiero w dniu wyprowadzki najemcy z mieszkania.",
              options: ["Prawda", "Fałsz", "Brak informacji"],
              correct: "Fałsz"
            },
            {
              id: "pl3_q2",
              question: "Za usunięcie zapowietrzonego grzejnika przed wprowadzeniem się nowego lokatora zazwyczaj odpowiada wynajmujący.",
              options: ["Prawda", "Fałsz", "Brak informacji"],
              correct: "Prawda"
            },
            {
              id: "pl3_q3",
              question: "W tekście wspomniano, że umowę najmu okazjonalnego w Polsce można zawrzeć wyłącznie na okres minimum dwóch lat.",
              options: ["Prawda", "Fałsz", "Brak informacji"],
              correct: "Brak informacji"
            }
          ],
          openQuestion: {
            question: "Jakie informacje zawiera protokół zdawczo-odbiorczy i dlaczego jego sporządzenie jest ważne?",
            modelAnswer: "Dokument ten zawiera spis wyposażenia, stan liczników mediów oraz opis ewentualnych usterek w dniu odbioru lokalu, co pozwala uniknąć nieporozumień dotyczących zwrotu kaucji przy rozwiązaniu umowy."
          }
        },
        module2: {
          maxXp: 20,
          grammarRules: [
            {
              title: "1) Aspekt i tryb rozkazujący z przeczeniem",
              content: "Після заперечення «nie» у наказовому способі вживається недоконаний вид дієслова: Podpisz! → Nie podpisuj umowy bez czytania!; Otwórz! → Nie otwieraj okna!"
            },
            {
              title: "2) Przyimki złożone i przestrzenne z Dopełniaczem",
              content: "Прийменники obok, naprzeciwko, wzdłuż, w głębi, wskutek, z powodu вимагають Dopełniacza: obok małego stolika, w głębi salonu, z powodu usterki kaloryfera."
            }
          ],
          exercise1: {
            title: "Вправа 1 (Крок 2А): Заперечення в наказовому способі (недоконаний вид)",
            items: [
              { id: "pl3_e1_1", prompt: "Podpisz ten protokół! → Nie _____ tego protokołu zdawczo-odbiorczego!", accepted: ["podpisuj"] },
              { id: "pl3_e1_2", prompt: "Otwórz okno! → Nie _____ okna w ogrzewanym pokoju!", accepted: ["otwieraj"] },
              { id: "pl3_e1_3", prompt: "Wpłać kaucję! → Nie _____ kaucji przed obejrzeniem mieszkania!", accepted: ["wpłacaj", "wplacaj"] },
              { id: "pl3_e1_4", prompt: "Wyrzuć kartony! → Nie _____ starych kartonów przeprowadzkowych!", accepted: ["wyrzucaj"] }
            ]
          },
          exercise2: {
            title: "Вправа 2 (Крок 2А): Конструктор тексту — вибір конекторів B2",
            segments: [
              { type: "text", value: "Zawarcie umowy najmu okazjonalnego staje się standardem na polskim rynku nieruchomości, " },
              { type: "select", id: "pl3_c1", options: ["przede wszystkim dlatego że", "pomimo iż", "chociażby"], answer: "przede wszystkim dlatego że" },
              { type: "text", value: " gwarantuje wynajmującemu szybszą egzekucję opróżnienia lokalu. " },
              { type: "select", id: "pl3_c2", options: ["Co więcej", "Jednakże", "W przeciwieństwie do"], answer: "Co więcej" },
              { type: "text", value: " najemca musi wskazać inny lokal, w którym będzie mógł zamieszkać w razie eksmisji. " },
              { type: "select", id: "pl3_c3", options: ["Wprawdzie", "Wskutek tego", "Niemniej jednak"], answer: "Wprawdzie" },
              { type: "text", value: " procedura ta wymaga wizyty u notariusza, " },
              { type: "select", id: "pl3_c4", options: ["to jednak", "skutkiem czego", "aczkolwiek"], answer: "to jednak" },
              { type: "text", value: " obie strony zyskują poczucie prawnego bezpieczeństwa." }
            ]
          },
          exercise3: {
            title: "Вправа 3 (Крок 2Б): Стилістичний фільтр («Підніми рівень до B2»)",
            items: [
              {
                id: "pl3_d1",
                prompt: "Właścicielka oddała mi kaucję, bo nic nie zepsułem.",
                options: [
                  "Wynajmująca zwróciła kaucję w pełnej wysokości, ponieważ w protokole zdawczo-odbiorczym nie stwierdzono żadnych zniszczeń.",
                  "Baba oddała mi kasę z zaliczki, bo mieszkanie było całe i czyste.",
                  "Kaucja powróciła do mojej kieszeni po sprawdzeniu wszystkich kątów w pokoju."
                ],
                answer: "Wynajmująca zwróciła kaucję w pełnej wysokości, ponieważ w protokole zdawczo-odbiorczym nie stwierdzono żadnych zniszczeń."
              },
              {
                id: "pl3_d2",
                prompt: "Kaloryfer nie grzeje i trzeba zawołać majstra.",
                options: [
                  "Grzejnik ścienny uległ zapowietrzeniu, w związku z czym niezbędna jest interwencja wykwalifikowanego hydraulika.",
                  "Kaloryfer jest zimny jak lód, więc musimy znaleźć jakiegoś złotą rączkę.",
                  "Ogrzewanie padło i trzeba zadzwonić po jakiegoś pana od rur."
                ],
                answer: "Grzejnik ścienny uległ zapowietrzeniu, w związku z czym niezbędna jest interwencja wykwalifikowanego hydraulika."
              },
              {
                id: "pl3_d3",
                prompt: "Podpisaliśmy papier i dała mi klucze do chaty.",
                options: [
                  "Po dopełnieniu formalności i podpisaniu umowy najmu doszło do protokolarnego przekazania kluczy do lokalu.",
                  "Złożyliśmy podpisy na świstku i wreszcie dostałem kluczyki do mieszkania.",
                  "Machnęliśmy parafki na umowie i mogłem wnosić swoje manatki."
                ],
                answer: "Po dopełnieniu formalności i podpisaniu umowy najmu doszło do protokolarnego przekazania kluczy do lokalu."
              }
            ]
          },
          exercise4: {
            title: "Вправа 4 (Крок 2Б): Детектор помилок екзаменатора",
            tokens: [
              { id: "pl3_t0", text: "Przed", isError: false },
              { id: "pl3_t1", text: "podpisaniem", isError: false },
              { id: "pl3_t2", text: "umowy", isError: false },
              { id: "pl3_t3", text: "najmu", isError: false },
              { id: "pl3_t4", text: "lokator", isError: false },
              { id: "pl3_t5", text: "dokładnie", isError: false },
              { id: "pl3_t6", text: "obejrzał", isError: false },
              { id: "pl3_t7", text: "mieszkanie", isError: true, candidates: ["mieszkanie, zwracając", "mieszkanie zwracającym", "mieszkanie zwracawszy"], correct: "mieszkanie, zwracając", note: "Дієприслівниковий зворот на -ąc відокремлюється комою." },
              { id: "pl3_t8", text: "zwracając", isError: false },
              { id: "pl3_t9", text: "uwagę", isError: false },
              { id: "pl3_t10", text: "na", isError: false },
              { id: "pl3_t11", text: "stan", isError: false },
              { id: "pl3_t12", text: "techniczny", isError: false },
              { id: "pl3_t13", text: "urządzeń", isError: false },
              { id: "pl3_t14", text: "sanitarnych.", isError: false },
              { id: "pl3_t15", text: "Właścicielka", isError: false },
              { id: "pl3_t16", text: "zobowiązała", isError: false },
              { id: "pl3_t17", text: "się", isError: false },
              { id: "pl3_t18", text: "do", isError: false },
              { id: "pl3_t19", text: "usunięcia", isError: false },
              { id: "pl3_t20", text: "usterki", isError: false },
              { id: "pl3_t21", text: "kaloryfiera", isError: true, candidates: ["kaloryfera", "kaloryferu", "kaloryferowi"], correct: "kaloryfera", note: "У польській мові форма Dopełniacza — «kaloryfera» (без «-fi-»)." },
              { id: "pl3_t22", text: "przed", isError: false },
              { id: "pl3_t23", text: "rozpoczęciem", isError: false },
              { id: "pl3_t24", text: "okresu", isError: false },
              { id: "pl3_t25", text: "grzewczego.", isError: false },
              { id: "pl3_t26", text: "W", isError: false },
              { id: "pl3_t27", text: "protokole", isError: false },
              { id: "pl3_t28", text: "zdawczo-odbiorczym", isError: false },
              { id: "pl3_t29", text: "zapisano", isError: false },
              { id: "pl3_t30", text: "bieżące", isError: true, candidates: ["bieżący stan", "bieżące stany", "bieżącemu stanowi"], correct: "bieżący stan", note: "У протоколах вживається однина: «bieżący stan liczników»." },
              { id: "pl3_t31", text: "stany", isError: false },
              { id: "pl3_t32", text: "liczników", isError: false },
              { id: "pl3_t33", text: "wody", isError: false },
              { id: "pl3_t34", text: "i", isError: false },
              { id: "pl3_t35", text: "prądu.", isError: false }
            ]
          }
        },
        module3: {
          maxXp: 25,
          steps4: [
            {
              step: "Крок 1: Pierwszy plan",
              options: [
                "Na pierwszym planie w jasnym salonie starsza kobieta wręcza pęk kluczy młodemu mężczyźnie obok stolika z umową najmu.",
                "Ilustracja przedstawia grupę studentów urządzających głośną parapetówkę w wynajętym lokalu.",
                "W centrum kadru widać agenta nieruchomości pokazującego puste mieszkanie zamożnemu małżeństwu."
              ],
              correct: "Na pierwszym planie w jasnym salonie starsza kobieta wręcza pęk kluczy młodemu mężczyźnie obok stolika z umową najmu."
            },
            {
              step: "Крок 2: Szczegóły przeprowadzki",
              options: [
                "Na podłodze po lewej stronie stoją dwa kartony przeprowadzkowe z książkami i lampką biurkową, co wskazuje na proces wprowadzania się nowego lokatora.",
                "Na podłodze leżą porozrzucane walizki podróżne oraz sprzęt narciarski.",
                "W pokoju nie ma żadnych przedmiotów osobistych poza pustą szafą wnękową."
              ],
              correct: "Na podłodze po lewej stronie stoją dwa kartony przeprowadzkowe z książkami i lampką biurkową, co wskazuje na proces wprowadzania się nowego lokatora."
            },
            {
              step: "Крок 3: Drugi plan i akcja poboczna",
              options: [
                "W tle za drzwiami widać policjanta spisującego dane awanturujących się sąsiadów.",
                "W głębi pokoju przy oknie i drzwiach balkonowych pochyla się fachowiec w stroju roboczym ze skrzynką narzędziową, sprawdzający grzejnik ścienny.",
                "Za oknem robotnicy budowlani stawiają rusztowanie na elewacji bloku mieszkalnego."
              ],
              correct: "W głębi pokoju przy oknie i drzwiach balkonowych pochyla się fachowiec w stroju roboczym ze skrzynką narzędziową, sprawdzający grzejnik ścienny."
            },
            {
              step: "Крок 4: Własna opinia i kontekst",
              options: [
                "Obecność fachowca usuwającego usterkę kaloryfera w dniu przekazania kluczy świadczy o odpowiedzialnym podejściu wynajmującej do zapisów protokołu zdawczo-odbiorczego.",
                "Sądzę, że najemca natychmiast zrezygnuje z umowy z powodu fatalnego stanu technicznego instalacji grzewczej.",
                "Moim zdaniem właścicielka mieszkania próbuje zataić przed najemcą poważną awarię pieca gazowego."
              ],
              correct: "Obecność fachowca usuwającego usterkę kaloryfera w dniu przekazania kluczy świadczy o odpowiedzialnym podejściu wynajmującej do zapisów protokołu zdawczo-odbiorczego."
            }
          ],
          speakingQuestions: [
            {
              question: "Opisz dokładnie, co dzieje się na drugim planie ilustracji i jak Twoim zdaniem ta sytuacja wiąże się z podpisaniem protokołu zdawczo-odbiorczego.",
              cliches: "Na drugim planie zauważamy... / Sprawdzenie grzejnika w momencie wydania lokalu pozwala...",
              arguments: "Fachowiec sprawdza grzejnik przy oknie; usunięcie lub odnotowanie usterki przed podpisaniem protokołu chroni strony przy rozliczeniu kaucji."
            },
            {
              question: "Na jakie trzy rzeczy należy zwrócić szczególną uwagę przed podpisaniem umowy najmu mieszkania w obcym kraju? Uzasadnij swój wybór.",
              cliches: "Przede wszystkim należy zweryfikować... / Kluczową kwestią jest również...",
              arguments: "1) Wysokość i zasady zwrotu kaucji; 2) Składniki czynszu i opłaty licznikowe; 3) Okres wypowiedzenia i protokół zdawczo-odbiorczy."
            }
          ],
          spatialTask: {
            title: "Інтерактивне завдання: Просторова та житлова лексика",
            bank: ["na pierwszym planie", "obok stolika", "na podłodze", "w głębi pokoju", "przy oknie i drzwiach balkonowych", "na balkon"],
            items: [
              { id: "pl3_s1", prompt: "_____ w jasnym salonie starsza kobieta wręcza pęk kluczy młodemu mężczyźnie.", answer: "na pierwszym planie" },
              { id: "pl3_s2", prompt: "Umowa najmu leży _____.", answer: "obok stolika" },
              { id: "pl3_s3", prompt: "Dwa kartony przeprowadzkowe stoją _____ po lewej stronie.", answer: "na podłodze" },
              { id: "pl3_s4", prompt: "Fachowiec ze skrzynką narzędziową znajduje się _____.", answer: "w głębi pokoju" },
              { id: "pl3_s5", prompt: "Grzejnik ścienny sprawdzany jest _____.", answer: "przy oknie i drzwiach balkonowych" },
              { id: "pl3_s6", prompt: "Drzwi widoczne za fachowcem prowadzą _____.", answer: "na balkon" }
            ]
          }
        }
      }
    ]
  },
  "en-a1": {
    id: "en-a1",
    title: "Англійська мова — A1",
    shortTitle: "Англійська A1",
    flag: "🇬🇧",
    mascotHint: "Починаємо з простих впевнених кроків англійською!",
    diacritics: [],
    clusters: [
      {
        id: "LESSON_EN_A1_01",
        number: 1,
        titleUa: "Знайомство та кав'ярня",
        titleTarget: "Greetings & Cafe",
        duration: "25–35 хв",
        maxXp: 60,
        image: "./media/a1_cafe_greeting_friends.jpg",
        sceneDescription: "Затишна кав'ярня вдень. За круглим дерев'яним столиком сидять усміхнений чоловік у світлій сорочці (зліва) та жінка у зеленому светрі (справа). На столі стоять дві білі чашки кави, склянка води, круасан на тарілці та лежить чорний смартфон. На задньому плані видно велике світле вікно та зелену кімнатну рослину в теракотовому горщику.",
        module1: {
          maxXp: 15,
          vocabLabel: "Приклад",
          vocabulary: [
            { term: "hello / hi [хелоу / хай]", translation: "привіт", extra: "Hello! Nice to meet you." },
            { term: "name [нейм]", translation: "ім'я", extra: "My name is Alex." },
            { term: "friend [френд]", translation: "друг / подруга", extra: "Anna is my good friend." },
            { term: "coffee [кофі]", translation: "кава", extra: "I drink hot coffee in the morning." },
            { term: "water [вотер]", translation: "вода", extra: "A glass of water is on the table." },
            { term: "croissant [круасан]", translation: "круасан", extra: "This fresh croissant is very good." },
            { term: "table [тейбл]", translation: "стіл", extra: "We sit at a small wooden table." },
            { term: "phone [фоун]", translation: "телефон", extra: "My black phone is on the table." }
          ],
          readingTitle: "Діалог для читання (Рівень A1)",
          readingLines: [
            "Alex: Hello, Anna! How are you today?",
            "Anna: Hi, Alex! I am fine, thank you. And you?",
            "Alex: I am very good. Sit at this small table, please.",
            "Anna: Thank you. The coffee here is great!",
            "Alex: Yes, and the fresh croissant on the plate is for you.",
            "Anna: Oh, thanks! A glass of cold water is also good. Is this your black phone on the table?",
            "Alex: Yes, it is my phone. Let's talk!"
          ],
          closedQuestions: [
            {
              id: "en1_q1",
              question: "Alex and Anna are in a cafe.",
              options: ["True", "False", "Not given"],
              correct: "True"
            },
            {
              id: "en1_q2",
              question: "There is a cup of tea on the table.",
              options: ["True", "False", "Not given"],
              correct: "False"
            },
            {
              id: "en1_q3",
              question: "Anna is from London.",
              options: ["True", "False", "Not given"],
              correct: "Not given"
            }
          ],
          openQuestion: {
            question: "What food and drinks are on the table in the dialogue?",
            modelAnswer: "There is coffee, a glass of cold water, and a fresh croissant on the table."
          }
        },
        module2: {
          maxXp: 20,
          grammarRules: [
            {
              title: "1) Дієслово to be (бути) у теперішньому часі",
              content: "В англійському реченні обов'язково є дієслово: I am Alex; He / She / It is my friend; You / We / They are in a cafe."
            },
            {
              title: "2) Присвійні займенники my / your",
              content: "my [май] — мій, моя, моє (my name, my coffee); your [йор] — твій, ваш (your phone, your friend)."
            }
          ],
          exercise1: {
            title: "Вправа 1 (Крок 2А): Вставте am, is або are",
            items: [
              { id: "en1_e1_1", prompt: "Hello! I _____ Anna.", accepted: ["am"] },
              { id: "en1_e1_2", prompt: "Alex _____ my good friend.", accepted: ["is"] },
              { id: "en1_e1_3", prompt: "We _____ at a small wooden table.", accepted: ["are"] },
              { id: "en1_e1_4", prompt: "This _____ my new black phone.", accepted: ["is"] }
            ]
          },
          exercise2: {
            title: "Вправа 2 (Крок 2А): Конструктор діалогу — вибір зі списку",
            segments: [
              { type: "text", value: "Tom: Hi! What " },
              { type: "select", id: "en1_c1", options: ["is", "are", "am"], answer: "is" },
              { type: "text", value: " your name? Kate: My name " },
              { type: "select", id: "en1_c2", options: ["am", "is", "are"], answer: "is" },
              { type: "text", value: " Kate. Nice to meet you! Tom: Nice to meet you too. " },
              { type: "select", id: "en1_c3", options: ["Are", "Is", "Am"], answer: "Are" },
              { type: "text", value: " you hungry? Kate: No, thank you, but a cup of " },
              { type: "select", id: "en1_c4", options: ["coffee", "table", "phone"], answer: "coffee" },
              { type: "text", value: " is great." }
            ]
          },
          exercise3: {
            title: "Вправа 3 (Крок 2Б): Вибір природної фрази A1",
            items: [
              {
                id: "en1_d1",
                prompt: "Як природно сказати англійською «Приємно познайомитися»?",
                options: ["Nice to meet you.", "Good to know you.", "Pleasant to meet."],
                answer: "Nice to meet you."
              },
              {
                id: "en1_d2",
                prompt: "Як запитати «Як у тебе справи?» у друга?",
                options: ["How are you?", "How is your things?", "What are you?"],
                answer: "How are you?"
              },
              {
                id: "en1_d3",
                prompt: "Як сказати «Це моя чашка кави»?",
                options: ["This is my cup of coffee.", "This my cup coffee.", "It are my coffee cup."],
                answer: "This is my cup of coffee."
              }
            ]
          },
          exercise4: {
            title: "Вправа 4 (Крок 2Б): Детектор помилок початківця",
            tokens: [
              { id: "en1_t0", text: "Hello!", isError: false },
              { id: "en1_t1", text: "My", isError: false },
              { id: "en1_t2", text: "name", isError: false },
              { id: "en1_t3", text: "are", isError: true, candidates: ["is", "am", "be"], correct: "is", note: "«My name» — однина (it), тому вживаємо «is»." },
              { id: "en1_t4", text: "Mark.", isError: false },
              { id: "en1_t5", text: "I", isError: false },
              { id: "en1_t6", text: "is", isError: true, candidates: ["am", "are", "be"], correct: "am", note: "Із займенником «I» завжди вживається форма «am»." },
              { id: "en1_t7", text: "in", isError: false },
              { id: "en1_t8", text: "a", isError: false },
              { id: "en1_t9", text: "small", isError: false },
              { id: "en1_t10", text: "cafe", isError: false },
              { id: "en1_t11", text: "with", isError: false },
              { id: "en1_t12", text: "my", isError: false },
              { id: "en1_t13", text: "friend", isError: false },
              { id: "en1_t14", text: "Anna.", isError: false },
              { id: "en1_t15", text: "Two", isError: false },
              { id: "en1_t16", text: "white", isError: false },
              { id: "en1_t17", text: "cups", isError: false },
              { id: "en1_t18", text: "and", isError: false },
              { id: "en1_t19", text: "a", isError: false },
              { id: "en1_t20", text: "croissant", isError: false },
              { id: "en1_t21", text: "is", isError: true, candidates: ["are", "am", "be"], correct: "are", note: "«Two white cups and a croissant» — множина, тому потрібне «are»." },
              { id: "en1_t22", text: "on", isError: false },
              { id: "en1_t23", text: "the", isError: false },
              { id: "en1_t24", text: "wooden", isError: false },
              { id: "en1_t25", text: "table.", isError: false }
            ]
          }
        },
        module3: {
          maxXp: 25,
          steps4: [
            {
              step: "Крок 1: Хто і що на картинці",
              options: [
                "In the picture, there are two friends, a man and a woman.",
                "In the picture, there are three children at school.",
                "In the picture, there is two friends."
              ],
              correct: "In the picture, there are two friends, a man and a woman."
            },
            {
              step: "Крок 2: Де вони знаходяться",
              options: [
                "They are in a cozy cafe at a round wooden table.",
                "They are in a park on a green bench.",
                "They is in a cafe at a table."
              ],
              correct: "They are in a cozy cafe at a round wooden table."
            },
            {
              step: "Крок 3: Що вони роблять і що на столі",
              options: [
                "They talk and smile, and there are two cups of coffee on the table.",
                "They eat big pizzas and drink red juice.",
                "They talks and smiles at the table."
              ],
              correct: "They talk and smile, and there are two cups of coffee on the table."
            },
            {
              step: "Крок 4: Загальна атмосфера",
              options: [
                "The cafe is bright and the atmosphere is very warm.",
                "The room is dark and the people are sad.",
                "The cafe are bright and warm."
              ],
              correct: "The cafe is bright and the atmosphere is very warm."
            }
          ],
          speakingQuestions: [
            {
              question: "Do you like coffee or tea in the morning?",
              cliches: "In the morning, I like ___ (coffee / tea). I usually drink it ___ (at home / in a cafe).",
              arguments: "Поєднайте улюблений напій та місце, де ви його зазвичай п'єте."
            },
            {
              question: "Where do you usually meet your friends?",
              cliches: "I usually meet my friends ___ (in a cafe / in the park / at home).",
              arguments: "Оберіть звичне місце зустрічі та назвіть його простим реченням."
            }
          ],
          spatialTask: {
            title: "Інтерактивне завдання: Просторова лексика (A1)",
            bank: ["on the left", "on the right", "on", "behind"],
            items: [
              { id: "en1_s1", prompt: "The man in a light shirt sits _____.", answer: "on the left" },
              { id: "en1_s2", prompt: "The woman in a green sweater sits _____.", answer: "on the right" },
              { id: "en1_s3", prompt: "The croissant and the black phone are _____ the wooden table.", answer: "on" },
              { id: "en1_s4", prompt: "A green plant in a pot is _____ the table near the window.", answer: "behind" }
            ]
          }
        }
      },
      {
        id: "LESSON_EN_A1_02",
        number: 2,
        titleUa: "Мій ранок та сніданок вдома",
        titleTarget: "Morning & Breakfast",
        duration: "25–35 хв",
        maxXp: 60,
        image: "./media/a1_morning_kitchen_breakfast.jpg",
        sceneDescription: "Світла сучасна домашня кухня вранці. Молодий чоловік у темно-синій футболці стоїть біля дерев'яного столу та наливає гарячий чай зі скляного чайника в білу чашку. На столі лежить нарізаний хліб на дерев'яній дошці, два червоні яблука, склянка апельсинового соку та тарілка з яєчнею і тостами. Зліва біля столу стоїть дерев'яний стілець, позаду видно світле вікно та круглий годинник на стіні.",
        module1: {
          maxXp: 15,
          vocabLabel: "Приклад",
          vocabulary: [
            { term: "breakfast [брекфаст]", translation: "сніданок", extra: "I eat breakfast at eight o'clock." },
            { term: "kitchen [кітчен]", translation: "кухня", extra: "Our kitchen is bright and clean." },
            { term: "tea [ті]", translation: "чай", extra: "He pours hot tea into a white cup." },
            { term: "bread [бред]", translation: "хліб", extra: "Fresh bread is on the wooden board." },
            { term: "apple [епл]", translation: "яблуко", extra: "I eat an apple every morning." },
            { term: "juice [джус]", translation: "сік", extra: "There is a glass of orange juice on the table." },
            { term: "eggs [егз]", translation: "яйця / яєчня", extra: "Fried eggs and toast are on the plate." },
            { term: "chair [чеа]", translation: "стілець", extra: "A wooden chair is next to the table." }
          ],
          readingTitle: "Текст для читання (Рівень A1)",
          readingLines: [
            "Every morning, Daniel wakes up at seven o'clock and goes to the kitchen. His kitchen is light and cozy. For breakfast, Daniel likes simple and healthy food. On the wooden table, there is fresh bread, two red apples, and a plate with fried eggs. He drinks a glass of orange juice and pours hot tea from a glass teapot into a white cup. A wooden chair stands near the table, and a round clock hangs on the white wall. After breakfast, Daniel is ready for a new day."
          ],
          closedQuestions: [
            {
              id: "en2_q1",
              question: "Daniel has breakfast in the kitchen.",
              options: ["True", "False", "Not given"],
              correct: "True"
            },
            {
              id: "en2_q2",
              question: "Daniel drinks black coffee for breakfast.",
              options: ["True", "False", "Not given"],
              correct: "False"
            },
            {
              id: "en2_q3",
              question: "Daniel goes to work by bus after breakfast.",
              options: ["True", "False", "Not given"],
              correct: "Not given"
            }
          ],
          openQuestion: {
            question: "What food is on Daniel's kitchen table?",
            modelAnswer: "On the table, there is fresh bread, two red apples, fried eggs, toast, orange juice, and tea."
          }
        },
        module2: {
          maxXp: 20,
          grammarRules: [
            {
              title: "1) Артиклі a / an з обчислюваними іменниками",
              content: "a — перед приголосним звуком (a cup, a chair); an — перед голосним звуком (an apple, an egg). Перед незлічуваними продуктами та рідинами (bread, tea, juice, water) артикль a/an НЕ ставиться (введіть -)."
            },
            {
              title: "2) Present Simple для звичних дій",
              content: "Для I / you / we / they — без закінчень (I eat, we drink). Для he / she / it додаємо -s / -es (He eats, she drinks, Paul goes)."
            }
          ],
          exercise1: {
            title: "Вправа 1 (Крок 2А): Вставте a, an або - (якщо артикль не потрібен)",
            items: [
              { id: "en2_e1_1", prompt: "Daniel eats _____ apple every morning.", accepted: ["an"] },
              { id: "en2_e1_2", prompt: "There is _____ white cup on the table.", accepted: ["a"] },
              { id: "en2_e1_3", prompt: "I drink _____ orange juice for breakfast.", accepted: ["-"] },
              { id: "en2_e1_4", prompt: "A wooden chair is next to _____ table.", accepted: ["the", "a"] }
            ]
          },
          exercise2: {
            title: "Вправа 2 (Крок 2А): Конструктор діалогу — вибір зі списку",
            segments: [
              { type: "text", value: "Mom: Good morning! Do you want " },
              { type: "select", id: "en2_c1", options: ["a", "an", "-"], answer: "-" },
              { type: "text", value: " tea or juice? Leo: Good morning! I want a glass of orange " },
              { type: "select", id: "en2_c2", options: ["juice", "chair", "clock"], answer: "juice" },
              { type: "text", value: ", please. Mom: Here you are. Do you eat " },
              { type: "select", id: "en2_c3", options: ["eggs", "egg", "an eggs"], answer: "eggs" },
              { type: "text", value: " in the morning? Leo: Yes, and I also eat " },
              { type: "select", id: "en2_c4", options: ["an", "a", "-"], answer: "an" },
              { type: "text", value: " apple." }
            ]
          },
          exercise3: {
            title: "Вправа 3 (Крок 2Б): Вибір природної фрази A1",
            items: [
              {
                id: "en2_d1",
                prompt: "Як природно сказати англійською «Я снідаю о восьмій ранку»?",
                options: ["I have breakfast at eight in the morning.", "I eat a breakfast in eight hours.", "My breakfast is eight time."],
                answer: "I have breakfast at eight in the morning."
              },
              {
                id: "en2_d2",
                prompt: "Як сказати «На столі є свіжий хліб»?",
                options: ["There is fresh bread on the table.", "On table is a fresh bread.", "There are a breads on table."],
                answer: "There is fresh bread on the table."
              },
              {
                id: "en2_d3",
                prompt: "Як сказати «Він п'є гарячий чай»?",
                options: ["He drinks hot tea.", "He drink a hot tea.", "He is drink hot tea."],
                answer: "He drinks hot tea."
              }
            ]
          },
          exercise4: {
            title: "Вправа 4 (Крок 2Б): Детектор помилок початківця",
            tokens: [
              { id: "en2_t0", text: "In", isError: false },
              { id: "en2_t1", text: "the", isError: false },
              { id: "en2_t2", text: "morning,", isError: false },
              { id: "en2_t3", text: "Paul", isError: false },
              { id: "en2_t4", text: "go", isError: true, candidates: ["goes", "going", "is go"], correct: "goes", note: "Для «Paul / he» у Present Simple додаємо закінчення -es: «goes»." },
              { id: "en2_t5", text: "to", isError: false },
              { id: "en2_t6", text: "the", isError: false },
              { id: "en2_t7", text: "kitchen.", isError: false },
              { id: "en2_t8", text: "He", isError: false },
              { id: "en2_t9", text: "eats", isError: false },
              { id: "en2_t10", text: "a", isError: true, candidates: ["fresh", "an", "many"], correct: "fresh", note: "Слово «bread» незлічуване, артикль «a» перед ним не вживається." },
              { id: "en2_t11", text: "bread", isError: false },
              { id: "en2_t12", text: "and", isError: false },
              { id: "en2_t13", text: "fried", isError: false },
              { id: "en2_t14", text: "eggs.", isError: false },
              { id: "en2_t15", text: "Then", isError: false },
              { id: "en2_t16", text: "he", isError: false },
              { id: "en2_t17", text: "drink", isError: true, candidates: ["drinks", "drinking", "are drink"], correct: "drinks", note: "Для «he» потрібне закінчення -s: «drinks»." },
              { id: "en2_t18", text: "a", isError: false },
              { id: "en2_t19", text: "cup", isError: false },
              { id: "en2_t20", text: "of", isError: false },
              { id: "en2_t21", text: "hot", isError: false },
              { id: "en2_t22", text: "tea.", isError: false }
            ]
          }
        },
        module3: {
          maxXp: 25,
          steps4: [
            {
              step: "Крок 1: Хто на картинці",
              options: [
                "In the picture, there is a young man in a blue t-shirt.",
                "In the picture, there is an old woman in a red coat.",
                "In the picture, there are a young man."
              ],
              correct: "In the picture, there is a young man in a blue t-shirt."
            },
            {
              step: "Крок 2: Де він знаходиться",
              options: [
                "He is in a bright modern kitchen near a wooden table.",
                "He is in a busy supermarket near the exit.",
                "He are in a bright modern kitchen."
              ],
              correct: "He is in a bright modern kitchen near a wooden table."
            },
            {
              step: "Крок 3: Що він робить",
              options: [
                "He pours hot tea from a glass teapot into a white cup.",
                "He washes dishes and cleans the window.",
                "He pour hot tea into a white cup."
              ],
              correct: "He pours hot tea from a glass teapot into a white cup."
            },
            {
              step: "Крок 4: Що є на столі та навколо",
              options: [
                "On the table, there is bread, two apples, juice, and eggs.",
                "On the table, there is only a laptop and books.",
                "On the table, there are bread and juice."
              ],
              correct: "On the table, there is bread, two apples, juice, and eggs."
            }
          ],
          speakingQuestions: [
            {
              question: "What do you usually eat for breakfast?",
              cliches: "For breakfast, I usually eat ___ (eggs / bread / fruit) and drink ___ (tea / coffee / juice).",
              arguments: "Назвіть 1–2 звичні страви та напій на сніданок."
            },
            {
              question: "What time do you wake up in the morning?",
              cliches: "I usually wake up at ___ (seven / eight / nine) o'clock in the morning.",
              arguments: "Вкажіть час підйому за допомогою конструкції at ... o'clock."
            }
          ],
          spatialTask: {
            title: "Інтерактивне завдання: Просторова лексика (A1)",
            bank: ["on the left", "on the right", "on"],
            items: [
              { id: "en2_s1", prompt: "A wooden chair is _____ of the table.", answer: "on the left" },
              { id: "en2_s2", prompt: "The man stands _____ of the table.", answer: "on the right" },
              { id: "en2_s3", prompt: "The bread, apples, and orange juice are _____ the table.", answer: "on" },
              { id: "en2_s4", prompt: "A round clock hangs _____ the wall behind the table.", answer: "on" }
            ]
          }
        }
      },
      {
        id: "LESSON_EN_A1_03",
        number: 3,
        titleUa: "Прогулянка містом та парк",
        titleTarget: "City & Park Walk",
        duration: "25–35 хв",
        maxXp: 60,
        image: "./media/a1_city_street_park_walk.jpg",
        sceneDescription: "Сонячна європейська вулиця вздовж зеленого парку. Зліва на дерев'яній лавці сидить чоловік і читає книгу, поруч із ним лежить синій рюкзак. Справа на тротуарі стоїть жінка в жовтій куртці та тримає на повідку рудого собаку. Посередині вулиці їде червоний компактний автомобіль, а праворуч біля тротуару припаркований велосипед. На задньому плані видно зелені дерева парку та житлові будинки.",
        module1: {
          maxXp: 15,
          vocabLabel: "Приклад",
          vocabulary: [
            { term: "street [стріт]", translation: "вулиця", extra: "This city street is clean and sunny." },
            { term: "park [парк]", translation: "парк", extra: "Many green trees are in the park." },
            { term: "bench [бенч]", translation: "лавка", extra: "A man sits on a wooden bench." },
            { term: "book [бук]", translation: "книга", extra: "He reads an interesting book." },
            { term: "bag / backpack [бег / бекпек]", translation: "сумка / рюкзак", extra: "A blue backpack is on the bench." },
            { term: "dog [дог]", translation: "собака", extra: "The woman walks with her brown dog." },
            { term: "car [кар]", translation: "автомобіль", extra: "A small red car is on the street." },
            { term: "bike [байк]", translation: "велосипед", extra: "A black bike is near the sidewalk." }
          ],
          readingTitle: "Текст для читання (Рівень A1)",
          readingLines: [
            "It is a warm and sunny day in the city. Near the green park, there is a quiet street with nice houses. On a wooden bench, a young man sits and reads a book. Next to him, there is a blue backpack. On the sidewalk, a woman in a yellow jacket stands with her friendly brown dog. On the street, there is a small red car, and a black bike is near the houses. People enjoy the good weather outdoors."
          ],
          closedQuestions: [
            {
              id: "en3_q1",
              question: "The man on the bench is reading a book.",
              options: ["True", "False", "Not given"],
              correct: "True"
            },
            {
              id: "en3_q2",
              question: "The woman has a white cat.",
              options: ["True", "False", "Not given"],
              correct: "False"
            },
            {
              id: "en3_q3",
              question: "The man and the woman are brother and sister.",
              options: ["True", "False", "Not given"],
              correct: "Not given"
            }
          ],
          openQuestion: {
            question: "What vehicles can you see on the street in the text?",
            modelAnswer: "There is a small red car and a black bike on the street."
          }
        },
        module2: {
          maxXp: 20,
          grammarRules: [
            {
              title: "1) Конструкція There is / There are",
              content: "There is + однина (There is a red car on the street). There are + множина (There are green trees in the park)."
            },
            {
              title: "2) Порядок слів: прикметник перед іменником",
              content: "Колір чи ознака стоїть ПЕРЕД предметом: a blue bag, a yellow jacket, a red car, an interesting book."
            }
          ],
          exercise1: {
            title: "Вправа 1 (Крок 2А): Вставте is або are",
            items: [
              { id: "en3_e1_1", prompt: "There _____ a blue backpack on the bench.", accepted: ["is"] },
              { id: "en3_e1_2", prompt: "There _____ many green trees in the park.", accepted: ["are"] },
              { id: "en3_e1_3", prompt: "There _____ a small red car on the street.", accepted: ["is"] },
              { id: "en3_e1_4", prompt: "There _____ nice houses behind the street.", accepted: ["are"] }
            ]
          },
          exercise2: {
            title: "Вправа 2 (Крок 2А): Конструктор діалогу — вибір зі списку",
            segments: [
              { type: "text", value: "Ben: Look! " },
              { type: "select", id: "en3_c1", options: ["There is", "There are", "They is"], answer: "There is" },
              { type: "text", value: " a nice park near our street. Lucy: Yes! And there " },
              { type: "select", id: "en3_c2", options: ["are", "is", "am"], answer: "are" },
              { type: "text", value: " two benches under the trees. Ben: Who is that woman with a " },
              { type: "select", id: "en3_c3", options: ["brown dog", "dog brown", "dogs brown"], answer: "brown dog" },
              { type: "text", value: "? Lucy: That is my neighbor Sarah. She walks her dog every day." }
            ]
          },
          exercise3: {
            title: "Вправа 3 (Крок 2Б): Вибір природної фрази A1",
            items: [
              {
                id: "en3_d1",
                prompt: "Як природно сказати англійською «На лавці лежить синій рюкзак»?",
                options: ["There is a blue backpack on the bench.", "On the bench lies backpack blue.", "There are blue backpack on bench."],
                answer: "There is a blue backpack on the bench."
              },
              {
                id: "en3_d2",
                prompt: "Як сказати «Жінка у жовтій куртці стоїть на вулиці»?",
                options: ["A woman in a yellow jacket stands on the street.", "A woman in jacket yellow stand on street.", "Woman yellow jacket is stand street."],
                answer: "A woman in a yellow jacket stands on the street."
              },
              {
                id: "en3_d3",
                prompt: "Як сказати «У парку багато зелених дерев»?",
                options: ["There are many green trees in the park.", "In the park is many trees green.", "There is many green tree in park."],
                answer: "There are many green trees in the park."
              }
            ]
          },
          exercise4: {
            title: "Вправа 4 (Крок 2Б): Детектор помилок початківця",
            tokens: [
              { id: "en3_t0", text: "In", isError: false },
              { id: "en3_t1", text: "the", isError: false },
              { id: "en3_t2", text: "city", isError: false },
              { id: "en3_t3", text: "park,", isError: false },
              { id: "en3_t4", text: "there", isError: false },
              { id: "en3_t5", text: "are", isError: true, candidates: ["is", "am", "be"], correct: "is", note: "«A wooden bench» — однина, тому потрібне «is»." },
              { id: "en3_t6", text: "a", isError: false },
              { id: "en3_t7", text: "wooden", isError: false },
              { id: "en3_t8", text: "bench.", isError: false },
              { id: "en3_t9", text: "A", isError: false },
              { id: "en3_t10", text: "man", isError: false },
              { id: "en3_t11", text: "sits", isError: false },
              { id: "en3_t12", text: "on", isError: false },
              { id: "en3_t13", text: "the", isError: false },
              { id: "en3_t14", text: "bench", isError: false },
              { id: "en3_t15", text: "and", isError: false },
              { id: "en3_t16", text: "reads", isError: false },
              { id: "en3_t17", text: "a", isError: false },
              { id: "en3_t18", text: "book interesting.", isError: true, candidates: ["interesting book.", "books interesting.", "interest book."], correct: "interesting book.", note: "Прикметник в англійській мові ставиться перед іменником: «interesting book»." },
              { id: "en3_t19", text: "On", isError: false },
              { id: "en3_t20", text: "the", isError: false },
              { id: "en3_t21", text: "street,", isError: false },
              { id: "en3_t22", text: "there", isError: false },
              { id: "en3_t23", text: "is", isError: true, candidates: ["are", "am", "be"], correct: "are", note: "«Two cars and a bike» — множина, тому потрібне «are»." },
              { id: "en3_t24", text: "two", isError: false },
              { id: "en3_t25", text: "cars", isError: false },
              { id: "en3_t26", text: "and", isError: false },
              { id: "en3_t27", text: "a", isError: false },
              { id: "en3_t28", text: "bike.", isError: false }
            ]
          }
        },
        module3: {
          maxXp: 25,
          steps4: [
            {
              step: "Крок 1: Хто на картинці",
              options: [
                "In the picture, there is a man on a bench and a woman with a dog.",
                "In the picture, there are two police officers in a bus.",
                "In the picture, there is a man and a woman with dogs."
              ],
              correct: "In the picture, there is a man on a bench and a woman with a dog."
            },
            {
              step: "Крок 2: Де вони знаходяться",
              options: [
                "They are on a sunny city street next to a green park.",
                "They are inside a big shopping mall.",
                "They is on a sunny city street."
              ],
              correct: "They are on a sunny city street next to a green park."
            },
            {
              step: "Крок 3: Що вони роблять",
              options: [
                "The man reads a book, and the woman stands with her brown dog.",
                "The man rides a bike, and the woman runs away.",
                "The man read a book, and the woman stand."
              ],
              correct: "The man reads a book, and the woman stands with her brown dog."
            },
            {
              step: "Крок 4: Загальна атмосфера та транспорт",
              options: [
                "There is a red car on the road, and the weather is sunny and warm.",
                "It is raining heavily and the street is empty.",
                "There are a red car on the road."
              ],
              correct: "There is a red car on the road, and the weather is sunny and warm."
            }
          ],
          speakingQuestions: [
            {
              question: "Do you like walking in the park?",
              cliches: "Yes, I like walking in the park because ___ (the weather is nice / there are many trees / it is quiet).",
              arguments: "Поясніть свою відповідь простою причиною після слова because."
            },
            {
              question: "What color is your bag or jacket?",
              cliches: "My bag is ___ (black / blue / brown), and my jacket is ___ (black / green / yellow).",
              arguments: "Опишіть колір вашої сумки та куртки простими прикметниками."
            }
          ],
          spatialTask: {
            title: "Інтерактивне завдання: Просторова лексика (A1)",
            bank: ["on the left", "on the right", "on", "behind"],
            items: [
              { id: "en3_s1", prompt: "The man on the wooden bench is _____ of the picture.", answer: "on the left" },
              { id: "en3_s2", prompt: "The woman with the brown dog stands _____ of the picture.", answer: "on the right" },
              { id: "en3_s3", prompt: "The blue backpack is _____ the wooden bench next to the man.", answer: "on" },
              { id: "en3_s4", prompt: "Green trees and city houses are _____ the street in the background.", answer: "behind" }
            ]
          }
        }
      }
    ]
  }
};
