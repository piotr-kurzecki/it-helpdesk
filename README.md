# IT Helpdesk
Aplikacja dla działu IT do zarządzania zgłoszeniami serwisowymi.

## Uruchomienie
Node.js 22.13+ (zalecana aktualna wersja LTS), npm. `npm install`, następnie `npm run dev`. Otwórz http://localhost:3000. Opcjonalnie skopiuj `.env.example` do `.env` i ustaw HELPDESK_DB na ścieżkę bazy. Domyślnie data/helpdesk.sqlite. Baza tworzy się automatycznie.

## API
| Metoda | Ścieżka | Wynik |
|---|---|---|
| GET | /api/tickets | 200 lista; opcjonalne search i status |
| GET | /api/tickets/1 | 200 szczegóły lub 404 |
| POST | /api/tickets | 201 lub 400 |
| PUT | /api/tickets/1 | 200, 400 lub 404 |
| DELETE | /api/tickets/1 | 204 lub 404 |

Przykład POST z nagłówkiem Content-Type: application/json:
```json
{"title":"Brak internetu","description":"Nie działa sieć","reporter":"Jan","priority":"Wysoki","status":"Otwarte"}
```
Przykładowa odpowiedź 201:
```json
{"id":1,"title":"Brak internetu","description":"Nie działa sieć","reporter":"Jan","priority":"Wysoki","status":"Otwarte","created_at":"2026-12-12 10:00:00"}
```

## Strony
- `/` – lista, statystyki, wyszukiwanie i filtrowanie.
- `/tickets/new` – formularz dodawania.
- `/tickets/[id]` – szczegóły, edycja i usuwanie.

## Zrzuty ekranu
Do uzupełnienia po uruchomieniu: lista, formularz, widok mobilny.
