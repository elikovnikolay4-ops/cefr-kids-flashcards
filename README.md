# CEFR Kids English Flashcards (Pre-A1 to A2)

Open-source bilingual **English–Ukrainian** vocabulary flashcard dataset (`48` cards across `6` everyday themes), a zero-dependency Vanilla JS browser trainer with spaced-repetition piles & Web Speech pronunciation, an Anki TSV exporter, and a 7-page printable **A4** cut-out PDF kit for children aged **4–12**.

- **Live Online Trainer & Audio Version:** [English School UA — Free Printable CEFR Flashcards](https://englishschoolua.com/en/english-flashcards/)
- **Parent Comparison Portal:** [English School UA](https://englishschoolua.com/en/)

## What Is Included

```text
cefr-kids-flashcards/
├── data/decks.json                     # 6 themed CEFR decks x 8 cards (48 words with IPA & examples)
├── anki/cefr_kids_flashcards_anki.tsv  # Ready-to-import Anki UTF-8 deck (Front, Back, Tags)
├── pdf/cefr_kids_flashcards_a4.pdf     # 7-page printable A4 kit (cover guide + 6 dashed 2x4 card pages)
├── scripts/export_anki_tsv.py          # Zero-dependency Python script to regenerate the Anki TSV
├── index.html                          # Standalone CSP-strict static flashcard trainer & A4 print view
├── styles.css                          # Responsive UI + @media print A4 sheet layout
└── app.js                              # Vanilla JS trainer (3-pile spaced repetition + Web Speech API)
```

### Included CEFR Decks (`48` Words)

1. **Animals (`3–7 yrs`)** — `Cat`, `Dog`, `Fox`, `Bear`, `Rabbit`, `Owl`, `Duck`, `Lion`
2. **Colors & Shapes (`3–6 yrs`)** — `Red`, `Blue`, `Green`, `Yellow`, `Orange`, `White`, `Circle`, `Star`
3. **Food (`4–9 yrs`)** — `Apple`, `Banana`, `Bread`, `Milk`, `Cheese`, `Water`, `Strawberry`, `Egg`
4. **Family & Home (`4–8 yrs`)** — `Mother`, `Father`, `Sister`, `Brother`, `Home`, `Room`, `Toy`, `Friend`
5. **Actions (`5–10 yrs`)** — `Run`, `Jump`, `Swim`, `Read`, `Speak`, `Sing`, `Draw`, `Sleep`
6. **School & World (`7–12 yrs`)** — `Book`, `Backpack`, `Teacher`, `Lesson`, `Question`, `Answer`, `World`, `Travel`

## Quick Start

### 1. Run the Browser Trainer & A4 Print View Locally

```bash
python -m http.server 8080
```

Open `http://localhost:8080` in your browser, pick any topic tab, practice with **Again / Good / Easy**, click **Pronounce (EN)**, or click **Print A4 Sheet** to print dashed cut-out cards directly from CSS `@media print`.

### 2. Import Into Anki

1. Open Anki Desktop → **File → Import** and choose `anki/cefr_kids_flashcards_anki.tsv`.
2. Ensure field separator is **Tab** and **Allow HTML in fields** is checked (`Front`, `Back`, `Tags`).
3. Optional: regenerate the TSV after editing `data/decks.json`:

```bash
python scripts/export_anki_tsv.py
```

### 3. Print Ready-to-Cut PDF

Download and print `pdf/cefr_kids_flashcards_a4.pdf` directly on standard A4 paper (page 1 includes a 10-minute TPR & 3-pile guide; pages 2–7 print 8 cut-out cards per sheet).

## Dataset Schema (`data/decks.json`)

```json
{
  "id": "animals",
  "title": "Тварини (Animals)",
  "age": "3–7 років",
  "color": "#1B4D3E",
  "cards": [
    {
      "en": "Cat",
      "phonetic": "[kæt]",
      "ua": "Кіт",
      "example": "The cat sleeps on the sofa.",
      "icon": "cat"
    }
  ]
}
```

## Contributing & License

Pull requests adding new Pre-A1–A2 vocabulary decks, IPA checks, or printable formats are welcome. Released under the [MIT License](LICENSE).
