# Giorno 7 - SQL: DDL e DML

Questa cartella contiene esercizi SQL (MySQL) divisi in due percorsi: i file `SezioneN.sql` riguardano la definizione dello schema (DDL), mentre i file `EserciziXaY.sql` riguardano la manipolazione e l'interrogazione dei dati (DML) sullo schema del blog (`autori` e `articoli`).

## Indice degli esercizi

### Parte 1 - Definizione dello schema (DDL)

| File | Argomento |
| --- | --- |
| [Sezione2.sql](Sezione2.sql) | Creazione di tabelle base, `NOT NULL`, `UNIQUE`, tipi di dati appropriati e valori di default |
| [Sezione3.sql](Sezione3.sql) | Chiave primaria surrogata, chiave naturale, chiave composta e test di unicità |
| [Sezione4.sql](Sezione4.sql) | Relazioni uno-a-molti con `FOREIGN KEY`, `ON DELETE RESTRICT` e `ON DELETE CASCADE` |
| [Sezione5.sql](Sezione5.sql) | Tipi numerici, stringa, data e ora, timestamp automatici e tipi di dato misti |
| [Sezione6.sql](Sezione6.sql) | Vincoli `NOT NULL`, `UNIQUE` multiplo, `CHECK`, `DEFAULT` e vincoli combinati |
| [Sezione7.sql](Sezione7.sql) | `ALTER TABLE`: aggiunta e rimozione di colonne e vincoli, rinomina di tabelle |
| [Sezione8.sql](Sezione8.sql) | Schemi completi: blog (autori e articoli) e università (studenti, corsi, docenti e iscrizioni) |

### Parte 2 - Manipolazione e interrogazione dei dati (DML)

| File | Argomento |
| --- | --- |
| [Esercizi1a5.sql](Esercizi1a5.sql) | `INSERT` di autori e articoli, violazione dei vincoli `NOT NULL` e di chiave esterna |
| [Esercizi6a10e30.sql](Esercizi6a10e30.sql) | `UPDATE` con filtri, aggiornamenti condizionali con `CONCAT`, `LIKE` e `BETWEEN` |
| [Esercizi11a15.sql](Esercizi11a15.sql) | `DELETE` controllato, multiplo, per condizione testuale e con `IN` |
| [Esercizi16a23.sql](Esercizi16a23.sql) | `SELECT` con proiezione, `WHERE`, `AND`, `OR`, `IN`, `BETWEEN` e `ORDER BY` |
| [Esercizi24a26.sql](Esercizi24a26.sql) | Ordinamento crescente, decrescente e multiplo con `ORDER BY` |
| [Esercizi27a29.sql](Esercizi27a29.sql) | Operatori di confronto, combinazione di operatori e verifica della consistenza con subquery |
| [Esercizi31e32.sql](Esercizi31e32.sql) | Inserimento e selezione combinata, inserimento multiplo e filtro con `LIKE` |
| [Esercizi33a36.sql](Esercizi33a36.sql) | Cancellazione logica simulata, gestione dei valori `NULL` e inserimento sequenziale coerente |
| [Esercizi37e38.sql](Esercizi37e38.sql) | Filtri combinati complessi con `IN`, `YEAR()`, `OR` e `AND` |

## Argomenti principali

- `CREATE TABLE`, `ALTER TABLE`, `RENAME TABLE`
- Chiavi primarie (surrogate, naturali e composte) e chiavi esterne
- Vincoli `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT`
- Integrità referenziale con `ON DELETE RESTRICT` e `ON DELETE CASCADE`
- Tipi di dato: numerici, stringa, data e ora
- `INSERT`, `UPDATE`, `DELETE`, `SELECT`
- Filtri con `WHERE`, `LIKE`, `IN`, `BETWEEN`, `IS NULL` e operatori logici
- Ordinamento con `ORDER BY` e subquery per la verifica dei dati


