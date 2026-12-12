# IT Helpdesk

Aplikacja internetowa dla działu IT do zarządzania zgłoszeniami serwisowymi. Umożliwia dodawanie, przeglądanie, edycję i usuwanie zgłoszeń, wyszukiwanie, filtrowanie według statusu oraz wyświetlanie statystyk. Dane są przechowywane w bazie SQLite.

## Frameworki i technologie

| Framework | Wersja zainstalowana | Kategoria | Rola |
|---|---|---|---|
| Next.js | 16.5.1 | A | App Router, strony dynamiczne, REST API |
| Bootstrap | 5.3.9 | B | Siatka, formularze, karty, alerty i responsywność |
| Playwright | 1.66.0 | C | Automatyczne testy E2E i API |

Pozostałe technologie: JavaScript, React, Node.js, SQLite (`node:sqlite`).

## Wymagania i instalacja

- Node.js 22.13.0 lub nowszy (zalecana wersja LTS).
- npm.

W katalogu projektu wykonaj:

```bash
npm ci
npm run dev
```

Otwórz http://localhost:3000.

### Zmienne środowiskowe

Opcjonalnie skopiuj `.env.example` do `.env` (PowerShell: `Copy-Item .env.example .env`). Zmienna `HELPDESK_DB` określa ścieżkę do bazy SQLite. Jeżeli jest pusta lub nieustawiona, aplikacja używa `data/helpdesk.sqlite`. Baza i jej katalog tworzą się automatycznie.

## Strony aplikacji

- `/` – lista zgłoszeń, statystyki, wyszukiwanie i filtrowanie.
- `/tickets/new` – formularz dodawania zgłoszenia.
- `/tickets/[id]` – szczegóły, edycja i usuwanie zgłoszenia.

## REST API

| Metoda | Ścieżka | Wynik |
|---|---|---|
| GET | `/api/tickets` | 200 – lista; opcjonalne parametry `search` i `status` |
| GET | `/api/tickets/1` | 200 – szczegóły lub 404 |
| POST | `/api/tickets` | 201 – utworzono lub 400 |
| PUT | `/api/tickets/1` | 200 – zaktualizowano, 400 lub 404 |
| DELETE | `/api/tickets/1` | 204 – usunięto lub 404 |

Przykład wyszukiwania: `GET /api/tickets?search=druk`.

Przykładowe żądanie POST do `/api/tickets` z nagłówkiem `Content-Type: application/json`:

```json
{"title":"Brak internetu","description":"Nie działa sieć","reporter":"Jan","priority":"Wysoki","status":"Otwarte"}
```

Przykładowa odpowiedź HTTP 201:

```json
{"id":1,"title":"Brak internetu","description":"Nie działa sieć","reporter":"Jan","priority":"Wysoki","status":"Otwarte","created_at":"2026-12-12 10:00:00"}
```

Przykładowa odpowiedź HTTP 404 dla nieistniejącego zgłoszenia:

```json
{"error":"Nie znaleziono zgłoszenia."}
```

## Testy automatyczne

```bash
npx playwright install chromium
npm test
```

Playwright uruchamia własny serwer na porcie 3100, korzystając z oddzielnej bazy `data/test.sqlite`. Przed testami należy zatrzymać inne uruchomione serwery deweloperskie tego projektu. Konfiguracja `next.config.mjs` dopuszcza adres `127.0.0.1` do zasobów deweloperskich Next.js.

Wyniki z 12.12.2026:

| Scenariusz | Wynik |
|---|---|
| Dodawanie zgłoszenia przez formularz | PASS |
| Wyświetlanie szczegółów | PASS |
| Edycja statusu | PASS |
| Usuwanie z potwierdzeniem | PASS |
| Walidacja pustego formularza | PASS |
| API odrzuca błędne dane | PASS |

**Wynik: 6/6 testów, czas 7,2 s.**

## Wersja produkcyjna

```bash
npm run build
npm run start
```

Aplikacja jest dostępna pod adresem http://localhost:3000. Kompilacja i uruchomienie zostały zweryfikowane 12.12.2026. Kompilator zgłosił nieblokujące ostrzeżenie dotyczące dynamicznej ścieżki SQLite i potencjalnie zwiększonego zakresu plików wdrożenia. Testy zgłosiły również nieblokujące ostrzeżenie dotyczące płynnego przewijania.

## Bezpieczeństwo

- Walidacja danych po stronie klienta i serwera, ograniczenia długości i dopuszczalnych wartości pól.
- Parametryzowane zapytania SQLite.
- Reguły `.gitignore` wykluczają lokalną bazę, pliki środowiskowe, zależności i wyniki testów.
- `.env.example` nie zawiera sekretów.
- Aplikacja demonstracyjna nie posiada uwierzytelniania ani kontroli dostępu. Nie należy udostępniać jej publicznie z rzeczywistymi danymi.

Audyt zależności wykonano 12.12.2026 poleceniem `npm audit`. Wynik: `found 0 vulnerabilities`. Nie jest to pełny audyt bezpieczeństwa aplikacji.

## Zrzuty ekranu

Widok komputerowy – lista zgłoszeń:

![Lista zgłoszeń](docs/screenshots/lista.png)

Widok komputerowy – formularz:

![Formularz zgłoszenia](docs/screenshots/formularz.png)

Widok mobilny:

![Widok mobilny](docs/screenshots/mobile.png)

Układ mobilny sprawdzono na stronie głównej oraz w formularzach dodawania i edycji. Tabela na wąskim ekranie umożliwia przewijanie poziome.


## Automatyczne uruchamianie aplikacji (Windows)

1. Zainstaluj Node.js (minimum 22.13.0).
2. Pobierz i rozpakuj projekt.
3. Kliknij dwukrotnie plik `START.bat`.
4. Poczekaj na automatyczne otwarcie aplikacji w przeglądarce.

Skrypt automatycznie instaluje zależności, kompiluje aplikację
i uruchamia serwer pod adresem http://localhost:3000.

Podczas instalacji zależności wymagane jest połączenie z internetem.
Aby zatrzymać aplikację, naciśnij Ctrl+C w oknie serwera.

Instalacja Visual Studio Code nie jest wymagana.
