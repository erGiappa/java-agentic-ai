# Giorno 11 - Spring Context e dependency injection

Questo progetto usa Spring Context per configurare e recuperare i bean senza un container manuale. Include anche un test JUnit che verifica la creazione di `PaymentService`.

## Indice dei file

| File | Argomento |
| --- | --- |
| [Main.java](src/main/java/day11/Main.java) | Avvia il context Spring, recupera il servizio e esegue un pagamento |
| [AppConfig.java](src/main/java/day11/AppConfig.java) | Configurazione Spring con `@Configuration`, component scan e bean |
| [PaymentService.java](src/main/java/day11/PaymentService.java) | Servizio principale con injection, `@PostConstruct` e `@PreDestroy` |
| [PaymentProcessor.java](src/main/java/day11/PaymentProcessor.java) | Interfaccia dei processori di pagamento |
| [PayPalProcessor.java](src/main/java/day11/PayPalProcessor.java) | Implementazione PayPal |
| [CreditCardProcessor.java](src/main/java/day11/CreditCardProcessor.java) | Implementazione con carta di credito |
| [TransactionLogger.java](src/main/java/day11/TransactionLogger.java) | Registrazione delle operazioni |
| [AppConfigTest.java](src/test/java/com/example/AppConfigTest.java) | Test JUnit per la creazione del bean |
| [pom.xml](pom.xml) | Dipendenze Maven, Spring Context e JUnit |

## Argomenti principali

- `AnnotationConfigApplicationContext`
- Configurazione con `@Configuration` e `@Bean`
- Component scan con `@ComponentScan`
- Dependency injection con `@Autowired`
- Selezione esplicita con `@Qualifier`
- Metodo primario con `@Primary`
- Ciclo di vita con `@PostConstruct` e `@PreDestroy`

## Avvio e test

Apri `day-11` in un IDE Java e avvia `Main`, oppure esegui i comandi Maven dalla radice del repository:

```bash
mvn -f day-11/pom.xml compile
mvn -f day-11/pom.xml test
```

Il progetto richiede Java 21.
