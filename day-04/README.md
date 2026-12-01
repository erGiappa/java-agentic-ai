# Giorno 4 - Classi, oggetti ed incapsulamento

Questa cartella contiene un esercizio introduttivo alla programmazione orientata agli oggetti in Java. L'esercizio usa una classe `Persona` e una classe `TestPersona` per gestire dati ed interazioni tramite metodi.

## Indice degli esercizi

| Esercizio | Argomento |
| --- | --- |
| [Persona.java](src/Persona.java) | Attributi privati, costruttore, incapsulamento, getter e setter |
| [TestPersona.java](src/TestPersona.java) | Creazione di un oggetto, input da tastiera e stato dell'oggetto |

## Argomenti principali

- Dichiarazione e uso di una classe
- Attributi privati e metodi pubblici
- Costruttore e parola chiave `this`
- Getter e setter
- Metodi booleani come `isAdult()` e `isOnline()`
- `switch` expressions e condizioni `if`
- Lettura dell'input con `Scanner`

## Come eseguire l'esercizio

Apri la cartella `day-04` in IntelliJ IDEA. Le classi si trovano nella directory `src`; avvia il metodo `main` presente in `TestPersona.java`.

In alternativa, dalla radice del progetto puoi compilare ed eseguire il programma da terminale:

```bash
javac day-04/src/*.java -d out
java -cp out TestPersona
```

Alla domanda sul giorno della settimana inserisci un numero da `1` a `7`. Alla domanda sullo stato online rispondi `si` oppure `no`.

