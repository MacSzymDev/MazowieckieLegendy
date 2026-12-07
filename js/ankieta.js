/* =====================================================================
   WYNIKI ANKIETY EWALUACYJNEJ – wpisywane ręcznie przez zespół
   ---------------------------------------------------------------------
   1. Przeprowadźcie ankietę (Google Forms) po lekcji z grą.
   2. Z podsumowania odpowiedzi przepiszcie LICZBĘ osób przy każdej
      odpowiedzi (nie procenty – policzą się same).
   3. Zmieńcie "przykladowe: true" na false.
   Wykresy na stronie „O projekcie” narysują się automatycznie.
   ===================================================================== */
window.ANKIETA = {
  przykladowe: true,          // [DO UZUPEŁNIENIA] true = dane przykładowe (na stronie pojawi się ostrzeżenie)
  data: "[DO UZUPEŁNIENIA: data lekcji]",
  liczbaOsob: 24,             // ile osób wypełniło ankietę

  pytania: [
    {
      pytanie: "Czy gra pomogła Ci zapamiętać fakty o historii Mazowsza?",
      odpowiedzi: [
        { etykieta: "Zdecydowanie tak", liczba: 14 },
        { etykieta: "Raczej tak",       liczba: 8 },
        { etykieta: "Raczej nie",       liczba: 2 },
        { etykieta: "Zdecydowanie nie", liczba: 0 }
      ]
    },
    {
      pytanie: "Która legenda zaciekawiła Cię najbardziej?",
      odpowiedzi: [
        { etykieta: "Żółta Dama (Liw)",          liczba: 9 },
        { etykieta: "Bazyliszek (Warszawa)",     liczba: 7 },
        { etykieta: "Złota Kaczka (Warszawa)",   liczba: 5 },
        { etykieta: "Skarby Bony (Czersk)",      liczba: 3 }
      ]
    },
    {
      pytanie: "Czy gra była łatwa w obsłudze?",
      odpowiedzi: [
        { etykieta: "Tak",           liczba: 20 },
        { etykieta: "Trochę trudna", liczba: 4 },
        { etykieta: "Nie",           liczba: 0 }
      ]
    },
    {
      pytanie: "Czy poleciłbyś/poleciłabyś grę kolegom?",
      odpowiedzi: [
        { etykieta: "Tak",       liczba: 19 },
        { etykieta: "Nie wiem",  liczba: 4 },
        { etykieta: "Nie",       liczba: 1 }
      ]
    }
  ]
};
