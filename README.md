# Possum School — Program B2 (Pakiet 1) PWA v3-final

## Struktura plików
- `index.html` — szkielet PWA (Ekran powitalny 3.0, Hub 0, Moduły 1–3, Lightbox z ikoną SVG, pasek polskich znaków)
- `styles.css` — paleta `#F8F7F4` / `#2F6F6D` / `#D98A3C`, ekran startowy `100dvh`, obsługa `reduce-motion` i trybu jednej ręki
- `app.js` — kontroler SPA (Welcome Screen → Hub → Moduły 1–3 → Summary), dynamiczne XP z `localStorage`, logo `./media/possum_school_logo.jpg`
- `data/lessons.js` — kompletny materiał dydaktyczny B2 (Pakiet 1)
- `manifest.json` — manifest PWA (`./media/icon-192.png`, `./media/icon-512.png`)
- `sw.js` — Service Worker (`possum-school-b2-pakiet1-v3-final`) z rygorystycznym cache `./media/...`
- `media/` — folder na grafiki i ikony:
  - `icon-192.png`, `icon-512.png` (dołączone w archiwum)
  - `possum_school_logo.jpg` — **pobierz z folderu `artist-possum-school` i zapisz w `./media/possum_school_logo.jpg`**
  - `b2_job_interview_negotiation.jpg` — **pobierz z folderu `artist-possum-school` i zapisz w `./media/`**
  - `b2_medical_consultation_doctor_patient.jpg` — **pobierz z folderu `artist-possum-school` i zapisz w `./media/`**
  - `b2_apartment_key_handover_lease.jpg` — **pobierz z folderu `artist-possum-school` i zapisz w `./media/`**

## Instrukcja wdrożenia na GitHub Pages
1. Rozpakuj archiwum `Possum_School_B2_Pakiet_1_PWA_v3_final.zip`.
2. Pobierz z Google Dysku (`artist-possum-school`) plik `possum_school_logo.jpg` (zapisz jako `./media/possum_school_logo.jpg`) oraz 3 ilustracje lekcji (zapisz jako `.jpg` w folderze `./media/`).
3. W repozytorium GitHub wybierz **Add file → Upload files** i prześlij wszystkie pliki wraz z folderami `data` oraz `media`.
4. Zatwierdź zmiany (**Commit changes**) i uruchom GitHub Pages w **Settings → Pages** (`main` / `/root`).
