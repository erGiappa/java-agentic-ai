# Giorno 5 - Ereditarieta, polimorfismo e classi astratte

Questa cartella contiene esercizi di programmazione orientata agli oggetti in Java. Gli esempi sono divisi in blocchi progressivi e mostrano ereditarieta, sovrascrittura dei metodi, polimorfismo e utilizzo di classi astratte.

## Indice degli esercizi

### Blocco 1-2 - Gerarchie e ereditarieta

| File | Argomento |
| --- | --- |
| [Persona.java](src/main/java/Blocco%201-2/Persona.java) | Classe base con dati e metodi comuni |
| [Studente.java](src/main/java/Blocco%201-2/Studente.java) | Classe derivata da `Persona` |
| [Lavoratore.java](src/main/java/Blocco%201-2/Lavoratore.java) | Gestione dello stipendio base |
| [Manager.java](src/main/java/Blocco%201-2/Manager.java) | Ereditare da `Lavoratore` e aggiungere bonus |
| [StudenteLavoratore.java](src/main/java/Blocco%201-2/StudenteLavoratore.java) | Classe derivata da `Studente` |
| [Main.java](src/main/java/Blocco%201-2/Main.java) | Creazione degli oggetti e dimostrazione dei metodi |

### Blocco 3-4 - Gerarchia aziendale e composizione

| File | Argomento |
| --- | --- |
| [Employee.java](src/main/java/Blocco3e4/Employee.java) | Dipendente con stipendio |
| [Manager.java](src/main/java/Blocco3e4/Manager.java) | Ereditarieta e sovrascrittura del metodo stipendio |
| [Director.java](src/main/java/Blocco3e4/Director.java) | Gerarchia con classi derivate |
| [Ufficio.java](src/main/java/Blocco3e4/Ufficio.java) | Gestione di dipendenti e manager |
| [Main.java](src/main/java/Blocco3e4/Main.java) | Avvio dell'esercizio |

### Blocco 5 - Polimorfismo

| File | Argomento |
| --- | --- |
| [Veicolo.java](src/main/java/Blocco5/Veicolo.java) | Superclasse astratta dei veicoli |
| [Auto.java](src/main/java/Blocco5/Auto.java) | Implementazione concreta di un veicolo |
| [Bicicletta.java](src/main/java/Blocco5/Bicicletta.java) | Implementazione concreta di un veicolo |
| [Main.java](src/main/java/Blocco5/Main.java) | Polimorfismo con un array di veicoli |

### Blocco 6-7 - Classi astratte e raccolte

| File | Argomento |
| --- | --- |
| [Shape.java](src/main/java/Blocco6e7/Shape.java) | Classe astratta per le forme geometriche |
| [Rettangolo.java](src/main/java/Blocco6e7/Rettangolo.java) | Forma derivata da `Shape` |
| [Quadrato.java](src/main/java/Blocco6e7/Quadrato.java) | Forma derivata da `Rettangolo` |
| [Cerchio.java](src/main/java/Blocco6e7/Cerchio.java) | Forma derivata da `Shape` |
| [Triangolo.java](src/main/java/Blocco6e7/Triangolo.java) | Forma derivata da `Shape` |
| [Main.java](src/main/java/Blocco6e7/Main.java) | Uso di `ArrayList<Shape>` e polimorfismo |

## Argomenti principali

- Ereditarieta con `extends`
- Override dei metodi
- Costruttori delle classi derivate
- Polimorfismo tramite riferimenti alla superclasse
- Classi astratte e metodi astratti
- Collezioni generiche con `ArrayList`

## Come usare gli esercizi

Apri il progetto `day-05` in IntelliJ IDEA o in un altro IDE Java. Le classi sono organizzate in pacchetti separati dentro `src/main/java`; avvia il metodo `main` della classe scelta.

Puoi anche verificare il progetto Maven dal terminale:

```bash
mvn -f day-05/pom.xml compile
```
