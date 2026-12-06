window.POSSUM_LESSONS = window.POSSUM_LESSONS || [];

window.POSSUM_LESSONS.push(
  {
    id: 'LESSON_B2_07',
    course: 'pl-b2',
    pakiet: 3,
    clusterIndex: 7,
    title: 'Klaster 7: Ekologia w mieście i jakość powietrza',
    subtitle: 'Екологія в місті та якість повітря',
    duration: '30–40 хв',
    media: './media/b2_bus_stop_exhaust_smog_fixed.jpg',
    module1: {
      vocab: [
        {
          term: 'emisja spalin',
          translation: 'викиди вихлопних газів',
          example: 'ograniczyć emisję spalin w centrum miasta'
        },
        {
          term: 'zanieczyszczenie powietrza',
          translation: 'забруднення повітря',
          example: 'walczyć z zanieczyszczeniem powietrza'
        },
        {
          term: 'strefa czystego transportu',
          translation: 'зона чистого транспорту',
          example: 'wprowadzić strefę czystego transportu'
        },
        {
          term: 'komunikacja miejska / tabor autobusowy',
          translation: 'міський транспорт / автобусний парк',
          example: 'wymienić przestarzały tabor autobusowy'
        },
        {
          term: 'układ oddechowy',
          translation: 'дихальна система',
          example: 'podrażnienie układu oddechowego'
        },
        {
          term: 'pyły zawieszone (PM2.5 / PM10)',
          translation: 'завислі тверді частинки',
          example: 'przekroczyć dopuszczalne normy pyłów zawieszonych'
        },
        {
          term: 'ekologiczny środek transportu',
          translation: 'екологічний вид транспорту',
          example: 'przesiąść się na ekologiczny środek transportu'
        },
        {
          term: 'uciążliwość dla mieszkańców',
          translation: 'незручність / обтяжливість для мешканців',
          example: 'zmniejszyć uciążliwość ruchu ulicznego dla mieszkańców'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Jakość powietrza w dużych aglomeracjach stanowi obecnie jedno z najpoważniejszych wyzwań zdrowia publicznego w Europie. Choć przez lata główną przyczyną zimowego smogu w Polsce było ogrzewanie domów przestarzałymi piecami, w ścisłych centrach miast coraz większy udział w zanieczyszczeniu powietrza ma transport drogowy. Gęste kłęby spalin wydobywające się ze starszych pojazdów z silnikami wysokoprężnymi zawierają szkodliwe tlenki azotu oraz pyły zawieszone, które bezpośrednio podrażniają układ oddechowy pieszych i pasażerów czekających na przystankach. Aby temu przeciwdziałać, kolejne samorządy decydują się na modernizację taboru autobusowego oraz wyznaczanie stref czystego transportu. Zwolennicy tych rozwiązań podkreślają, że inwestycje w autobusy elektryczne i wodorowe nie tylko poprawiają komfort życia w mieście, lecz także realnie obniżają koszty leczenia chorób cywilizacyjnych.”',
      questions: [
        {
          statement: 'W ścisłych centrach dużych miast transport drogowy ma coraz większy wpływ na zanieczyszczenie powietrza.',
          correctIndex: 0,
          explanation: 'Prawda — w ścisłych centrach miast coraz większy udział w zanieczyszczeniu powietrza ma transport drogowy.'
        },
        {
          statement: 'Spaliny ze starszych silników wysokoprężnych nie stanowią zagrożenia dla pieszych na przystankach.',
          correctIndex: 1,
          explanation: 'Fałsz — spaliny zawierają szkodliwe tlenki azotu oraz pyły zawieszone, które podrażniają układ oddechowy.'
        },
        {
          statement: 'W tekście podano dokładny rok, w którym wszystkie autobusy w Warszawie zostaną wymienione na elektryczne.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie podano żadnej konkretnej daty wymiany taboru.'
        }
      ],
      openQuestion: {
        question: 'Jakie dwa działania podejmowane przez samorządy w celu poprawy jakości powietrza wymieniono w tekście?',
        sampleAnswer:
          'Są to modernizacja taboru autobusowego (inwestycje w autobusy elektryczne i wodorowe) oraz wyznaczanie stref czystego transportu.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Składnia czasowników ruchu i przyimków przestrzennych (z + Dopełniacz, na + Biernik / Miejscownik):\n' +
        '• Джерело або вихід назовні — z + Dopełniacz: wydobywać się z rury wydechowej, wysiąść z autobusu.\n' +
        '• Увага на інтерференцію: czekać na + Biernik (czekać na autobus), але czekamy gdzie? — na przystanku (Miejscownik).\n\n' +
        '2) Tryb przypuszczający (Умовний спосіб — gdyby + -by):\n' +
        '• Частка -by рухома і приєднується до gdyby або до дієслова: Gdyby miasto wymieniło stare autobusy, powietrze byłoby czystsze.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Władze miasta planują (NOWOCZESNY → rzeczownik) ___________ komunikacji miejskiej.',
            answers: ['unowocześnienie', 'modernizację']
          },
          {
            prompt: 'Gęsty dym jest bardzo (SZKODA → przymiotnik) ___________ dla zdrowia przechodniów.',
            answers: ['szkodliwy']
          },
          {
            prompt: 'Gdyby pasażerowie częściej (WYBIERAĆ, 3. os. l.mn., tryb przypuszczający) ___________ rower, korki byłyby mniejsze.',
            answers: ['wybierali']
          },
          {
            prompt: 'Samorządy dążą do (OGRANICZYĆ → rzeczownik odczasownikowy) ___________ ruchu samochodowego w centrum.',
            answers: ['ograniczenia']
          }
        ],
        clozeExercises: [
          {
            before: '',
            options: ['Niewątpliwie', 'Co więcej', 'Mimo to'],
            answer: 'Niewątpliwie',
            after: 'kwestia czystego powietrza w miastach budzi dziś żywe dyskusje.'
          },
          {
            before: '',
            options: ['Z jednej strony', 'Podsumowując', 'Wskutek tego'],
            answer: 'Z jednej strony',
            after: 'kierowcy obawiają się ograniczeń wjazdu do centrum,'
          },
          {
            before: '',
            options: ['z drugiej jednak strony', 'na przykład', 'ponieważ'],
            answer: 'z drugiej jednak strony',
            after: 'mieszkańcy mają pełne prawo do życia w zdrowym środowisku.'
          },
          {
            before: '',
            options: ['Reasumując', 'Natomiast', 'Gdyby'],
            answer: 'Reasumując',
            after: ', rozwój ekologicznego transportu publicznego jest jedyną rozsądną drogą.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Ten stary autobus strasznie kopci i truje ludzi na przystanku.',
            options: [
              'Ten autobus puszcza czarny dym i przeszkadza pasażerom.',
              'Przestarzały pojazd emituje nadmierną ilość spalin, co stanowi zagrożenie dla zdrowia osób oczekujących na przystanku.',
              'Stary wóz bardzo dymi na ulicy i ludzie muszą kaszleć.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Miasto powinno zrobić zakaz wjazdu dla starych aut.',
            options: [
              'Władze miejskie powinny rozważyć wprowadzenie strefy czystego transportu.',
              'Urząd musi zabronić starym samochodom jeździć po mieście.',
              'Trzeba zamknąć ulice dla wszystkich starych aut w centrum.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Mężczyzna stojący na przystanku zakrył usta dłonią, ponieważ', isError: false },
            {
              text: 'nie bezpieczne',
              isError: true,
              options: ['niebezpieczne', 'nie-bezpieczne', 'niebezpiecznych'],
              correct: 'niebezpieczne',
              explanation: 'Частка „nie” з прикметниками у звичайному ступені пишеться разом: „niebezpieczne”.'
            },
            { text: 'spaliny utrudniały mu oddychanie.', isError: false },
            {
              text: 'Gdy by',
              isError: true,
              options: ['Gdyby', 'Gdy-by', 'Gdybym'],
              correct: 'Gdyby',
              explanation: 'Сполучник „gdyby” завжди пишеться разом.'
            },
            { text: 'komunikacja miejska korzystała wyłącznie z pojazdów elektrycznych, jakość powietrza w mieście', isError: false },
            {
              text: 'poprawiła by',
              isError: true,
              options: ['poprawiłaby', 'poprawiła-by', 'poprawiłoby'],
              correct: 'poprawiłaby',
              explanation: 'Частка „-by” після особової форми дієслова пишеться разом: „poprawiłaby”.'
            },
            { text: 'się znacząco.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Pierwszy plan',
          options: [
            'Na pierwszym planie na chodniku przed przystankiem autobusowym stoi mężczyzna w szarym garniturze i krawacie, który pochyla się do przodu, kaszle i zasłania usta prawą dłonią.',
            'Na pierwszym planie w nowoczesnym biurze siedzi dwóch programistów przed monitorami.',
            'W centrum kadru widać rodzinę siedzącą na kocu piknikowym w słonecznym parku.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Po prawej stronie sprzedawca waży warzywa na tradycyjnej wadze szalkowej.',
            'Po lewej stronie odjeżdża niebieski autobus miejski z napisem «MZK WARSZAWA», z którego rury wydechowej wydobywają się gęste kłęby czarnego dymu, natomiast na ławce pod wiatą siedzi mały opos w niebieskiej maseczce ochronnej.',
            'Na ławce pod wiatą leży otwarta walizka oraz aparat fotograficzny.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'W tle rozciąga się piaszczysta plaża oraz spokojne morze z białymi żaglówkami.',
            'Za przystankiem widać wysokie drewniane regały biblioteczne pełne książek.',
            'W tle widać sznur samochodów stojących w korku, miejskie kamienice i bloki oraz pochmurne, zadymione niebo, a na bruku obok kałuży leżą dwie ulotki, co wzmacnia wrażenie zanieczyszczonej przestrzeni miejskiej.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst B2',
          options: [
            'Moim zdaniem ilustracja w wyrazisty sposób zwraca uwagę na problem nadmiernej emisji spalin w dużych miastach oraz na konieczność inwestowania w ekologiczny transport publiczny.',
            'Uważam, że mężczyzna na przystanku cieszy się ze świeżego powietrza po deszczu.',
            'Sądzę, że autobus zatrzymuje się, aby zabrać pasażerów na wycieczkę w góry.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: '',
          options: ['Na pierwszym planie', 'W tle', 'Pod wiatą'],
          answer: 'Na pierwszym planie',
          after: 'po prawej stronie przystanku stoi mężczyzna zasłaniający usta dłonią.'
        },
        {
          before: '',
          options: ['Po lewej stronie', 'Na kostce brukowej', 'W głębi parku'],
          answer: 'Po lewej stronie',
          after: 'odjeżdża niebieski autobus komunikacji miejskiej.'
        },
        {
          before: '',
          options: ['Z rury wydechowej', 'Spod ławki', 'Z okna autobusu'],
          answer: 'Z rury wydechowej',
          after: 'autobusu wydobywają się gęste kłęby czarnego dymu.'
        },
        {
          before: 'Na drewnianej ławce',
          options: ['pod wiatą', 'na jezdni', 'za przystankiem'],
          answer: 'pod wiatą',
          after: 'siedzi mały opos w maseczce ochronnej.'
        },
        {
          before: '',
          options: ['Na kostce brukowej', 'Na dachu wiaty', 'Na masce samochodu'],
          answer: 'Na kostce brukowej',
          after: 'obok kałuży leżą dwie porzucone ulotki.'
        },
        {
          before: '',
          options: ['W tle', 'Na pierwszym planie', 'Na ławce'],
          answer: 'W tle',
          after: 'widać sznur samochodów oraz zadymione niebo nad miastem.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jakie elementy widoczne na ilustracji świadczą o tym, że sytuacja jest uciążliwa i niezdrowa dla otoczenia? Uzasadnij swoją wypowiedź.',
          cliche: 'Świadczą o tym gęste kłęby czarnego dymu wydobywające się z rury wydechowej autobusu, kaszlący mężczyzna zasłaniający usta oraz opos w maseczce ochronnej.'
        },
        {
          question: 'Czy władze dużych miast powinny całkowicie zakazać wjazdu starszych samochodów spalinowych do centrum? Przedstaw po dwa argumenty za i przeciw.',
          cliche: 'Z jednej strony strefa czystego transportu znacząco poprawia jakość powietrza, z drugiej jednak strony dla wielu mieszkańców wymiana auta wiąże się z wysokimi kosztami.'
        }
      ]
    }
  },
  {
    id: 'LESSON_B2_08',
    course: 'pl-b2',
    pakiet: 3,
    clusterIndex: 8,
    title: 'Klaster 8: Relacje międzyludzkie, emocje i przełomowe chwile',
    subtitle: 'Міжособистісні стосунки, емоції та переломні моменти',
    duration: '30–40 хв',
    media: './media/b2_prague_proposal_night_fixed.jpg',
    module1: {
      vocab: [
        {
          term: 'oświadczyny / oświadczyć się',
          translation: 'освідчення / освідчитися',
          example: 'zorganizować romantyczne oświadczyny'
        },
        {
          term: 'wzruszenie / być głęboko wzruszonym',
          translation: 'розчулення / бути глибоко розчуленим',
          example: 'nie kryć łez wzruszenia'
        },
        {
          term: 'zaskoczenie / zdumienie',
          translation: 'здивування / подив',
          example: 'zareagować z autentycznym zaskoczeniem'
        },
        {
          term: 'zaangażowanie emocjonalne',
          translation: 'емоційна залученість',
          example: 'budować relację opartą na zaangażowaniu emocjonalnym'
        },
        {
          term: 'punkt zwrotny',
          translation: 'поворотний момент',
          example: 'stanowić ważny punkt zwrotny w życiu'
        },
        {
          term: 'sceneria / malownicze otoczenie',
          translation: 'декорації, атмосфера місця / мальовниче оточення',
          example: 'wybrać malowniczą scenerię na ważną uroczystość'
        },
        {
          term: 'wspólne plany na przyszłość',
          translation: 'спільні плани на майбутнє',
          example: 'snuć wspólne plany na przyszłość'
        },
        {
          term: 'symbol przywiązania',
          translation: 'символ прив\'язаності / вірності',
          example: 'wręczyć pierścionek jako symbol przywiązania'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Współczesne podejście do budowania trwałych relacji coraz częściej łączy przywiązanie do tradycji z potrzebą autentyczności. Choć sposób, w jaki młodzi ludzie podejmują decyzję o wspólnym życiu, uległ na przestrzeni ostatnich dekad znacznym przemianom, sam moment oświadczyn wciąż postrzegany jest jako symboliczny punkt zwrotny w historii związku. Psychologowie zauważają, że oprawa tego wydarzenia — na przykład wyjazd do historycznego europejskiego miasta czy wybór wyjątkowej wieczornej scenerii — pełni funkcję nie tylko estetyczną, lecz także emocjonalną. Takie chwile pozwalają parze zatrzymać się w codziennym pośpiechu, wyrazić wdzięczność oraz potwierdzić gotowość do dzielenia odpowiedzialności za wspólną przyszłość. Co więcej, odwoływanie się do własnych korzeni kulturowych, widoczne choćby w elementach tradycyjnego stroju, nadaje osobistym uroczystościom głębszy, niepowtarzalny wymiar.”',
      questions: [
        {
          statement: 'Zdaniem psychologów wyjątkowa oprawa oświadczyn ma znaczenie wyłącznie estetyczne.',
          correctIndex: 1,
          explanation: 'Fałsz — oprawa pełni funkcję nie tylko estetyczną, lecz także emocjonalną.'
        },
        {
          statement: 'Odwoływanie się do elementów własnej tradycji kulturowej nadaje osobistym wydarzeniom głębszy charakter.',
          correctIndex: 0,
          explanation: 'Prawda — odwoływanie się do własnych korzeni kulturowych nadaje uroczystościom głębszy wymiar.'
        },
        {
          statement: 'W tekście wspomniano, że większość par w Europie organizuje zaręczyny wyłącznie w okresie letnim.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie ma danych o porze roku.'
        }
      ],
      openQuestion: {
        question: 'Jaką funkcję emocjonalną pełnią uroczyste oświadczyny według autorów tekstu?',
        sampleAnswer:
          'Pozwalają one parze zatrzymać się w codziennym pośpiechu, wyrazić wdzięczność oraz potwierdzić gotowość do wspólnej odpowiedzialności za przyszłość.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Czasowniki zwrotne i rekcja uczuć (wzruszyć się + Narzędnik, oświadczyć się + Celownik):\n' +
        '• wzruszyć się gestem (розчулитися жестом), zachwycić się panoramą (захопитися панорамою).\n' +
        '• oświadczyć się komuś (Celownik): oświadczyć się dziewczynie / swojej partnerce.\n\n' +
        '2) Wyrażanie przypuszczeń na egzaminie B2:\n' +
        '• Підрядні речення з комою: Wydaje mi się, że ona płacze ze szczęścia.\n' +
        '• Модальні прислівники на початку речення БЕЗ коми: Najwyraźniej para jest bardzo szczęśliwa.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Kobieta nie mogła ukryć ogromnego (WZRUSZYĆ SIĘ → rzeczownik) ___________.',
            answers: ['wzruszenia']
          },
          {
            prompt: 'Wieczorna panorama miasta wyglądała niezwykle (MALOWNICZY → przysłówek) ___________.',
            answers: ['malowniczo']
          },
          {
            prompt: 'Mężczyzna postanowił oświadczyć się (SWOJA PARTNERKA → Celownik) ___________.',
            answers: ['swojej partnerce']
          },
          {
            prompt: 'To wydarzenie okazało się prawdziwym punktem (ZWRÓCIĆ → przymiotnik) ___________ w ich życiu.',
            answers: ['zwrotnym']
          }
        ],
        clozeExercises: [
          {
            before: '',
            options: ['Moim zdaniem', 'W przeciwieństwie do', 'Pomimo'],
            answer: 'Moim zdaniem',
            after: 'tradycyjne gesty w relacjach nadal mają ogromną wartość.'
          },
          {
            before: '',
            options: ['Świadczy o tym fakt, że', 'Mimo to', 'Zamiast tego'],
            answer: 'Świadczy o tym fakt, że',
            after: 'wiele par przywiązuje dużą wagę do oprawy ważnych chwil.'
          },
          {
            before: '',
            options: ['Co więcej', 'Z kolei', 'Aczkolwiek'],
            answer: 'Co więcej',
            after: ', nawiązanie do własnej kultury, na przykład poprzez haftowany strój, podkreśla autentyczność uczuć.'
          },
          {
            before: '',
            options: ['Podsumowując', 'Gdyby', 'Dopóki'],
            answer: 'Podsumowując',
            after: ', najważniejsza pozostaje jednak szczerość intencji.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Dziewczyna była w szoku i aż się popłakała, jak zobaczyła pierścionek.',
            options: [
              'Dziewczyna strasznie się zdziwiła i zaczęła płakać na moście.',
              'Kobieta zareagowała głębokim wzruszeniem i autentycznym zaskoczeniem, nie kryjąc łez radości.',
              'Ona zrobiła wielkie oczy i złapała się za twarz ze zdziwienia.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Chłopak specjalnie wybrał ładne miejsce wieczorem, żeby to dobrze wyglądało.',
            options: [
              'Mężczyzna starannie zaplanował wieczorną scenerię na tle zabytkowej architektury, aby nadać chwili wyjątkowy charakter.',
              'Chłopak przyprowadził ją wieczorem nad rzekę, bo tam jest ładnie.',
              'On klęknął w fajnym miejscu nocą, żeby zrobić wrażenie.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Młody mężczyzna klęczy na bruku, ponieważ pragnie wręczyć swojej partnerce', isError: false },
            {
              text: 'nie zapomniany',
              isError: true,
              options: ['niezapomniany', 'nie-zapomniany', 'niezapomnianego'],
              correct: 'niezapomniany',
              explanation: 'Частка „nie” з дієприкметниками пишеться разом: „niezapomniany”.'
            },
            { text: 'pierścionek zaręczynowy. Kobieta,', isError: false },
            {
              text: 'ktura',
              isError: true,
              options: ['która', 'który', 'którą'],
              correct: 'która',
              explanation: 'У відносному займеннику „który / która” завжди пишеться „ó”.'
            },
            { text: 'jest niezwykle zaskoczona, zasłania usta dłońmi.', isError: false },
            {
              text: 'Najwyraźniej,',
              isError: true,
              options: ['Najwyraźniej', 'Najwyrażniej', 'Najwyraźniej że'],
              correct: 'Najwyraźniej',
              explanation: 'Після модального прислівника „Najwyraźniej” на початку речення кома не ставиться.'
            },
            { text: 'oboje zapamiętają ten wieczór na całe życie.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Pierwszy plan',
          options: [
            'Na pierwszym planie na brukowanym tarasie widokowym młody mężczyzna w granatowej marynarce i haftowanej koszuli klęczy na jednym kolanie przed kobietą w granatowej sukience z haftem.',
            'Na pierwszym planie w gabinecie lekarskim siedzi lekarka w białym fartuchu i rozmawia z pacjentką.',
            'W centrum kadru widzimy dwoje turystów z plecakami oglądających mapę na rynku.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Mężczyzna nalewa sok z dzbanka do szklanki chłopca siedzącego na kocu.',
            'Mężczyzna z uśmiechem trzyma otwarte pudełeczko z pierścionkiem, natomiast kobieta ze łzami wzruszenia w oczach zasłania usta obiema dłońmi, a po prawej stronie na kamiennym murku siedzi mały opos w kapeluszu.',
            'Kobieta pakuje świeże warzywa do płóciennej torby przy drewnianym straganie.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'W tle widać szafę serwerową z kolorowymi kablami za szklaną ścianą biura.',
            'Za postaciami rozciąga się las sosnowy oraz ośnieżone szczyty górskie o zachodzie słońca.',
            'W tle za rzeką rozciąga się wieczorna, oświetlona panorama zabytkowej Pragi z kamiennym mostem i zamkiem na wzgórzu pod ciemnogranatowym, rozgwieżdżonym niebem, co tworzy niezwykle romantyczną atmosferę.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst B2',
          options: [
            'Uważam, że ilustracja przedstawia jeden z najważniejszych momentów w życiu dwojga ludzi, w którym osobiste emocje harmonijnie łączą się z szacunkiem dla własnej tradycji kulturowej.',
            'Moim zdaniem para pokłóciła się podczas wieczornego spaceru i zamierza się rozstać.',
            'Sądzę, że mężczyzna zgubił klucze do mieszkania i szuka ich na bruku.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Młody mężczyzna klęczy',
          options: ['na jednym kolanie', 'na kamiennym murku', 'na moście'],
          answer: 'na jednym kolanie',
          after: 'i trzyma otwarte pudełeczko z pierścionkiem.'
        },
        {
          before: 'Wzruszona kobieta zasłania usta',
          options: ['obiema dłońmi', 'papierową mapą', 'kwiatami'],
          answer: 'obiema dłońmi',
          after: 'w geście zaskoczenia.'
        },
        {
          before: '',
          options: ['Po prawej stronie', 'Na środku rzeki', 'Za zamkiem'],
          answer: 'Po prawej stronie',
          after: 'na kamiennym murku siedzi mały opos w kapeluszu.'
        },
        {
          before: 'W tle',
          options: ['za rzeką', 'pod murkiem', 'na tarasie'],
          answer: 'za rzeką',
          after: 'rozciąga się oświetlona panorama zabytkowej Pragi.'
        },
        {
          before: 'Ponad kamiennym mostem',
          options: ['na wzgórzu', 'w dolinie', 'nad rzeką'],
          answer: 'na wzgórzu',
          after: 'wznosi się historyczny zamek.'
        },
        {
          before: 'Cała scena rozgrywa się wieczorem',
          options: ['pod rozgwieżdżonym niebem', 'w jasnej kuchni', 'na dworcu kolejowym'],
          answer: 'pod rozgwieżdżonym niebem',
          after: '.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Na podstawie wyrazu twarzy oraz mowy ciała obu postaci określ, jakie emocje towarzyszą tej scenie. Uzasadnij swoją odpowiedź.',
          cliche: 'Widać głębokie wzruszenie i autentyczne zaskoczenie kobiety, która zasłania usta dłońmi i ma łzy radości w oczach, oraz radość i zaangażowanie uśmiechniętego mężczyzny.'
        },
        {
          question: 'Czy tradycyjne zaręczyny i uroczysta oprawa ważnych wydarzeń rodzinnych są dziś nadal potrzebne młodemu pokoleniu? Przedstaw swoje stanowisko.',
          cliche: 'Moim zdaniem takie uroczystości nadal odgrywają ważną rolę, ponieważ pozwalają zatrzymać się w codziennym pośpiechu i nadać przełomowym chwilom symboliczny wymiar.'
        }
      ]
    }
  },
  {
    id: 'LESSON_B2_09',
    course: 'pl-b2',
    pakiet: 3,
    clusterIndex: 9,
    title: 'Klaster 9: Świadoma konsumpcja i niemarnowanie żywności (Zero Waste)',
    subtitle: 'Усвідомлене споживання та немарнування їжі',
    duration: '30–40 хв',
    media: './media/b2_kitchen_food_saving_too_good_to_go.jpg',
    module1: {
      vocab: [
        {
          term: 'marnowanie żywności',
          translation: 'марнування харчових продуктів',
          example: 'przeciwdziałać marnowaniu żywności'
        },
        {
          term: 'termin przydatności do spożycia',
          translation: 'термін придатності до споживання',
          example: 'sprawdzać termin przydatności do spożycia'
        },
        {
          term: 'świadoma konsumpcja',
          translation: 'свідоме споживання',
          example: 'promować ideę świadomej konsumpcji'
        },
        {
          term: 'torba wielokrotnego użytku',
          translation: 'багаторазова сумка',
          example: 'korzystać z torby wielokrotnego użytku'
        },
        {
          term: 'kompostowanie bioodpadów',
          translation: 'компостування біовідходів',
          example: 'prowadzić domowe kompostowanie bioodpadów'
        },
        {
          term: 'nadwyżki żywności',
          translation: 'надлишки продовольства',
          example: 'ratować nadwyżki żywności w sklepach i restauracjach'
        },
        {
          term: 'racjonalne gospodarowanie zasobami',
          translation: 'раціональне управління ресурсами',
          example: 'uczyć racjonalnego gospodarowania zasobami'
        },
        {
          term: 'budżet domowy',
          translation: 'сімейний бюджет',
          example: 'odciążyć budżet domowy dzięki promocjom'
        }
      ],
      readingTitle: 'Tekst do czytania (Poziom B2)',
      readingText:
        '„Każdego roku w krajach Unii Europejskiej marnują się miliony ton pełnowartościowej żywności, z czego ponad połowa trafia do kosza w gospodarstwach domowych. Odpowiedzią na ten problem stał się ruch zero waste oraz aplikacje mobilne umożliwiające zakup niesprzedanych nadwyżek jedzenia po znacznie obniżonej cenie. Klienci odbierający tzw. paczki niespodzianki otrzymują pełnowartościowe pieczywo, warzywa czy gotowe dania, których termin przydatności do spożycia dobiega końca. Takie rozwiązanie przynosi podwójną korzyść: z jednej strony pozwala realnie odciążyć budżet domowy w okresie rosnących kosztów utrzymania, z drugiej zaś ogranicza ślad węglowy związany z produkcją i utylizacją odpadów. Uzupełnieniem tych nawyków jest rezygnacja z jednorazowych reklamówek na rzecz toreb wielokrotnego użytku oraz domowe kompostowanie resztek organicznych.”',
      questions: [
        {
          statement: 'Ponad połowa marnowanej w Unii Europejskiej żywności pochodzi z gospodarstw domowych.',
          correctIndex: 0,
          explanation: 'Prawda — ponad połowa marnowanej żywności trafia do kosza w gospodarstwach domowych.'
        },
        {
          statement: 'Produkty oferowane w aplikacjach ratujących żywność są przeterminowane i niezdatne do spożycia.',
          correctIndex: 1,
          explanation: 'Fałsz — są to pełnowartościowe produkty, których termin przydatności do spożycia dopiero dobiega końca.'
        },
        {
          statement: 'W tekście wskazano, że polskie supermarkety przekazują na cele charytatywne 80% swoich nadwyżek.',
          correctIndex: 2,
          explanation: 'Brak informacji — w tekście nie podano takiej wartości procentowej.'
        }
      ],
      openQuestion: {
        question: 'Jakie dwie główne korzyści płyną z korzystania z aplikacji umożliwiających zakup nadwyżek żywności według tekstu?',
        sampleAnswer:
          'Pozwala to odciążyć budżet domowy dzięki niższym cenom oraz ograniczyć ślad węglowy związany z produkcją i utylizacją odpadów.'
      }
    },
    module2: {
      grammarRuleUA:
        '1) Strona bierna i formy bezosobowe z się:\n' +
        '• W Unii Europejskiej marnuje się miliony ton jedzenia (дієслово в однині середнього роду при кількісно-іменниковому сполученні).\n\n' +
        '2) Różnica między kończyć się a kończyć oraz odmiana rzeczowników na -ość:\n' +
        '• Dziś kończy się termin (неперехідне дієслово з się).\n' +
        '• Іменники на -ość (żywność, przydatność, oszczędność) у Dopełniaczu мають закінчення -i: marnowanie żywności, termin przydatności.',
      step2a: {
        fillExercises: [
          {
            prompt: 'Świadome zakupy uczą nas większej (OSZCZĘDNY → rzeczownik) ___________.',
            answers: ['oszczędności']
          },
          {
            prompt: 'Na blacie leżą posiłki o krótkim terminie (PRZYDATNY → rzeczownik) ___________.',
            answers: ['przydatności']
          },
          {
            prompt: 'Kobieta używa torby wielokrotnego (UŻYĆ → rzeczownik) ___________.',
            answers: ['użytku']
          },
          {
            prompt: 'Resztki warzyw są przeznaczone do (KOMPOSTOWAĆ → rzeczownik odczasownikowy) ___________.',
            answers: ['kompostowania']
          }
        ],
        clozeExercises: [
          {
            before: '',
            options: ['W ostatnich latach', 'Mimo wszystko', 'Gdyby'],
            answer: 'W ostatnich latach',
            after: 'coraz więcej konsumentów zwraca uwagę na problem marnowania jedzenia.'
          },
          {
            before: '',
            options: ['Przykładem mogą być', 'W związku z tym', 'Aczkolwiek'],
            answer: 'Przykładem mogą być',
            after: 'aplikacje oferujące tzw. magiczne pudełka z jedzeniem w niższej cenie.'
          },
          {
            before: '',
            options: ['Dzięki temu', 'W przeciwieństwie do tego', 'Natomiast'],
            answer: 'Dzięki temu',
            after: 'klienci oszczędzają pieniądze, a sklepy nie wyrzucają dobrych produktów.'
          },
          {
            before: '',
            options: ['Warto podkreślić, że', 'Pomimo że', 'Zamiast'],
            answer: 'Warto podkreślić, że',
            after: 'nawet drobne codzienne nawyki mają realny wpływ na środowisko.'
          }
        ]
      },
      step2b: {
        styleChoices: [
          {
            prompt: 'Ta pani kupiła tanie jedzenie z apki, bo dzisiaj kończy się jego data ważności.',
            options: [
              'Kobieta wzięła przecenione jedzenie, żeby się nie zepsuło w sklepie.',
              'Kobieta skorzystała z aplikacji ratującej żywność, nabywając po obniżonej cenie pełnowartościowe produkty, których termin przydatności do spożycia dziś upływa.',
              'Pani kupiła pudełko z jedzeniem na ostatnią chwilę za małe pieniądze.'
            ],
            correctIndex: 1
          },
          {
            prompt: 'Zamiast brać jednorazówki, lepiej nosić swoją szmacianą torbę.',
            options: [
              'Zamiast korzystać z jednorazowych reklamówek, warto używać bawełnianej torby wielokrotnego użytku.',
              'Lepiej mieć swoją torbę z materiału niż ciągle brać plastikowe siatki.',
              'Nie bierzmy folii w sklepie, tylko nośmy torbę z domu.'
            ],
            correctIndex: 0
          }
        ],
        errorDetector: {
          tokens: [
            { text: 'Uśmiechnięta kobieta używa torby wielokrotnego', isError: false },
            {
              text: 'uzytku',
              isError: true,
              options: ['użytku', 'użydku', 'użytek'],
              correct: 'użytku',
              explanation: 'Орфографічна помилка: пишеться „ż” („użytku”).'
            },
            { text: 'i wybiera', isError: false },
            {
              text: 'produkty które',
              isError: true,
              options: ['produkty, które', 'produkty które,', 'produktów które'],
              correct: 'produkty, które',
              explanation: 'Перед підрядним сполучником „które” обовʼязково ставиться кома.'
            },
            { text: 'mają krótki termin ważności. Dzięki takim nawykom w jej domu', isError: false },
            {
              text: 'nie marnuję się',
              isError: true,
              options: ['nie marnuje się', 'nie marnują się', 'niemarnuje się'],
              correct: 'nie marnuje się',
              explanation: '3-тя особа однини має закінчення „-e” („nie marnuje się”), а „-ę” — це 1-ша особа.'
            },
            { text: 'ani okruszek żywności.', isError: false }
          ]
        }
      }
    },
    module3: {
      descriptionSteps: [
        {
          stepTitle: 'Krok 1: Pierwszy plan',
          options: [
            'Na pierwszym planie w jasnej kuchni stoi uśmiechnięta kobieta w wzorzystym kardiganie, która trzyma w lewej ręce materiałową torbę z napisem «Oszczędzaj z Possum School», a prawą dotyka świeżego brokułu na drewnianym blacie.',
            'Na pierwszym planie w sali konferencyjnej kandydat omawia swoje CV z rekruterami.',
            'W centrum kadru widać wolontariuszy zbierających śmieci w parku miejskim.'
          ],
          correctIndex: 0
        },
        {
          stepTitle: 'Krok 2: Szczegóły i czynności',
          options: [
            'Na blacie stoją wyłącznie słoiki z farbami oraz pędzle malarskie.',
            'Na blacie stoi otwarte fioletowe pudełko z napisem «Magiczne pudełko – A discounted food app», obok leżą marchewki, jabłka, bochenek chleba, słoik dżemu oraz dwa pojemniki z gotowymi daniami z etykietą «Dziś kończy się termin».',
            'Kobieta kroi tort urodzinowy i zapala świeczki na stole.'
          ],
          correctIndex: 1
        },
        {
          stepTitle: 'Krok 3: Tło i atmosfera',
          options: [
            'Za oknem widać zaśnieżone szczyty górskie oraz głęboką dolinę we mgle.',
            'W tle stoi szafa serwerowa z kolorowymi kablami oraz panoramiczne okno na wieżowce.',
            'Na parapecie po lewej stronie widać pojemnik z napisem «KOMPOST», na półkach stoją naczynia i rośliny doniczkowe, a spośród książek po prawej stronie wygląda mały opos, co nadaje wnętrzu ciepły i przyjazny charakter.'
          ],
          correctIndex: 2
        },
        {
          stepTitle: 'Krok 4: Własna opinia i kontekst B2',
          options: [
            'Moim zdaniem ilustracja doskonale promuje ideę świadomej konsumpcji i pokazuje, że proste codzienne wybory pozwalają jednocześnie oszczędzać pieniądze i chronić środowisko.',
            'Uważam, że kupowanie przecenionej żywności jest niebezpieczne i zawsze prowadzi do zatrucia.',
            'Sądzę, że w kuchni panuje bałagan spowodowany brakiem szafek kuchennych.'
          ],
          correctIndex: 0
        }
      ],
      spatialTasks: [
        {
          before: 'Uśmiechnięta kobieta stoi',
          options: ['przy drewnianym blacie', 'na parapecie', 'za regałem'],
          answer: 'przy drewnianym blacie',
          after: 'w jasnej kuchni.'
        },
        {
          before: 'Bohaterka trzyma',
          options: ['w lewej ręce', 'na ramieniu', 'pod stołem'],
          answer: 'w lewej ręce',
          after: 'bawełnianą torbę wielokrotnego użytku.'
        },
        {
          before: 'Na blacie stoi otwarte fioletowe pudełko',
          options: ['z napisem', 'bez etykiety', 'pod deską'],
          answer: 'z napisem',
          after: '«Magiczne pudełko».'
        },
        {
          before: '',
          options: ['Po lewej stronie', 'Na suficie', 'Za lodówką'],
          answer: 'Po lewej stronie',
          after: 'przez duże okno wpada naturalne światło dzienne.'
        },
        {
          before: '',
          options: ['Na parapecie', 'W zlewie', 'Na podłodze'],
          answer: 'Na parapecie',
          after: 'ustawiono pojemnik przeznaczony do kompostowania bioodpadów.'
        },
        {
          before: 'Na półce po prawej stronie',
          options: ['spośród książek', 'zza firanki', 'spod talerza'],
          answer: 'spośród książek',
          after: 'wygląda mały opos.'
        }
      ],
      opinionQuestions: [
        {
          question: 'Jakie elementy widoczne w kuchni świadczą o tym, że bohaterka ilustracji prowadzi ekologiczny i oszczędny styl życia? Wymień co najmniej trzy szczegóły.',
          cliche: 'Świadczą o tym bawełniana torba wielokrotnego użytku, pudełko z aplikacji ratującej żywność, produkty z etykietą krótkiego terminu ważności oraz pojemnik na kompost na parapecie.'
        },
        {
          question: 'Jakie są największe przyczyny marnowania żywności we współczesnych gospodarstwach domowych i jak można temu skutecznie zapobiegać?',
          cliche: 'Najczęstszą przyczyną są nieprzemyślane zakupy bez listy i złe przechowywanie produktów; można temu zapobiegać poprzez planowanie posiłków oraz korzystanie z aplikacji zero waste.'
        }
      ]
    }
  }
);
