// Possum School — Program B2: Pakiet 1 (Zsynchronizowane dane lekcyjne z Magda — Програма PL (B2))
window.POSSUM_B2_PAKIET_1 = [
  {
    id: "LESSON_B2_01",
    number: 1,
    title: "Rynek pracy, negocjacje i rozmowa kwalifikacyjna",
    duration: "30–40 min",
    image: "./media/b2_job_interview_negotiation.jpg",
    imageAlt: "Nowoczesna sala konferencyjna: rozmowa kwalifikacyjna kandydata z dwojgiem rekruterów",
    sceneHint: "1. plan: kandydat w marynarce smart casual (gestykuluje), dwoje rekruterów (kobieta z laptopem, mężczyzna z notatnikiem), wydrukowane CV i szklanki z wodą na drewnianym stole. Tło: szklana ściana biura, flipchart z wykresem, duża roślina doniczkowa.",
    grammarTags: [
      { id: "tryb_przypuszczajacy", label: "Tryb przypuszczający" },
      { id: "imieslow_przyslowkowy_wspolczesny", label: "Imiesłów na -ąc" },
      { id: "imieslow_przyslowkowy_uprzedni", label: "Imiesłów na -wszy/-łszy" }
    ],
    module1: {
      xp: 15,
      vocab: [
        { pl: "rozmowa kwalifikacyjna", ua: "співбесіда", col: "zaprosić na rozmowę kwalifikacyjną, przebieg rozmowy" },
        { pl: "zakres obowiązków", ua: "коло обов'язків", col: "określić zakres obowiązków" },
        { pl: "umowa o pracę / umowa zlecenie / kontrakt B2B", ua: "трудовий договір / договір доручення / B2B-контракт", col: "wybór formy zatrudnienia" },
        { pl: "okres próbny / okres wypowiedzenia", ua: "випробувальний термін / строк попередження про звільнення", col: "trzymiesięczny okres wypowiedzenia" },
        { pl: "wynagrodzenie zasadnicze i premia uznaniowa", ua: "базовий оклад і премія на розсуд роботодавця", col: "negocjować wynagrodzenie zasadnicze" },
        { pl: "świadczenia pozapłacowe (benefity)", ua: "негрошові бонуси (соцпакет)", col: "pakiet świadczeń pozapłacowych" },
        { pl: "kwalifikacje i kompetencje miękkie", ua: "кваліфікація та м'які навички", col: "twarde i miękkie kompetencje" },
        { pl: "awans zawodowy / wypalenie zawodowe", ua: "кар'єрне зростання / професійне вигорання", col: "możliwości awansu zawodowego" }
      ],
      readingParagraphs: [
        "Współczesna <span class='vocab-highlight' data-ua='співбесіда'>rozmowa kwalifikacyjna</span> coraz rzadziej przypomina jednostronne przesłuchanie, a coraz częściej przybiera formę partnerskich negocjacji. Doświadczeni rekruterzy zwracają uwagę nie tylko na twarde <span class='vocab-highlight' data-ua='кваліфікація та навички'>kompetencje</span> zapisane w życiorysie, lecz także na sposób argumentacji oraz opanowanie kandydata.",
        "Gdyby kandydat ograniczył się wyłącznie do powtarzania informacji z CV, prawdopodobnie nie wyróżniłby się na tle innych aplikujących. Zamiast tego warto odwołać się do konkretnych projektów, wyjaśniając, jakie przeszkody udało się pokonać i jakie wnioski wyciągnięto z ewentualnych niepowodzeń.",
        "Równie istotnym etapem spotkania jest omówienie warunków zatrudnienia. W Polsce kandydaci często stają przed wyborem między stabilną <span class='vocab-highlight' data-ua='трудовий договір'>umową o pracę</span> a bardziej elastycznym <span class='vocab-highlight' data-ua='B2B-контракт'>kontraktem B2B</span>. Przed podjęciem ostatecznej decyzji należy dokładnie przeanalizować nie tylko stawkę netto, ale również kwestię płatnego urlopu, <span class='vocab-highlight' data-ua='строк попередження про звільнення'>okresu wypowiedzenia</span> oraz możliwości rozwoju w strukturach firmy."
      ],
      closedQuestions: [
        { q: "1. Współczesna rekrutacja opiera się wyłącznie na weryfikacji danych zawartych w CV.", answer: "Fałsz" },
        { q: "2. Kandydat powinien unikać wspominania o trudnościach napotkanych w poprzednich projektach.", answer: "Fałsz" },
        { q: "3. W tekście wspomniano, że kontrakt B2B gwarantuje w Polsce dłuższy płatny urlop niż umowa o pracę.", answer: "Brak informacji" }
      ],
      openQuestion: {
        q: "4. Odpowiedź otwarta: Dlaczego zdaniem autora tekstu nie warto ograniczać się na rozmowie do streszczania własnego życiorysu?",
        modelAnswer: "Ponieważ samo streszczanie CV nie pozwala wyróżnić się spośród innych aplikujących; warto zamiast tego pokazać sposób argumentacji, opanowanie oraz opisać konkretne projekty i wnioski z wyciągniętych niepowodzeń."
      }
    },
    module2: {
      xp: 20,
      grammarHtml: `
        <p><strong>1) Tryb przypuszczający (Умовний спосіб — gdybym... to bym...)</strong><br/>
        Частка <code>-by</code> приєднується до особових закінчень дієслова в минулому часі (<em>zrobiłbym, podjęlibyśmy</em>) або до сполучника <em>gdyby</em> (<em>gdybym dostał, gdybyśmy podpisali</em>).<br/>
        <strong>Увага на наголос:</strong> падає на 3-й склад від кінця: zro-<span class="stress-mark">BIŁ</span>-bym, pod-pi-<span class="stress-mark">SA</span>-li-by-śmy!</p>
        <p><strong>2) Imiesłowy przysłówkowe (Дієприслівники на -ąc та -wszy / -łszy)</strong><br/>
        • <strong>Współczesny (-ąc):</strong> одночасна дія (<em>wyjaśniają → wyjaśniając</em>).<br/>
        • <strong>Uprzedni (-wszy / -łszy):</strong> попередня дія від доконаного виду (<em>przeczytać → przeczytawszy</em>, <em>zjeść → zjadłszy</em>).<br/>
        <span class="badge-error-b2">Błąd B2</span> Підмет у головному реченні та звороті мусить збігатися! (Неправильно: <em>Przeczytawszy CV, rozpoczęła się rozmowa</em>).</p>
      `,
      tasks: [
        {
          type: "input",
          label: "Zadanie A (1/5): Tryb przypuszczający",
          prompt: "Gdyby kandydat (przygotować się) ___________ lepiej do rozmowy, nie (mieć) ___________ problemów z odpowiedzią na pytania.",
          placeholder: "np. przygotował się / miałby",
          accepted: ["przygotował się / miałby", "przygotował się, miałby", "przygotował się miałby"],
          hint: "Впишіть дві форми через скісну риску: przygotował się / miałby"
        },
        {
          type: "input",
          label: "Zadanie A (2/5): Tryb przypuszczający",
          prompt: "Gdybyśmy (podpisać) ___________ kontrakt B2B, (musieć) ___________ samodzielnie rozliczać podatki.",
          placeholder: "np. podpisali / musielibyśmy",
          accepted: ["podpisali / musielibyśmy", "podpisali, musielibyśmy", "podpisali musielibyśmy", "podpisały / musiałybyśmy"],
          hint: "Правильно: podpisali / musielibyśmy (наголос: mu-sie-LI-by-śmy)"
        },
        {
          type: "input",
          label: "Zadanie A (3/5): Tryb przypuszczający",
          prompt: "Czy (zgodzić się) ___________ Pan na zmianę zakresu obowiązków, gdyby firma zaoferowała wyższą premię?",
          placeholder: "Wpisz formę czasownika...",
          accepted: ["zgodziłby się"],
          hint: "Чоловічий рід, 3 ос. одн. (Pan): zgodziłby się"
        },
        {
          type: "input",
          label: "Zadanie A (4/5): Tryb przypuszczający",
          prompt: "Gdyby rekruterzy nie (zauważyć) ___________ jego potencjału, nie (zaproponować) ___________ mu drugiego etapu.",
          placeholder: "np. zauważyli / zaproponowaliby",
          accepted: ["zauważyli / zaproponowaliby", "zauważyli, zaproponowaliby", "zauważyli zaproponowaliby"],
          hint: "Правильно: zauważyli / zaproponowaliby"
        },
        {
          type: "input",
          label: "Zadanie A (5/5): Tryb przypuszczający",
          prompt: "Na Pańskim miejscu (przeanalizować) ___________ dokładnie wszystkie zapisy w umowie o pracę.",
          placeholder: "Wpisz formę (1 os. lp.)...",
          accepted: ["przeanalizowałbym", "przeanalizowałabym"],
          hint: "1 особа однини: przeanalizowałbym (або przeanalizowałabym)"
        },
        {
          type: "choice",
          label: "Zadanie B (1/4): Korekta błędu składniowego (imiesłowy)",
          prompt: "Błędne: „Odpowiadając na pytania rekrutera, zadzwonił telefon kandydata.” Wybierz poprawną wersję B2:",
          options: [
            "Odpowiadając na pytania rekrutera, kandydat usłyszał dzwoniący telefon.",
            "Odpowiadając na pytania rekrutera, telefon kandydata zaczął dzwonić.",
            "Odpowiadając na pytania rekrutera, dzwonił telefon kandydata."
          ],
          correctIndex: 0,
          hint: "Виконавець дії у звороті й головному реченні має бути один — kandydat."
        },
        {
          type: "choice",
          label: "Zadanie B (2/4): Korekta błędu składniowego (imiesłowy)",
          prompt: "Błędne: „Przeczytawszy umowę, pojawiły się wątpliwości dotyczące okresu wypowiedzenia.”",
          options: [
            "Przeczytawszy umowę, wątpliwości pojawiły się u kandydata.",
            "Przeczytawszy umowę, kandydat nabrał wątpliwości dotyczących okresu wypowiedzenia.",
            "Przeczytawszy umowę, okres wypowiedzenia wzbudził wątpliwości."
          ],
          correctIndex: 1,
          hint: "Договір прочитав кандидат (kandydat), тому він має бути підметом."
        },
        {
          type: "choice",
          label: "Zadanie B (3/4): Korekta błędu składniowego (imiesłowy)",
          prompt: "Błędne: „Analizując wyniki sprzedaży, spotkanie przebiegało w miłej atmosferze.”",
          options: [
            "Analizując wyniki sprzedaży, atmosfera spotkania była miła.",
            "Analizując wyniki sprzedaży, przebieg spotkania był miły.",
            "Analizując wyniki sprzedaży, uczestnicy rozmawiali w miłej atmosferze."
          ],
          correctIndex: 2,
          hint: "Результати аналізували учасники (uczestnicy), а не зустріч."
        },
        {
          type: "choice",
          label: "Zadanie B (4/4): Korekta błędu składniowego (imiesłowy)",
          prompt: "Błędne: „Omówiwszy warunki finansowe, podpisana została umowa o pracę.”",
          options: [
            "Omówiwszy warunki finansowe, strony podpisały umowę o pracę.",
            "Omówiwszy warunki finansowe, umowa została podpisana przez strony.",
            "Omówiwszy warunki finansowe, doszło do podpisania umowy."
          ],
          correctIndex: 0,
          hint: "Уникнення пасиву відновлює спільний підмет (strony)."
        }
      ]
    },
    module3: {
      xp: 25,
      modelDescription: [
        {
          tab: "1. Wstęp i 1. plan",
          text: "Ilustracja przedstawia sytuację zawodową — prawdopodobnie rozmowę kwalifikacyjną lub negocjacje biznesowe w nowoczesnym biurze. Na pierwszym planie przy drewnianym stole siedzą trzy osoby: po jednej stronie młody mężczyzna w eleganckiej, choć niezbyt formalnej marynarce, a naprzeciwko niego dwoje rekruterów — kobieta i mężczyzna."
        },
        {
          tab: "2. Szczegóły",
          text: "Kandydat żywo gestykuluje prawą dłonią, wyjaśniając coś na podstawie dokumentu leżącego na stole — najpewniej swojego CV. Kobieta uważnie słucha, mając przed sobą otwartego laptopa, natomiast siedzący obok mężczyzna notuje coś w zeszycie. Na blacie stoją również dwie szklanki z wodą."
        },
        {
          tab: "3. Tło i atmosfera",
          text: "W tle za szklaną ścianą widać przestrzeń biurową, a w samej sali znajduje się flipchart z wykresem oraz spora roślina doniczkowa. Atmosfera wydaje się spokojna, rzeczowa i profesjonalna."
        }
      ],
      speakingQuestions: [
        {
          q: "1. Jak sądzisz, o czym w tym momencie rozmawiają uczestnicy spotkania? Uzasadnij swoją opinię na podstawie szczegółów widocznych na obrazku.",
          tips: "Wykorzystaj zwroty: Moim zdaniem..., Zwracam uwagę na..., Wydaje się, że kandydat omawia swoje doświadczenie z CV..."
        },
        {
          q: "2. Czy wolisz stabilną umowę o pracę, czy większą swobodę finansową i czasową, jaką daje własna działalność (B2B)? Przedstaw po dwa argumenty za każdym rozwiązaniem.",
          tips: "Struktura B2: Z jednej strony umowa o pracę gwarantuje płatny urlop i L4... Z drugiej strony kontrakt B2B daje wyższe wynagrodzenie netto..."
        }
      ],
      exercise3Type: "tap-to-fill",
      bank: [
        "Na pierwszym planie",
        "naprzeciwko",
        "wydaje się, że...",
        "najpewniej",
        "Za szklaną ścianą",
        "W głębi pomieszczenia"
      ],
      sentences: [
        { before: "", after: " przy stole widzimy kandydata ubiegającego się o stanowisko.", answer: ["Na pierwszym planie"] },
        { before: "Rekruterzy siedzą ", after: " rozmówcy i uważnie słuchają jego argumentów.", answer: ["naprzeciwko"] },
        { before: "Rozmowa ", after: " przebiegać w bardzo konstruktywnej atmosferze.", answer: ["wydaje się, że..."] },
        { before: "Mężczyzna trzymający długopis to ", after: " kierownik działu HR.", answer: ["najpewniej"] },
        { before: "", after: " widać inne biurka oraz pracowników firmy.", answer: ["Za szklaną ścianą"] },
        { before: "", after: " po prawej stronie znajduje się flipchart z wykresem oraz duża roślina doniczkowa.", answer: ["W głębi pomieszczenia"] }
      ]
    }
  },
  {
    id: "LESSON_B2_02",
    number: 2,
    title: "Zdrowie, profilaktyka i konsultacja lekarska",
    duration: "30–40 min",
    image: "./media/b2_medical_consultation_doctor_patient.jpg",
    imageAlt: "Jasny gabinet lekarski: lekarka wskazuje wykresy na monitorze, naprzeciwko siedzi pacjentka",
    sceneHint: "1. plan: lekarka w białym fartuchu ze stetoskopem na szyi wskazuje długopisem wykresy na monitorze; naprzeciwko pacjentka (ok. 35 lat). Biurko: elektroniczny ciśnieniomierz, teczka z dokumentacją medyczną, bloczek recept. Tło: kozetka lekarska, plakat anatomiczny, okno.",
    grammarTags: [
      { id: "strona_bierna", label: "Strona bierna" },
      { id: "formy_bezosobowe_no_to", label: "Formy -no / -to" },
      { id: "rekcja_czasownikow", label: "Rekcja czasowników" }
    ],
    module1: {
      xp: 15,
      vocab: [
        { pl: "badania profilaktyczne / kontrolne", ua: "профілактичні / контрольні обстеження", col: "wykonać badania profilaktyczne" },
        { pl: "wyniki badań laboratoryjnych", ua: "результати лабораторних аналізів", col: "omówić wyniki morfologii" },
        { pl: "skierowanie do poradni specjalistycznej", ua: "направлення до профільного спеціаліста", col: "wystawić skierowanie do kardiologa" },
        { pl: "recepta elektroniczna (e-recepta) i dawkowanie", ua: "електронний рецепт і дозування", col: "wykupić leki na e-receptę" },
        { pl: "ciśnienie tętnicze / ciśnieniomierz", ua: "артеріальний тиск / тонометр", col: "wahania ciśnienia tętniczego" },
        { pl: "objawy przewlekłe / dolegliwości", ua: "хронічні симптоми / нездужання", col: "skarżyć się na dolegliwości" },
        { pl: "zwolnienie lekarskie (L4)", ua: "лікарняний лист", col: "przebywać na zwolnieniu lekarskim" },
        { pl: "odporność organizmu / niedobór witamin", ua: "імунітет організму / дефіцит вітамінів", col: "wzmacniać odporność organizmu" }
      ],
      readingParagraphs: [
        "Regularne <span class='vocab-highlight' data-ua='профілактичні обстеження'>badania profilaktyczne</span> pozwalają wykryć wiele schorzeń na wczesnym etapie, zanim jeszcze pojawią się uciążliwe <span class='vocab-highlight' data-ua='нездужання / симптоми'>dolegliwości</span>. Niestety, w natłoku codziennych obowiązków wizyta u lekarza bywa odkładana na później, aż do momentu, gdy organizm zaczyna wysyłać wyraźne sygnały ostrzegawcze, takie jak przewlekłe zmęczenie czy wahania <span class='vocab-highlight' data-ua='артеріальний тиск'>ciśnienia tętniczego</span>.",
        "Podczas konsultacji lekarskiej kluczowa jest otwarta komunikacja między specjalistą a pacjentem. Dokładne omówienie wyników morfologii oraz wskazanie norm na ekranie monitora pomaga pacjentowi zrozumieć, z czego wynikają zalecenia dotyczące zmiany trybu życia.",
        "Warto pamiętać, że samo wykupienie leków na podstawie <span class='vocab-highlight' data-ua='електронний рецепт'>e-recepty</span> nie zastąpi zbilansowanej diety, regularnej aktywności fizycznej ani odpowiedniej higieny snu. W polskim systemie opieki zdrowotnej lekarz pierwszego kontaktu może wystawić <span class='vocab-highlight' data-ua='направлення'>skierowanie</span> na dalszą diagnostykę, o ile uzna, że podstawowe badania wymagają pogłębionej konsultacji."
      ],
      closedQuestions: [
        { q: "1. Regularne badania profilaktyczne pozwalają zdiagnozować wiele chorób jeszcze przed wystąpieniem dokuczliwych objawów.", answer: "Prawda" },
        { q: "2. E-recepta i regularne przyjmowanie leków całkowicie zastępują konieczność dbania o higienę snu.", answer: "Fałsz" },
        { q: "3. W tekście podano, jak długo w Polsce czeka się na wizytę u kardiologa po otrzymaniu skierowania.", answer: "Brak informacji" }
      ],
      openQuestion: {
        q: "4. Odpowiedź otwarta: Co według tekstu pomaga pacjentowi lepiej zrozumieć zalecenia lekarskie dotyczące zmiany trybu życia?",
        modelAnswer: "Pomaga w tym dokładne omówienie wyników morfologii oraz wskazanie norm na ekranie monitora podczas konsultacji."
      }
    },
    module2: {
      xp: 20,
      grammarHtml: `
        <p><strong>1) Strona bierna i formy bezosobowe (-no / -to)</strong><br/>
        • <strong>Доконаний вид (zostać + imiesłów):</strong> <em>Wyniki badań zostały dokładnie omówione.</em><br/>
        • <strong>Недоконаний вид (być + imiesłów):</strong> <em>Pacjentka jest badana przez lekarkę.</em><br/>
        • <strong>Безособові форми (-no / -to):</strong> <em>Pacjentce zalecono zmianę diety. Wystawiono e-receptę.</em></p>
        <p><strong>2) Rekcja czasowników (Керування дієслів)</strong><br/>
        • <code>chorować na</code> <span class="case-tag">+ Biernik</span> (<em>chorować na grypę / na nadciśnienie</em>)<br/>
        • <code>skarżyć się na</code> <span class="case-tag">+ Biernik</span> (<em>skarżyć się na ból głowy</em>)<br/>
        • <code>zapobiegać</code> <span class="case-tag">+ Celownik</span> (<em>zapobiegać chorobom / powikłaniom</em> — Давальний відмінок!)<br/>
        • <code>skierować na</code> <span class="case-tag">+ Biernik</span> (<em>na badania</em>), але <code>skierować do</code> <span class="case-tag">+ Dopełniacz</span> (<em>do kardiologa</em>).</p>
      `,
      tasks: [
        {
          type: "input",
          label: "Zadanie A (1/3): Strona bierna i forma bezosobowa",
          prompt: "Lekarka wystawiła pacjentce e-receptę. → Strona bierna: E-recepta ___________ przez lekarkę. / Bez osobowo: Pacjentce ___________ e-receptę.",
          placeholder: "np. została wystawiona / wystawiono",
          accepted: ["została wystawiona / wystawiono", "została wystawiona, wystawiono", "została wystawiona wystawiono"],
          hint: "Доконаний вид жіночого роду: została wystawiona / wystawiono"
        },
        {
          type: "input",
          label: "Zadanie A (2/3): Strona bierna i forma bezosobowa",
          prompt: "Pielęgniarka zmierzyła ciśnienie tętnicze. → Strona bierna: Ciśnienie tętnicze ___________ przez pielęgniarkę. / Bez osobowo: ___________ ciśnienie tętnicze.",
          placeholder: "np. zostało zmierzone / zmierzono",
          accepted: ["zostało zmierzone / zmierzono", "zostało zmierzone, zmierzono", "zostało zmierzone zmierzono"],
          hint: "Середній рід (ciśnienie): zostało zmierzone / zmierzono"
        },
        {
          type: "input",
          label: "Zadanie A (3/3): Strona bierna i forma bezosobowa",
          prompt: "Specjalista przeanalizował wyniki morfologii. → Strona bierna: Wyniki morfologii ___________ przez specjalistę. / Bez osobowo: ___________ wyniki morfologii.",
          placeholder: "np. zostały przeanalizowane / przeanalizowano",
          accepted: ["zostały przeanalizowane / przeanalizowano", "zostały przeanalizowane, przeanalizowano", "zostały przeanalizowane przeanalizowano"],
          hint: "Нечоловічо-особова форма множини (wyniki): zostały przeanalizowane / przeanalizowano"
        },
        {
          type: "choice",
          label: "Zadanie B (1/6): Rekcja czasowników",
          prompt: "Pacjent skarży się ___________ w klatce piersiowej.",
          options: ["na ból", "o ból", "bólem"],
          correctIndex: 0,
          hint: "skarżyć się na + Biernik (na ból)"
        },
        {
          type: "choice",
          label: "Zadanie B (2/6): Rekcja czasowników",
          prompt: "Odpowiednia dieta pomaga zapobiegać ___________.",
          options: ["groźne choroby", "groźnym chorobom", "przed groźnymi chorobami"],
          correctIndex: 1,
          hint: "zapobiegać + Celownik (komu? czemu? → groźnym chorobom)"
        },
        {
          type: "choice",
          label: "Zadanie B (3/6): Rekcja czasowników",
          prompt: "Lekarz rodzinny skierował pacjentkę ___________.",
          options: ["do dodatkowych badań", "na dodatkowe badania", "w dodatkowe badania"],
          correctIndex: 1,
          hint: "skierować na + Biernik (na dodatkowe badania)"
        },
        {
          type: "choice",
          label: "Zadanie B (4/6): Rekcja czasowników",
          prompt: "Mężczyzna od roku choruje ___________.",
          options: ["nadciśnieniem", "o nadciśnienie", "na nadciśnienie"],
          correctIndex: 2,
          hint: "chorować na + Biernik (na nadciśnienie)"
        },
        {
          type: "choice",
          label: "Zadanie B (5/6): Rekcja czasowników",
          prompt: "Skierowano mnie ___________ w celu dalszej diagnostyki.",
          options: ["do kardiologa", "na kardiologa", "u kardiologa"],
          correctIndex: 0,
          hint: "skierować do + Dopełniacz (do kardiologa)"
        },
        {
          type: "choice",
          label: "Zadanie B (6/6): Rekcja czasowników",
          prompt: "Jak zapobiegać ___________ po grypie?",
          options: ["powikłania", "powikłaniom", "powikłań"],
          correctIndex: 1,
          hint: "zapobiegać + Celownik (powikłaniom)"
        }
      ]
    },
    module3: {
      xp: 25,
      modelDescription: [
        {
          tab: "1. Wstęp i 1. plan",
          text: "Obrazek przedstawia wizytę lekarską w jasnym, uporządkowanym gabinecie. Na pierwszym planie po lewej stronie siedzi lekarka w białym fartuchu ze stetoskopem zawieszonym na szyi. Wskazuje ona długopisem na wykresy widoczne na ekranie monitora komputerowego. Po prawej stronie biurka siedzi młoda pacjentka, która w skupieniu słucha wyjaśnień specjalisty."
        },
        {
          tab: "2. Szczegóły",
          text: "Na blacie biurka znajdują się charakterystyczne akcesoria medyczne: elektroniczny ciśnieniomierz, teczka z dokumentacją pacjenta oraz bloczek, na którym prawdopodobnie zostanie wypisana recepta."
        },
        {
          tab: "3. Tło i atmosfera",
          text: "W głębi gabinetu pod ścianą stoi kozetka lekarska, a nad nią wisi plakat anatomiczny. Przez jasne okno wpada naturalne światło dzienne. Sytuacja sprawia wrażenie spokojnej konsultacji profilaktycznej — obie kobiety wyglądają na zaangażowane, ale nie widać między nimi paniki."
        }
      ],
      speakingQuestions: [
        {
          q: "1. Na podstawie wyrazu twarzy pacjentki oraz rekwizytów na biurku oceń, czy jest to nagły wypadek, czy planowana wizyta kontrolna. Uzasadnij odpowiedź.",
          tips: "Zwróć uwagę na spokojną postawę, brak pośpiechu oraz omawianie wyników na monitorze (profilaktyka)."
        },
        {
          q: "2. Co Twoim zdaniem jest skuteczniejsze w walce z chorobami cywilizacyjnymi: nowoczesna farmakologia czy zmiana codziennych nawyków? Uzasadnij swoje stanowisko.",
          tips: "Użyj argumentacji B2: Bez wątpienia leki są niezbędne w stanach ostrych, jednak długofalowo..."
        }
      ],
      exercise3Type: "matching",
      pairs: [
        { term: "1. Stetoskop", desc: "A. Wisi na szyi lekarki w białym fartuchu.", code: "A" },
        { term: "2. Ciśnieniomierz", desc: "B. Urządzenie elektroniczne leżące na blacie biurka.", code: "B" },
        { term: "3. Kozetka lekarska", desc: "C. Mebel medyczny znajdujący się w głębi gabinetu pod ścianą.", code: "C" },
        { term: "4. Plakat anatomiczny", desc: "D. Wisząca na ścianie plansza przedstawiająca budowę ciała.", code: "D" },
        { term: "5. Dokumentacja medyczna", desc: "E. Teczka z kartami pacjenta spoczywająca obok komputera.", code: "E" },
        { term: "6. Monitor z wynikami", desc: "F. Ekran, na którym lekarka pokazuje wykresy długopisem.", code: "F" }
      ]
    }
  },
  {
    id: "LESSON_B2_03",
    number: 3,
    title: "Mieszkanie, najem okazjonalny i usterki domowe",
    duration: "30–40 min",
    image: "./media/b2_apartment_key_handover_lease.jpg",
    imageAlt: "Salon mieszkania: starsza właścicielka przekazuje klucze najemcy obok umowy, w tle fachowiec przy kaloryferze",
    sceneHint: "1. plan: starsza kobieta (właścicielka) przekazuje klucze młodemu mężczyźnie (najemcy); stolik z umową najmu; dwa kartony przeprowadzkowe z książkami i lampką biurkową. Tło: przy oknie i drzwiach balkonowych fachowiec ze skrzynką narzędziową sprawdza grzejnik (kaloryfer).",
    grammarTags: [
      { id: "aspekt_czasownika_przyszlosc", label: "Aspekt (przyszłość)" },
      { id: "tryb_rozkazujacy_przeczenie", label: "Rozkazujący + nie" },
      { id: "przyimki_zlozone_dopelniacz", label: "Przyimki + Dopełniacz" }
    ],
    module1: {
      xp: 15,
      vocab: [
        { pl: "wynajmujący a najemca", ua: "орендодавець (власник) та орендар (винаймач)", col: "prawa i obowiązki wynajmującego oraz najemcy", isTrap: true },
        { pl: "umowa najmu okazjonalnego", ua: "договір оказійної оренди (з нотаріальним засвідченням)", col: "podpisać umowę najmu okazjonalnego" },
        { pl: "kaucja zwrotna", ua: "поворотний завдаток", col: "wpłacić / potrącić kaucję" },
        { pl: "czynsz administracyjny i opłaty licznikowe", ua: "адміністративний чинш та оплата за лічильниками", col: "regulować czynsz i opłaty" },
        { pl: "protokół zdawczo-odbiorczy", ua: "акт приймання-передачі приміщення", col: "sporządzić protokół zdawczo-odbiorczy" },
        { pl: "usterka techniczna / awaria instalacji", ua: "технічна несправність / аварія мережі", col: "zgłosić usterkę techniczną" },
        { pl: "odpowietrzyć grzejnik (kaloryfer)", ua: "спустити повітря з радіатора", col: "zapowietrzony grzejnik przed sezonem" },
        { pl: "przeprowadzka / rozpakować kartony", ua: "переїзд / розпакувати коробки", col: "kartony przeprowadzkowe" }
      ],
      readingParagraphs: [
        "Przekazanie kluczy do wynajmowanego mieszkania to moment, który powinien zostać poprzedzony starannym dopełnieniem formalności. W Polsce coraz większą popularnością cieszy się <span class='vocab-highlight' data-ua='договір оказійної оренди'>umowa najmu okazjonalnego</span>, ponieważ skuteczniej zabezpiecza interesy właściciela lokalu.",
        "Zanim jednak <span class='vocab-highlight' data-ua='орендар (винаймач)'>najemca</span> wniesie swoje kartony z rzeczami osobistymi, obie strony powinny wspólnie sporządzić <span class='vocab-highlight' data-ua='акт приймання-передачі'>protokół zdawczo-odbiorczy</span>. Dokument ten zawiera spis wyposażenia, stan liczników mediów oraz opis ewentualnych usterek zauważonych w dniu odbioru lokalu. Dzięki temu przy rozwiązaniu umowy uniknie się nieporozumień dotyczących zwrotu <span class='vocab-highlight' data-ua='поворотний завдаток'>kaucji</span>.",
        "Jeżeli w mieszkaniu tuż przed wprowadzeniem się nowego lokatora pojawi się drobny problem techniczny, na przykład zapowietrzony grzejnik przed sezonem grzewczym, jego usunięcie zazwyczaj leży po stronie <span class='vocab-highlight' data-ua='орендодавця (власника)'>wynajmującego</span>. Natomiast bieżąca konserwacja oraz drobne naprawy wynikające ze zwykłego użytkowania obciążają już najemcę."
      ],
      closedQuestions: [
        { q: "1. Protokół zdawczo-odbiorczy sporządza się dopiero w dniu wyprowadzki najemcy z mieszkania.", answer: "Fałsz" },
        { q: "2. Za usunięcie zapowietrzonego grzejnika przed wprowadzeniem się nowego lokatora zazwyczaj odpowiada wynajmujący.", answer: "Prawda" },
        { q: "3. W tekście wspomniano, że umowę najmu okazjonalnego w Polsce można zawrzeć wyłącznie na okres minimum dwóch lat.", answer: "Brak informacji" }
      ],
      openQuestion: {
        q: "4. Odpowiedź otwarta: Jakie informacje zawiera protokół zdawczo-odbiorczy i dlaczego jego sporządzenie jest ważne?",
        modelAnswer: "Dokument ten zawiera spis wyposażenia, stan liczników mediów oraz opis ewentualnych usterek w dniu odbioru lokalu, co pozwala uniknąć nieporozumień dotyczących zwrotu kaucji przy rozwiązaniu umowy."
      }
    },
    module2: {
      xp: 20,
      grammarHtml: `
        <p><strong>1) Aspekt dokonany i niedokonany (Вид дієслова)</strong><br/>
        • <strong>Czas przyszły:</strong> dokonany (<em>podpiszę, sprawdzi</em> — результат) vs niedokonany (<em>będę podpisywać, będzie naprawiać</em> — процес).<br/>
        • <strong>Tryb rozkazujący z przeczeniem (Заперечення!):</strong><br/>
        Dokonany (Tak!): <em>Podpisz umowę!</em> → Niedokonany (Nie!): <em>Nie podpisuj umowy bez czytania!</em></p>
        <p><strong>2) Przyimki złożone i przestrzenne <span class="case-tag">+ Dopełniacz</span></strong><br/>
        <code>obok</code> (поруч із), <code>naprzeciwko</code> (навпроти), <code>wzdłuż</code> (уздовж), <code>w głębi</code> (у глибині), <code>wskutek</code> (внаслідок), <code>z powodu</code> (через).<br/>
        <em>Przykłady:</em> obok małego stolika, w głębi salonu, z powodu usterki kaloryfera.</p>
      `,
      tasks: [
        {
          type: "input",
          label: "Zadanie A (1/5): Tryb rozkazujący z przeczeniem",
          prompt: "Podpisz ten protokół zdawczo-odbiorczy! → Nie ___________ tego protokołu zdawczo-odbiorczego!",
          placeholder: "Wpisz formę niedokonaną...",
          accepted: ["podpisuj"],
          hint: "podpisać (док.) → podpisywać (недок.) → Nie podpisuj!"
        },
        {
          type: "input",
          label: "Zadanie A (2/5): Tryb rozkazujący z przeczeniem",
          prompt: "Otwórz okno w ogrzewanym pokoju! → Nie ___________ okna w ogrzewanym pokoju!",
          placeholder: "Wpisz formę niedokonaną...",
          accepted: ["otwieraj"],
          hint: "otworzyć (док.) → otwierać (недок.) → Nie otwieraj!"
        },
        {
          type: "input",
          label: "Zadanie A (3/5): Tryb rozkazujący z przeczeniem",
          prompt: "Wpłać kaucję przed obejrzeniem mieszkania! → Nie ___________ kaucji przed obejrzeniem mieszkania!",
          placeholder: "Wpisz formę niedokonaną...",
          accepted: ["wpłacaj"],
          hint: "wpłacić (док.) → wpłacać (недок.) → Nie wpłacaj!"
        },
        {
          type: "input",
          label: "Zadanie A (4/5): Tryb rozkazujący z przeczeniem",
          prompt: "Odpowietrz grzejnik samodzielnie! → Nie ___________ grzejnika samodzielnie!",
          placeholder: "Wpisz formę niedokonaną...",
          accepted: ["odpowietrzaj"],
          hint: "odpowietrzyć (док.) → odpowietrzać (недок.) → Nie odpowietrzaj!"
        },
        {
          type: "input",
          label: "Zadanie A (5/5): Tryb rozkazujący z przeczeniem",
          prompt: "Wyrzuć stare kartony przeprowadzkowe! → Nie ___________ starych kartonów przeprowadzkowych!",
          placeholder: "Wpisz formę niedokonaną...",
          accepted: ["wyrzucaj"],
          hint: "wyrzucić (док.) → wyrzucać (недок.) → Nie wyrzucaj!"
        },
        {
          type: "choice",
          label: "Zadanie B (1/5): Przyimki z Dopełniaczem",
          prompt: "Mały drewniany stolik stoi ___________ kanapy.",
          options: ["obok", "wskutek", "wzdłuż"],
          correctIndex: 0,
          hint: "obok + Dopełniacz (поруч із диваном)"
        },
        {
          type: "choice",
          label: "Zadanie B (2/5): Przyimki z Dopełniaczem",
          prompt: "Fachowiec klęczy ___________ pokoju, tuż przy drzwiach balkonowych.",
          options: ["z powodu", "w głębi", "wskutek"],
          correctIndex: 1,
          hint: "w głębi pokoju (у глибині кімнати)"
        },
        {
          type: "choice",
          label: "Zadanie B (3/5): Przyimki z Dopełniaczem",
          prompt: "Właścicielka stoi ___________ nowego najemcy i wręcza mu klucze.",
          options: ["naprzeciwko", "wskutek", "wzdłuż"],
          correctIndex: 0,
          hint: "naprzeciwko nowego najemcy (навпроти нового орендаря)"
        },
        {
          type: "choice",
          label: "Zadanie B (4/5): Przyimki z Dopełniaczem",
          prompt: "Ogrzewanie nie działało prawidłowo ___________ zapowietrzenia kaloryfera.",
          options: ["obok", "z powodu", "naprzeciwko"],
          correctIndex: 1,
          hint: "z powodu + Dopełniacz (через заповітрювання радіатора)"
        },
        {
          type: "choice",
          label: "Zadanie B (5/5): Przyimki z Dopełniaczem",
          prompt: "___________ awarii instalacji wodnej konieczne było wezwanie hydraulika.",
          options: ["Wskutek", "W głębi", "Naprzeciwko"],
          correctIndex: 0,
          hint: "Wskutek + Dopełniacz (внаслідок аварії)"
        }
      ]
    },
    module3: {
      xp: 25,
      modelDescription: [
        {
          tab: "1. Wstęp i 1. plan",
          text: "Ilustracja przedstawia moment przekazania kluczy do wynajmowanego mieszkania. Na pierwszym planie w jasnym salonie starsza kobieta — najprawdopodobniej właścicielka lokalu — wręcza pęk kluczy młodemu mężczyźnie, który będzie nowym najemcą. Obok nich stoi niewielki drewniany stolik, na którym leży podpisana już umowa najmu."
        },
        {
          tab: "2. Szczegóły",
          text: "Na podłodze po lewej stronie widać dwa tekturowe pudła przeprowadzkowe wypełnione książkami oraz lampką biurkową, co świadczy o tym, że lokator dopiero się wprowadza."
        },
        {
          tab: "3. Tło i atmosfera",
          text: "W głębi pokoju, przy dużym oknie i drzwiach prowadzących na balkon, klęczy lub pochyla się fachowiec w stroju roboczym. Obok niego stoi skrzynka z narzędziami — mężczyzna najwyraźniej sprawdza albo odpowietrza ścienny grzejnik. Cała scena wygląda naturalnie i pokazuje typową sytuację związaną ze zmianą miejsca zamieszkania."
        }
      ],
      speakingQuestions: [
        {
          q: "1. Opisz dokładnie, co dzieje się na drugim planie ilustracji i jak Twoim zdaniem ta sytuacja wiąże się z podpisaniem protokołu zdawczo-odbiorczego.",
          tips: "Wspomnij o fachowcu sprawdzającym grzejnik przed sezonem grzewczym i wpisaniu stanu instalacji do protokołu."
        },
        {
          q: "2. Na jakie trzy rzeczy należy zwrócić szczególną uwagę przed podpisaniem umowy najmu mieszkania w obcym kraju? Uzasadnij swój wybór.",
          tips: "Np. 1) wysokość kaucji i warunki jej zwrotu, 2) okres wypowiedzenia, 3) stan liczników w protokole."
        }
      ],
      exercise3Type: "mcq",
      questions: [
        { q: "1. Kobieta wręcza mężczyźnie:", options: ["a) dowód osobisty", "b) pęk kluczy", "c) rachunek za prąd"], correctIndex: 1 },
        { q: "2. Na małym stoliku leży:", options: ["a) umowa najmu", "b) paszport", "c) ulotka reklamowa"], correctIndex: 0 },
        { q: "3. Na podłodze stoją kartony z:", options: ["a) talerzami", "b) ubraniami", "c) książkami i lampką"], correctIndex: 2 },
        { q: "4. Fachowiec w głębi pokoju używa:", options: ["a) skrzynki narzędziowej", "b) odkurzacza", "c) malarskiego pędzla"], correctIndex: 0 },
        { q: "5. Element instalacji sprawdzany przy oknie to:", options: ["a) klimatyzator", "b) grzejnik ścienny (kaloryfer)", "c) piec gazowy"], correctIndex: 1 },
        { q: "6. Drzwi widoczne za fachowcem prowadzą na:", options: ["a) klatkę schodową", "b) balkon", "c) strych"], correctIndex: 1 }
      ]
    }
  }
];
