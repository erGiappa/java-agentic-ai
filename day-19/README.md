# Giorno 19 - Fetch API e Spring Boot

Questa cartella contiene una pagina frontend che carica ricette, utenti, post e carrelli tramite la Fetch API e un progetto Spring Boot separato.

## Frontend - Fetch API

| File | Descrizione |
| --- | --- |
| [index.html](es/frontend/index.html) | Pagina con sezioni per ricette, utenti, post e carrelli |
| [fetch.js](es/frontend/fetch.js) | Richieste agli endpoint DummyJSON e visualizzazione dei risultati |
| [style.css](es/frontend/style.css) | Layout responsive, schede, caricamento e animazioni |

Per provare il frontend, servi la cartella `es/frontend` con un server locale oppure apri `index.html` nel browser. La pagina richiede una connessione Internet per ottenere i dati da DummyJSON.

## Applicazione Spring Boot

| File | Descrizione |
| --- | --- |
| [ProvaApplication.java](es/prova/src/main/java/com/esercizio/prova/ProvaApplication.java) | Punto di ingresso dell'applicazione |
| [application.properties](es/prova/src/main/resources/application.properties) | Configurazione dell'applicazione |
| [pom.xml](es/prova/pom.xml) | Dipendenze e configurazione Maven |
| [ProvaApplicationTests.java](es/prova/src/test/java/com/esercizio/prova/ProvaApplicationTests.java) | Test di caricamento del contesto Spring |

Il progetto Spring Boot richiede Java 21. Per eseguire i test, dalla cartella `day-19/es/prova` lancia:

```bash
./mvnw test
```
