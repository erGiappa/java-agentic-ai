# Giorno 10 - Dependency injection e servizi

Questo progetto Java mostra un semplice container per creare e condividere servizi, configurare un processore di pagamento e gestire il ciclo di vita dei componenti.

## Indice dei file

| File | Argomento |
| --- | --- |
| [Main.java](src/main/java/day10/Main.java) | Recupera i servizi dal container e avvia gli esempi |
| [AppContainer.java](src/main/java/day10/AppContainer.java) | Crea e gestisce i componenti condivisi e il loro ciclo di vita |
| [PaymentProcessor.java](src/main/java/day10/PaymentProcessor.java) | Interfaccia per i processori di pagamento |
| [PayPalProcessor.java](src/main/java/day10/PayPalProcessor.java) | Implementazione del processore PayPal |
| [CreditCardProcessor.java](src/main/java/day10/CreditCardProcessor.java) | Implementazione del processore per carta di credito |
| [MockProcessor.java](src/main/java/day10/MockProcessor.java) | Implementazione simulata del processore |
| [PaymentService.java](src/main/java/day10/PaymentService.java) | Servizio che esegue e registra un pagamento |
| [RefundService.java](src/main/java/day10/RefundService.java) | Servizio per le richieste di rimborso |
| [TransactionLogger.java](src/main/java/day10/TransactionLogger.java) | Registrazione delle transazioni |
| [config.properties](src/main/resources/config.properties) | Selezione del processore tramite `payment.processor` |
| [pom.xml](pom.xml) | Configurazione Maven e versione Java |

## Argomenti principali

- Dependency injection tramite costruttori
- Creazione e condivisione di istanze nel container
- Configurazione con `Properties`
- Interfacce e implementazioni intercambiabili
- Inizializzazione e chiusura dei servizi

Per eseguire il progetto, apri `day-10` in un IDE Java e avvia `Main`. Per compilare con Maven dalla radice del repository:

```bash
mvn -f day-10/pom.xml compile
```

Il progetto richiede Java 25.
