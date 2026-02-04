Projektname: shopping-list

Entwickelt mit React, TypeScript, Express und MongoDB (atlas)

Technologie-Stack

Frontend
    React 19.2.0 mit TypeScript
    Vite 7.2.4 als Build-Tool und Development Server
    SCSS (Sass 1.97.3) für Styling
    Fetch API für HTTP-Requests

Backend
    Node.js mit Express 4.21.0 und TypeScript
    MongoDB Atlas als Cloud-Datenbank
    Mongoose 8.6.0 als ODM (Object Document Mapper)
    CORS 2.8.5 Middleware
    dotenv 16.4.5 für Umgebungsvariablen

Externe UI-Bibliotheken
    Es wurden keine externen UI-Bibliotheken oder Frameworks verwendet. siehe main.scss



Setup-Anleitung

Voraussetzungen
Node.js Version 18 oder höher
npm oder yarn Package Manager

Backend einrichten

Navigiere in den backend Ordner:
cd backend


Installiere die Dependencies:
npm install


!.env - Im Verzeichnis /backend muss eine .env Datei mit folgendem Inhalt erstellt werden:
MONGODB_URI=mongodb+srv://niklasdepner1_db_user:GBQ7056tcNZ7Zxhc@cluster0.a9dt0uo.mongodb.net/shopping-list?retryWrites=true&w=majority&appName=Cluster0
PORT=5000

Die MongoDB Atlas Datenbank ist bereits konfiguriert und kann direkt verwendet werden. PS - ist nur ein Test-Account.

Server Starten:
npm run dev


Der Backend Server läuft auf http://localhost:5000


Frontend einrichten

(Neues Terminal)
cd frontend


Installiere die Dependencies:
npm install


Starte den Server:
npm run dev


Der Frontend Server läuft nun auf http://localhost:5173



API Dokumentation

Die REST API bietet folgende Endpunkte zur Verwaltung der Einkaufsliste. Alle Endpunkte erwarten und liefern JSON-Daten.

Base URL
http://localhost:5000


Endpunkte

GET /items
Ruft alle Einkaufslisten-Einträge ab.
Request:
GET http://localhost:5000/items

Response: 200 OK
[
{
"\_id": "123",
"name": "Milch",
"bought": false,
"createdAt": "2026-02-04..."
},
{
"\_id": "1234",
"name": "Brot",
"bought": true,
"createdAt": "2026-02-04..."
}
]


POST /items
Erstellt einen neuen Einkaufslisten-Eintrag.
Request:
POST http://localhost:5000/items
Content-Type: application/json

Request Body:
{
"name": "Butter"
}

Response: 201 Created
{
"\_id": "1234",
"name": "Butter",
"bought": false,
"createdAt": "2026-02-04..."
}


PUT /items/:id
Aktualisiert den Status eines Eintrags (gekauft/nicht gekauft).
Request:
PUT http://localhost:5000/items/1234
Content-Type: application/json

URL Parameter:
id - MongoDB ObjectId des zu aktualisierenden Eintrags
Request Body:
{
"bought": true
}

Response: 200 OK
{
"\_id": "1234",
"name": "Milch",
"bought": true,
"createdAt": "2026-02-04..."
}


DELETE /items/:id
Löscht einen Einkaufslisten-Eintrag.
Request:
DELETE http://localhost:5000/items/1234

URL Parameter:
id - MongoDB ObjectId des zu löschenden Eintrags
Response: 204 No Content


Fehlerbehandlung

Bei Fehlern liefert die API einen entsprechenden HTTP-Statuscode und eine Fehlermeldung:
404 Not Found - Eintrag nicht gefunden, etc.


Datenmodell

interface ShoppingItem {
\_id: ObjectId;
name: string;
bought: boolean;
createdAt: Date;
}

Felderbeschreibung:
\_id - Eindeutige MongoDB ObjectId, wird automatisch generiert
name - Name des Produkts (String, erforderlich)
bought - Status ob das Produkt gekauft wurde (Boolean, Standard: false)
createdAt - Zeitstempel der Erstellung (Date, wird automatisch gesetzt)

Features

Produkte zur Einkaufsliste hinzufügen
Produkte als gekauft markieren (Checkbox)
Gekaufte Produkte werden durchgestrichen dargestellt
Produkte löschen mit animiertem Papierkorb
Datenspeicherung in MongoDB
Echtzeit-Updates zwischen Frontend und Backend



LG: Niklas ;) 