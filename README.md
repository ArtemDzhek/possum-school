# Possum School — Program B2 (Pakiet 1) PWA v2

## Struktura plików
- `index.html` — szkielet PWA (UTF-8, SVG-ikona lupy w Lightbox, strefa kciuka, pasek polskich znaków)
- `styles.css` — paleta `#F8F7F4` / `#2F6F6D` / `#D98A3C`, maskotka oposa, pełna obsługa `reduce-motion`
- `app.js` — logika 3 klastrów, 3 modułów, punktacji XP (180 XP), maskotki oposa i `localStorage`
- `data/lessons.js` — zsynchronizowany materiał B2 (ujednolicony format 3 P/F/BI + 1 pytanie otwarte, poprawione klucze)
- `manifest.json` — manifest PWA z rastrowymi ikonami PNG (`192x192` i `512x512`)
- `sw.js` — Service Worker (`possum-school-b2-pakiet1-v2`) z rygorystycznym cache `./media/...`
- `media/` — folder na grafiki i ikony:
  - `icon-192.png`, `icon-512.png` (dołączone w archiwum)
  - `b2_job_interview_negotiation.jpg` (pobierz z folderu `artist-possum-school`)
  - `b2_medical_consultation_doctor_patient.jpg` (pobierz z folderu `artist-possum-school`)
  - `b2_apartment_key_handover_lease.jpg` (pobierz z folderu `artist-possum-school`)

## Instrukcja wdrożenia na GitHub Pages
1. Rozpakuj archiwum `Possum_School_B2_Pakiet_1_PWA_v2.zip`.
2. Pobierz 3 obrazy z folderu `artist-possum-school` na Google Dysku i umieść je w folderze `media/` pod nazwami `.jpg` wymienionymi wyżej.
3. W repozytorium GitHub wybierz **Add file → Upload files** i prześlij wszystkie pliki wraz z folderami `data` oraz `media`.
4. Zatwierdź zmiany (**Commit changes**) i uruchom GitHub Pages w **Settings → Pages** (`main` / `/root`).
