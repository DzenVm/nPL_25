# Strona gry online

Projekt to SSR-owa strona na Next.js 16, przygotowana do wdrożenia na Vercel.

## Lokalnie

```bash
npm install
npm run dev
```

Kontrola produkcyjna:

```bash
npm run build
```

## Vercel

1. Umieść katalog `site` w docelowym repozytorium Git.
2. Zaimportuj repozytorium w Vercel. Plik `vercel.json` wskazuje Next.js jako framework.
3. W ustawieniach projektu ustaw katalog główny na `site`, jeżeli repozytorium zawiera inne katalogi.
4. Domena serwisu to `foomiden.pro`; `metadataBase` w `src/app/layout.tsx` wskazuje na `https://foomiden.pro`.
5. Podłącz domenę `foomiden.pro` w Vercel i sprawdź produkcyjny adres przed publikacją.

## Reklamy i dane użytkownika

Kod nie instaluje skryptów reklamowych, analitycznych ani trackerów. Przed ich dodaniem trzeba uzupełnić politykę prywatności o rzeczywisty zakres przetwarzania danych, dane administratora i kontakt oraz wdrożyć mechanizm zgody użytkownika zgodny z wymaganiami dla EOG. Nie aktywuj technologii reklamowej przed tym krokiem.
