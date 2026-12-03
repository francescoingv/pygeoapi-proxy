import type { Language } from './languages';

export type MessageTree = {
    readonly [key: string]: string | MessageTree;
};

type MessageShape<T> = {
    readonly [Key in keyof T]: T[Key] extends string
        ? string
        : T[Key] extends MessageTree
          ? MessageShape<T[Key]>
          : never;
};

const it = {
    technicalContact: {
        badge: 'Referente tecnico',
        appoint: 'Nomina referente tecnico',
        current: 'Referente tecnico attuale',
        notConfigured:
            "Nessun referente tecnico configurato. Nomina un amministratore attivo per abilitare l'invio delle richieste.",
        confirmCandidate:
            'Vuoi nominare {name} ({email}) come referente tecnico?',
        replace:
            'La nomina sostituirà {name} ({email}). Le prossime email di assistenza saranno inviate al nuovo referente.',
        firstAppointment:
            'Le email di assistenza saranno inviate a questo amministratore.',
        confirm: 'Conferma nomina',
    },
    support: {
        title: 'Assistenza',
        loginHelp: 'Problemi di accesso? Invia un’email al referente tecnico:',
        disabledHelp: 'Perché Assistenza è disabilitato',
        technicalContactDisabled:
            'Sei il referente tecnico e ricevi le richieste di assistenza. Non puoi inviare una richiesta a te stesso.',
        intro: 'Invia una richiesta al referente tecnico. Riceverai la risposta via email.',
        technicalNotice:
            'Al momento dell’invio raccogliamo informazioni tecniche su browser e sistema operativo, lingua, fuso orario e dimensioni della finestra. Le includiamo nell’email esclusivamente per diagnosticare e risolvere il problema.',
        email: 'Email di contatto',
        emailHint:
            'Puoi modificare questo indirizzo: lo useremo per risponderti, senza cambiare il tuo profilo.',
        subject: 'Oggetto',
        subjectHint: 'Massimo 200 caratteri.',
        description: 'Descrizione',
        descriptionHint:
            'Descrivi il problema e i passaggi per riprodurlo. Da 10 a 10.000 caratteri.',
        attachments: 'Allegati',
        attachmentLimits:
            'Massimo {count} allegati, fino a {size} MB ciascuno.',
        attachmentLimitReached:
            'Hai raggiunto il limite di {count} allegati. Rimuovi un file per aggiungerne un altro.',
        removeFile: 'Rimuovi {name}',
        uploadProgress: 'Caricamento: {percent}%',
        sending: 'Invio in corso…',
        sendingDescription:
            'Attendi mentre riceviamo la richiesta e gli eventuali allegati.',
        successTitle: 'Richiesta acquisita',
        successDescription:
            'Abbiamo acquisito la tua richiesta di assistenza. Riceverai la risposta a questo indirizzo:',
        failureTitle: 'Invio non confermato',
        failureDescription:
            'Non abbiamo ricevuto la conferma dell’invio. I dati sono stati conservati: verifica la connessione e torna alla richiesta per riprovare.',
        backToRequest: 'Torna alla richiesta',
        send: 'Invia richiesta',
        unavailable:
            "L'assistenza non è al momento disponibile. Contatta un amministratore.",
        fileError: {
            count: 'Puoi allegare al massimo {count} file.',
            size: 'Il file {name} supera {size} MB.',
            extension: 'Il formato del file {name} non è consentito.',
        },
    },
    errors: {
        forbidden: {
            title: 'Accesso negato',
            description: 'Non hai i permessi per accedere a questa pagina.',
            catalog: 'Vai al catalogo',
            jobs: 'Vai ai miei processi',
            login: 'Torna al login',
        },
        notFound: {
            title: 'Pagina non trovata',
            description:
                'La pagina che cerchi non esiste o non è più disponibile.',
            catalog: 'Vai al catalogo',
            jobs: 'Vai ai miei processi',
            login: 'Torna al login',
        },
    },
    tables: {
        resetSettings: 'Ripristina impostazioni',
        settingsSaveError: 'Impossibile salvare le impostazioni della tabella.',
        loadError: 'Impossibile aggiornare la tabella.',
        retry: 'Riprova',
    },
    common: {
        appName: 'INGV Pygeoapi Proxy',
        adminOnly: 'Solo admin',
        adminOnlyDescription:
            'Un aiuto in più per chi gestisce l’applicazione. Questi strumenti e dettagli sono riservati agli admin.',
        breadcrumb: 'Percorso di navigazione',
        cancel: 'Annulla',
        chooseAction: 'Scegli azione',
        close: 'Chiudi',
        confirm: 'Conferma',
        continue: 'Continua',
        copied: 'Copiato',
        copy: 'Copia',
        clearSelection: 'Deseleziona',
        delete: 'Elimina',
        details: 'Dettagli',
        download: 'Scarica',
        edit: 'Modifica',
        email: 'Email',
        loading: 'Caricamento',
        name: 'Nome',
        never: 'Mai',
        notAvailable: 'Non disponibile',
        open: 'Apri',
        openNavigationMenu: 'Apri menu di navigazione',
        openUserMenu: 'Apri menu utente',
        more: 'Altro',
        navigationMenu: 'Menu di navigazione',
        next: 'Successiva',
        previous: 'Precedente',
        remove: 'Rimuovi',
        retry: 'Riprova',
        role: 'Ruolo',
        save: 'Salva',
        search: 'Cerca',
        selectAllRows: 'Seleziona tutte le righe visibili',
        selectedRows: '{count} selezionati',
        selectRow: 'Seleziona riga',
        status: 'Stato',
        submit: 'Invia',
        sidebar: 'Barra laterale',
        sidebarDescription: 'Mostra la barra laterale mobile.',
        toggleSidebar: 'Apri o chiudi la barra laterale',
        user: 'Utente',
    },
    navigation: {
        administration: 'Amministrazione',
        allJobs: 'Tutti i processi',
        allUsers: 'Tutti gli utenti',
        logout: 'Esci',
        myJobs: 'I miei processi',
        platform: 'Piattaforma',
        processes: 'Processi',
        settings: 'Impostazioni',
    },
    userGuide: {
        help: 'Aiuto',
        support: {
            label: 'Richiedere assistenza',
            title: 'Richiedere assistenza',
            description:
                'Invia una richiesta al referente tecnico e ricevi la risposta via email.',
            firstTitle: 'Apri il form',
            firstBody:
                'Premi Assistenza, con l’icona di supporto accanto ad Aiuto, per aprire il form in una finestra. Se il servizio non è disponibile, contatta un amministratore.',
            secondTitle: 'Descrivi il problema',
            secondBody:
                "Compila l'oggetto (massimo 200 caratteri) e la descrizione (da 10 a 10.000 caratteri). Controlla l'email: è precompilata dal tuo account, ma puoi modificarla. Puoi aggiungere fino a 3 allegati, ciascuno da massimo 5 MB. L’avviso nel form spiega che, all’invio, browser, sistema operativo, lingua, fuso orario e dimensioni della finestra vengono inclusi nell’email solo per diagnosticare e risolvere il problema.",
            thirdTitle: 'Invia e attendi la risposta',
            thirdBody:
                "Durante l'invio il form lascia spazio all'indicatore di attesa; l'esito compare nella stessa finestra con l'email di risposta. Se l'invio non è confermato, puoi tornare alla richiesta senza perdere dati e allegati. Il referente risponderà via email all'indirizzo indicato.",
            tip: 'Formati consentiti: PNG, JPG/JPEG, WebP, PDF, TXT, LOG, CSV, JSON, Word (DOC/DOCX), Excel (XLS/XLSX) e PowerPoint (PPT/PPTX).',
            guestEnabled:
                'Il form è disponibile anche senza accedere, dalle schermate di accesso.',
            guestDisabled:
                'Per usare il form è necessario accedere. Per problemi di accesso, nella pagina di login trovi il link email del referente tecnico, se configurato.',
        },
        adminSupport: {
            label: 'Gestire il referente tecnico',
            title: 'Gestire il referente tecnico',
            description:
                "Scegli l'amministratore che riceve le richieste di assistenza. Le email [ASSISTENZA] includono messaggio, contatto per la risposta e dati tecnici del browser, da usare solo per diagnosticare e risolvere il problema.",
            firstTitle: 'Scegli un admin attivo',
            firstBody:
                'Apri Tutti gli utenti e seleziona Nomina referente tecnico nel menu di un amministratore attivo.',
            secondTitle: 'Conferma la sostituzione',
            secondBody:
                'La nomina sostituisce automaticamente quella precedente. Nella colonna Ruolo, il badge colorato con icona REFERENTE TECNICO compare sotto ADMIN; il riepilogo identifica il referente corrente. Se il form per ospiti è disabilitato, l’email del referente compare nella pagina di login per i problemi di accesso.',
            thirdTitle: "Trasferisci prima di modificare l'account",
            thirdBody:
                'Nomina un sostituto prima di disattivare, eliminare o togliere il ruolo admin al referente corrente.',
            tip: 'Può esserci un solo referente tecnico. Se sei il referente, Assistenza è disabilitato: il popover spiega che ricevi le richieste e non puoi inviarle a te stesso. Senza un referente, il form non accetta richieste.',
        },
        open: 'Aiuto: apri la guida',
        greeting: 'Ciao',
        description:
            'Ti accompagniamo dalla scelta di un processo ai risultati della tua analisi.',
        adminDescription:
            'Ti accompagniamo dalle analisi alla gestione della piattaforma: utenti, accessi e supervisione di tutti i processi.',
        chapters: 'Passaggi della guida',
        step: 'Passaggio {current} di {total}',
        previous: 'Indietro',
        next: 'Avanti',
        finish: 'Inizia a usare l’app',
        close: 'Chiudi guida',
        reopen: 'Puoi riaprire questa guida in qualsiasi momento dal pulsante Aiuto.',
        saveError:
            'Non è stato possibile salvare il primo accesso. La guida potrebbe riapparire al prossimo accesso.',
        tip: 'Da sapere',
        choose: {
            label: 'Scegli un processo',
            title: 'Da quale analisi vuoi partire?',
            description:
                'In Processi trovi i servizi disponibili. Ogni scheda presenta il nome del processo e una breve descrizione.',
            firstTitle: 'Apri il catalogo',
            firstBody:
                'Seleziona Processi nella barra laterale. Su schermi piccoli, apri il menu in alto a sinistra.',
            secondTitle: 'Scegli una scheda',
            secondBody:
                'Fai clic sulla scheda del processo che vuoi eseguire per aprire il modulo di configurazione.',
            thirdTitle: 'Leggi la descrizione',
            thirdBody:
                'Espandi Descrizione del servizio per capire cosa fa il processo prima di inserire i tuoi dati.',
            tip: 'Processi contiene i servizi disponibili; I miei processi raccoglie le esecuzioni che hai avviato.',
        },
        configure: {
            label: 'Configura e avvia',
            title: 'Prepara i dati della tua analisi',
            description:
                'Il modulo cambia in base al processo scelto e ti guida nella compilazione dei dati richiesti.',
            firstTitle: 'Dai un nome e compila gli input',
            firstBody:
                'Scegli un nome riconoscibile. Inserisci i parametri e, se previsti, aggiungi righe alle tabelle o carica i file richiesti.',
            secondTitle: 'Scegli gli output',
            secondBody:
                'Seleziona i risultati da ottenere e i formati disponibili. Puoi aggiungere una nota per ricordare lo scopo dell’esecuzione.',
            thirdTitle: 'Controlla e avvia',
            thirdBody:
                'Premi Esegui. Se un valore non è valido o manca un dato obbligatorio, correggi i campi segnalati e riprova.',
            tip: 'Le indicazioni accanto ai campi aiutano a rispettare formati, unità di misura e limiti previsti dal processo.',
        },
        monitor: {
            label: 'Segui l’esecuzione',
            title: 'Ritrova tutte le tue esecuzioni',
            description:
                'In I miei processi puoi consultare le analisi avviate e seguirne lo stato fino al completamento.',
            firstTitle: 'Trova il tuo processo',
            firstBody:
                'Usa la ricerca e i filtri della tabella per trovare un’esecuzione per nome, processo o stato.',
            secondTitle: 'Apri il dettaglio',
            secondBody:
                'Consulta lo stato e i dettagli dell’esecuzione. Gli aggiornamenti arrivano automaticamente mentre il processo è in corso.',
            thirdTitle: 'Organizza le tue analisi',
            thirdBody:
                'Modifica il nome o la nota per riconoscere l’analisi. Puoi anche rivedere gli input utilizzati nel dettaglio del processo.',
            tip: 'Puoi lasciare la pagina mentre un processo è in esecuzione e ritrovarlo in seguito in I miei processi.',
        },
        results: {
            label: 'Esplora i risultati',
            title: 'Dai risultati alla prossima analisi',
            description:
                'Quando l’esecuzione termina, apri il suo dettaglio per consultare gli output disponibili.',
            firstTitle: 'Visualizza le anteprime',
            firstBody:
                'In base al tipo di risultato puoi trovare tabelle, grafici, immagini o mappe. Alcuni formati sono disponibili solo come file da scaricare.',
            secondTitle: 'Scarica i file',
            secondBody:
                'Usa Scarica sul risultato che ti interessa. Se il recupero dei risultati non riesce, usa Riprova quando disponibile.',
            thirdTitle: 'Riutilizza gli input',
            thirdBody:
                'Premi Riutilizza input per preparare una nuova esecuzione con gli stessi dati. Controlla i valori copiati e scegli di nuovo nome, nota e output.',
            tip: 'Per lingua, aspetto e impostazioni dell’account usa i controlli della barra superiore e il menu del tuo profilo.',
        },
        adminUsers: {
            label: 'Gestisci gli utenti',
            title: 'Utenti e ruoli della piattaforma',
            description:
                'Come admin trovi la sezione Amministrazione nella barra laterale. Apri Tutti gli utenti per consultare e gestire gli account.',
            firstTitle: 'Trova un utente',
            firstBody:
                'Cerca per nome, email, metodo di accesso, ruolo o stato e combina i filtri per ruolo e account attivi o inattivi. Le colonne mostrano anche il primo accesso e il numero di processi avviati.',
            secondTitle: 'Crea un account',
            secondBody:
                'Premi Crea utente, inserisci nome ed email e scegli il ruolo Utente o Admin. Il ruolo Admin abilita la gestione degli utenti e l’accesso ai processi di tutta la piattaforma.',
            thirdTitle: 'Modifica i dettagli e il ruolo',
            thirdBody:
                'Dal menu delle azioni scegli Modifica. Puoi aggiornare nome, email e ruolo; se cambi email, devi ripeterla nel campo di conferma. Un indirizzo già usato da un altro account non può essere salvato.',
            tip: 'Non puoi modificare il tuo ruolo da questa schermata. Con Vedi processi apri direttamente le esecuzioni dell’utente selezionato.',
        },
        adminSignIn: {
            label: 'Accessi social',
            title: 'Come gli accessi vengono associati agli utenti',
            description:
                'La colonna Registrato con mostra i metodi di accesso dell’account. Nel modulo di modifica trovi anche la spiegazione della riconciliazione social sign-in.',
            firstTitle: 'Identità social già collegata',
            firstBody:
                'Se un’identità del provider è già collegata, gli accessi successivi continuano a usare lo stesso account anche dopo una modifica dell’email.',
            secondTitle: 'Nuovo collegamento social',
            secondBody:
                'Per un’identità non ancora collegata, l’email verificata del provider viene confrontata con gli account esistenti. Se non c’è una corrispondenza viene creato un nuovo utente social. Se il provider non fornisce un’email attendibile, l’utente deve confermare un indirizzo tramite OTP.',
            thirdTitle: 'Controlla gli effetti di un cambio email',
            thirdBody:
                'Un nuovo accesso social non ancora collegato viene associato in base all’email verificata. Se continua a riportare il vecchio indirizzo, potrebbe essere associato a un altro account o crearne uno separato.',
            tip: 'Prima di cambiare un indirizzo controlla i metodi di accesso già collegati e leggi le indicazioni nel modulo di modifica.',
        },
        adminAccounts: {
            label: 'Gestisci gli account',
            title: 'Attiva, disattiva o rimuovi un account',
            description:
                'Le azioni di Tutti gli utenti permettono di gestire l’accesso alla piattaforma e il ciclo di vita degli account.',
            firstTitle: 'Disattiva o riattiva un utente',
            firstBody:
                'Dal menu delle azioni usa Disattiva per revocare subito l’accesso. I dati vengono conservati e puoi usare Ripristina per consentire nuovamente l’accesso.',
            secondTitle: 'Gestisci più account insieme',
            secondBody:
                'Seleziona gli utenti con le caselle della tabella, poi usa Disattiva selezionati o Ripristina selezionati. Controlla gli account coinvolti e conferma l’operazione.',
            thirdTitle: 'Elimina definitivamente',
            thirdBody:
                'Scegli Elimina dal menu dell’utente e digita esattamente la sua email per confermare. Vengono rimossi l’account e i dati collegati, compresi processi, risultati, sessioni, collegamenti social, passkey e avatar locale. L’operazione non può essere annullata.',
            tip: 'Non puoi disattivare o eliminare il tuo account da Tutti gli utenti. La disattivazione è reversibile; l’eliminazione definitiva rimuove anche i dati dell’utente.',
        },
        adminJobs: {
            label: 'Supervisiona i processi',
            title: 'Segui le esecuzioni di tutti gli utenti',
            description:
                'Apri Amministrazione → Tutti i processi per consultare le esecuzioni dell’intera piattaforma, con il relativo utente, stato e avanzamento.',
            firstTitle: 'Combina ricerca e filtri',
            firstBody:
                'Cerca per utente, processo, identificativo, stato o messaggio. Usa i filtri per utente e stato, ordina le colonne e scegli quali mostrare dal pulsante Colonne.',
            secondTitle: 'Passa dall’utente alle sue esecuzioni',
            secondBody:
                'In Tutti gli utenti scegli Vedi processi per aprire l’elenco già filtrato. Puoi cambiare utente o azzerare i filtri per tornare alla vista generale.',
            thirdTitle: 'Apri e gestisci il dettaglio',
            thirdBody:
                'Apri un’esecuzione per controllare stato, messaggi, dati inviati e risultati. Come admin puoi anche modificare nome e nota, scaricare gli output e riutilizzare gli input dei processi degli altri utenti. Il pulsante Spazio su disco mostra i file locali e le loro dimensioni.',
            tip: 'I miei processi raccoglie le tue esecuzioni; Tutti i processi include anche quelle degli altri utenti.',
        },
        adminDiagnostics: {
            label: 'Diagnostica e pulizia',
            title: 'Verifica i dettagli tecnici e gestisci la pulizia',
            description:
                'Nel dettaglio di un processo sono disponibili informazioni aggiuntive per gli admin, utili per controllare i dati inviati e approfondire eventuali problemi.',
            firstTitle: 'Consulta i dati tecnici',
            firstBody:
                'Espandi Dati inviati per consultare il JSON della richiesta, quando disponibile. Nei risultati dei grafici puoi aprire il JSON originale; nelle mappe puoi vedere gli avvisi sulla preparazione dei livelli. Riconosci i contenuti riservati dallo scudetto Solo admin. Premi il badge accanto a una sezione o su un pulsante per saperne di più.',
            secondTitle: 'Controlla errori e recupero dei risultati',
            secondBody:
                'Verifica lo stato dell’esecuzione e i messaggi disponibili. Se il recupero degli output è fallito, usa Riprova quando presente per tentare nuovamente la raccolta dei risultati.',
            thirdTitle: 'Elimina una o più esecuzioni',
            thirdBody:
                'Usa Elimina nel dettaglio di un processo oppure seleziona più righe in Tutti i processi e scegli Elimina selezionati. Nella conferma per un singolo processo vedi anche lo spazio dei file locali che verrà liberato, inclusi gli input salvati. Controlla i processi coinvolti prima di confermare: la rimozione dalla piattaforma non può essere annullata.',
            tip: 'Spazio su disco mostra dimensioni e numero dei file locali, inclusi gli input salvati. Espandi le cartelle per esplorarli. Con la finestra aperta, i dati si aggiornano al termine dell’elaborazione e quando i risultati sono pronti. Alcuni processi conservano i risultati solo nel database: in questi casi la finestra lo indica e non mostra file locali. Lo spazio del database è escluso dal totale e dalla stima dello spazio liberabile; eliminando il processo vengono rimossi anche i suoi dati nel database. Prima di eliminare un’esecuzione, scarica gli output che vuoi conservare.',
        },
    },
    toast: {
        close: 'Chiudi notifica',
        defaultError: 'La richiesta non è stata completata.',
        defaultInfo: 'Sono disponibili nuove informazioni.',
        defaultSuccess: 'La modifica è stata salvata.',
        defaultWarning: 'Controlla questo elemento prima di continuare.',
        notifications: 'Notifiche',
    },
    auth: {
        accountDeactivated: {
            description: 'Non puoi accedere con questo account.',
            noticeDescription:
                'Contatta un amministratore e chiedi di riattivare il tuo account prima di riprovare.',
            noticeTitle: 'È necessaria la riattivazione',
            returnToLogin: 'Torna alla pagina di accesso',
            title: 'Account disattivato',
        },
        accountNotice: 'Avviso account',
        alreadyHaveAccount: 'Hai già un account?',
        codeSent: 'Codice inviato',
        confirmPassword: {
            description:
                'Questa è un’area sicura dell’applicazione. Conferma la password prima di continuare.',
            passkeyLabel: 'Conferma con passkey',
            passkeyLoading: 'Conferma in corso...',
            passwordSeparator: 'Oppure conferma con la password',
            submit: 'Conferma password',
            title: 'Conferma password',
        },
        createAccount: 'Crea account',
        emailAddress: 'Indirizzo email',
        forgotPassword: {
            description:
                'Inserisci la tua email per ricevere un link di reset password',
            returnTo: 'Oppure torna al',
            resetLinkSent: 'Link di reset inviato',
            submit: 'Invia link di reset password',
            title: 'Password dimenticata',
        },
        forgotYourPassword: 'Password dimenticata?',
        fullName: 'Nome completo',
        platformDescription: 'Modelli, dati e analisi per le geoscienze.',
        login: {
            description:
                'Accedi per avviare analisi e ritrovare i tuoi risultati.',
            divider: 'Oppure',
            providerButton: 'Continua con {provider}',
            socialLabel: 'Accedi o registrati con {provider}',
            submit: 'Accedi',
            title: 'Accedi o registrati',
        },
        loginLink: 'accedi',
        newPassword: 'Nuova password',
        noAccount: 'Non hai un account?',
        password: 'Password',
        hidePassword: 'Nascondi password',
        showPassword: 'Mostra password',
        register: {
            description: 'Inserisci i dati per creare il tuo account',
            title: 'Crea un account',
        },
        rememberMe: 'Ricordami',
        resetPassword: {
            description: 'Inserisci qui sotto la nuova password',
            submit: 'Reimposta password',
            title: 'Reimposta password',
        },
        sendCode: 'Invia codice',
        sendNewCode: 'Invia nuovo codice',
        signUp: 'Registrati',
        socialEmail: {
            description:
                'Inserisci l’indirizzo email da collegare a questo account',
            title: 'Verifica la tua email',
        },
        verifyCode: {
            codeLabel: 'Codice di verifica',
            description:
                'Inserisci il codice ricevuto nel messaggio di verifica',
            submit: 'Verifica codice',
            title: 'Controlla la tua email',
        },
    },
    admin: {
        actionUnavailable: 'Azione non disponibile',
        activate: 'Attiva',
        activateTitle: 'Attivare questo utente?',
        activateUser: 'Attiva utente',
        administration: 'Amministrazione',
        allJobs: 'Tutti i processi',
        allRoles: 'Tutti i ruoli',
        allUsers: 'Tutti gli utenti',
        confirmEmail: 'Conferma email',
        copyUserEmail: 'Copia email',
        createUser: 'Crea utente',
        createUserDescription: 'Crea un account e assegna il ruolo.',
        bulkDeactivate: 'Disattiva selezionati',
        bulkDeactivateConfirm: 'Disattiva selezionati',
        bulkDeactivateDescription:
            'Gli utenti selezionati perderanno immediatamente accesso all’applicazione.',
        bulkDeactivateTitle: 'Disattivare gli utenti selezionati?',
        bulkRestore: 'Ripristina selezionati',
        bulkRestoreConfirm: 'Ripristina selezionati',
        bulkRestoreDescription:
            'Gli utenti selezionati riacquisteranno accesso all’applicazione.',
        bulkRestoreTitle: 'Ripristinare gli utenti selezionati?',
        selectedUsers: '{count} utenti selezionati',
        deactivate: 'Disattiva',
        deactivateTitle: 'Disattivare questo utente?',
        deactivateUser: 'Disattiva utente',
        editUserDetails: 'Modifica dettagli utente',
        forceDelete: 'Elimina',
        forceDeleteConfirm: 'Elimina definitivamente',
        forceDeleteDescription:
            'Questa operazione eliminerà definitivamente l’utente e tutti i dati collegati.',
        forceDeleteEmailCopied: 'Email utente copiata',
        forceDeleteEmailCopyError: 'Impossibile copiare l’email utente',
        forceDeleteEmailCopyUnavailable:
            'Accesso agli appunti non disponibile.',
        forceDeleteEmailMismatch:
            'Inserisci esattamente l’email dell’utente per continuare.',
        forceDeleteJobsCount: '{count} processi verranno eliminati.',
        forceDeleteTitle: 'Eliminare definitivamente questo utente?',
        forceDeleteTypedEmail: 'Digita l’email per confermare',
        forceDeleteUnavailable:
            'Non puoi eliminare definitivamente il tuo account.',
        forceDeleteWarningDescription:
            'Verranno rimossi utente, tutti i processi, risultati, sessioni, account social, passkey e avatar locale. L’operazione non può essere annullata.',
        forceDeleteWarningTitle: 'Operazione irreversibile',
        emailAlreadyUsed:
            'Email già usata: il salvataggio viene bloccato dalla regola di unicità email.',
        emailChanged:
            'Cambio email: nuovi login provider non collegati con la nuova email verificata verranno ricondotti a questo utente, mentre login che riportano ancora la vecchia email potranno corrispondere a un altro account o crearne uno separato.',
        filterUsers: 'Filtra utenti {status}',
        jobsByUser: 'Filtra processi per utente',
        local: 'LOCALE',
        noUserJobsStarted: 'Nessun processo avviato dagli utenti.',
        noTrustedProviderEmail:
            'Email provider non attendibile: l’utente deve confermare un indirizzo con OTP, poi l’indirizzo normalizzato viene associato o creato.',
        providerEmail:
            'Email provider verificata: se non esiste ancora un collegamento provider, l’email normalizzata viene cercata tra gli utenti esistenti; altrimenti viene creato un nuovo utente solo social.',
        providerLinked:
            'Identità provider già collegata: gli accessi futuri continuano a usare questo utente, anche se l’email account cambia.',
        restore: 'RIPRISTINA',
        roleAdmin: 'Admin',
        roleFilter: 'Filtro ruolo',
        searchJobsPlaceholder:
            'Cerca utente, processo, ID processo, stato o messaggio...',
        searchUsers: 'Cerca utenti',
        searchUsersPlaceholder: 'Cerca nome, email, social, ruolo o stato...',
        shownJobs: '{shown} di {total} processi mostrati',
        shownUsers: '{shown} di {total} utenti mostrati',
        socialReconciliation: 'Come funziona la riconciliazione social sign-in',
        statusActive: 'ATTIVO',
        statusInactive: 'INATTIVO',
        statusRestoreDescription:
            'Questo utente riacquisterà accesso all’applicazione.',
        statusDeactivateDescription:
            'Questo utente perderà immediatamente accesso all’applicazione.',
        registeredWith: 'Registrato con',
        userSelfStatusUnavailable:
            'Non puoi modificare lo stato del tuo account.',
        userJobs: 'Processi',
        firstAccess: 'Primo accesso',
        usersNoMatch: 'Nessun utente corrisponde ai filtri correnti.',
        viewUserJobs: 'Vedi processi',
    },
    welcome: {
        deployNow: 'Distribuisci ora',
        descriptionLine1: 'Laravel ha un ecosistema incredibilmente ricco.',
        descriptionLine2: 'Ti suggeriamo di partire da queste risorse.',
        documentation: 'Documentazione',
        heading: 'Iniziamo',
        readDocumentation: 'Leggi la',
        title: 'Benvenuto',
        watchTutorials: 'Guarda i video tutorial su',
    },
    jobs: {
        actions: 'Azioni',
        all: 'TUTTI',
        backToJobs: 'Torna ai processi',
        columns: 'Colonne',
        bulkDelete: 'Elimina selezionati',
        bulkDeleteConfirm: 'Elimina selezionati',
        bulkDeleteDescription:
            'Questa azione rimuove i processi selezionati dalla piattaforma. L’operazione non può essere annullata.',
        bulkDeleteTitle: 'Eliminare i processi selezionati?',
        selectedJobs: '{count} processi selezionati',
        completed: 'Completato',
        created: 'Creato',
        currentState: 'Stato attuale e timeline.',
        delete: 'Elimina',
        deleteConfirm: 'Elimina',
        deleteDescription:
            'Questa azione rimuove il processo dalla piattaforma. L’operazione non può essere annullata.',
        deleteTitle: 'Eliminare il processo?',
        details: 'Dettagli',
        editProcessName: 'Modifica nome',
        editProcessNameDescription:
            'Aggiorna il nome visibile nelle tabelle. Lascia il campo vuoto per usare il nome automatico.',
        editNote: 'Modifica nota',
        editNoteDescription:
            'Aggiorna la nota del processo. Puoi modificarla anche mentre il processo è in corso.',
        failed: 'Fallito',
        failureTitle: 'Processo terminato con errore',
        filterJobs: 'Filtra processi {status}',
        finished: 'Terminato',
        first: 'Prima',
        inputs: 'Input',
        inputsDescription: 'Input inviati al processo.',
        submittedInputs: 'Dati inviati',
        submittedInputsDescription:
            'Dati utilizzati per questa elaborazione. Consultazione in sola lettura.',
        readOnly: 'Sola lettura',
        inputNotProvided: 'Non fornito',
        inputEmpty: 'Nessun valore',
        inputUnavailable: 'Dato non disponibile',
        inputBinaryContent: 'Contenuto binario. Consulta il file allegato.',
        inputReviewLegacy:
            'Per questa richiesta precedente, il modulo è ricostruito dai dati ancora disponibili. Le etichette e la struttura originali potrebbero non essere recuperabili.',
        inputReviewIncomplete:
            'Alcuni dati della richiesta non sono più disponibili: {inputs}.',
        inputReviewEmpty:
            'Non sono disponibili dati di input per questa richiesta.',
        submittedFiles: 'File inviati',
        documentTitle: 'Processo {jobId}',
        jobId: 'ID processo',
        jobIdCopied: 'ID processo copiato',
        jobIdCopyError: 'Impossibile copiare l’ID processo',
        jobIdCopyLabel: 'Copia ID processo {jobId}',
        jobIdCopyUnavailable: 'Accesso agli appunti non disponibile.',
        jobIdCopyTooltip: 'Clicca per copiare questo ID processo.',
        jobSummary: 'Riepilogo processo',
        last: 'Ultima',
        local: 'Locale',
        localIdentifier: 'Locale #{id}',
        localJobId: 'ID locale',
        message: 'Messaggio',
        noJobMessage: 'Nessun messaggio disponibile per il processo.',
        remoteJobMissing: 'Il processo remoto non è più disponibile.',
        noJobsMatch: 'Nessun processo corrisponde ai filtri correnti.',
        noJobsStarted: 'Non hai ancora avviato processi.',
        noNote: 'Nessuna nota salvata per questo processo.',
        noResultsDescription: 'Il processo non ha prodotto output salvati.',
        noResultsTitle: 'Nessun risultato disponibile',
        note: 'Nota',
        outputPendingDescription:
            'Gli output saranno disponibili al completamento con esito positivo.',
        outputPendingTitle: 'Processo in corso',
        resultCollectionFailedDescription:
            'Il processo è terminato correttamente, ma non è stato possibile acquisire tutti gli output.',
        resultCollectionFailedTitle: 'Risultati non acquisiti',
        resultCollectionPendingDescription:
            "Il processo è terminato correttamente. L'applicazione sta acquisendo gli output.",
        resultCollectionPendingTitle: 'Acquisizione risultati',
        noteDescription: 'Nota utente opzionale per questo processo.',
        noteLinkPrompt: 'URL del link',
        noteSaved: 'Nota salvata',
        noteToolbar: {
            blockquote: 'Citazione',
            bold: 'Grassetto',
            bulletList: 'Lista puntata',
            codeBlock: 'Blocco codice',
            italic: 'Corsivo',
            link: 'Link',
            orderedList: 'Lista numerata',
            redo: 'Ripeti',
            undo: 'Annulla',
        },
        noteUpdatedAt: 'Aggiornata {date}',
        pageRows: '{count} / pagina',
        pagination: 'Pagina {page} di {pages}',
        pollingActive: 'Polling attivo: aggiorno i processi in esecuzione',
        pollingInactive: 'Polling inattivo: nessun processo in esecuzione',
        pollingShowActive: 'Polling attivo: in attesa della fine del processo',
        pollingShowInactive: 'Polling inattivo: questo processo è terminato',
        process: 'Processo',
        processName: 'Nome processo',
        processNameDescription:
            'Nome opzionale usato nel dettaglio e nelle tabelle.',
        processNamePlaceholder: 'es. Scenario cratere nord',
        processRuns: 'Esecuzioni processi',
        progress: 'Avanzamento',
        request: 'Richiesta',
        requestDescription: 'Input inviati e preferenze output.',
        requestedOutputs: 'Output richiesti',
        resetFilters: 'Azzera filtri',
        results: 'Risultati',
        remoteJobId: 'ID remoto',
        reuseInputs: 'Riutilizza input',
        storage: {
            title: 'Spazio su disco',
            adminDescription:
                'Funzione riservata agli amministratori: mostra i file locali e lo spazio occupato da risultati e input del processo.',
            description:
                'File locali di “{name}”, inclusi risultati e input salvati.',
            total: 'Dimensione totale dei file',
            fileCount: '{count} file',
            files: 'File del processo',
            loading: 'Lettura dello spazio occupato…',
            empty: 'Questo processo non ha ancora file salvati sul disco.',
            databaseOnly:
                'I risultati sono salvati nel database: questo processo non ha file locali. Lo spazio del database non è incluso nel totale.',
            databaseResults:
                'Alcuni risultati sono salvati nel database. Il totale include solo i file locali, non lo spazio del database.',
            reclaimTitle: 'Spazio dei file da liberare',
            reclaimDescription:
                'Include risultati e input salvati come file. Verranno rimossi anche i dati del processo nel database.',
            reclaimUnavailable:
                'Non è stato possibile calcolare lo spazio da liberare.',
            errorTitle: 'Spazio su disco non disponibile',
            errorDescription:
                'Non è stato possibile leggere i file del processo. Chiudi e riapri la finestra per riprovare.',
            updatedAt: 'Rilevato il {date}',
        },
        rowsPerPage: 'Righe per pagina',
        saveProcessName: 'Salva nome',
        saveNote: 'Salva nota',
        searchAria: 'Cerca processi',
        searchPlaceholder: 'Cerca processo, ID processo, stato o messaggio...',
        shown: '{shown} di {total} processi mostrati',
        status: {
            accepted: 'ACCETTATO',
            failed: 'FALLITO',
            remoteMissing: 'REMOTO MANCANTE',
            running: 'IN ESECUZIONE',
            submissionFailed: 'INVIO FALLITO',
            submitting: 'INVIO',
            successful: 'COMPLETATO',
        },
        startProcess: 'Avvia un processo',
        submitted: 'Inviato',
        title: 'I miei processi',
        visibleColumns: 'Colonne visibili',
    },
    ogc: {
        required: 'Obbligatorio',
        optional: 'Opzionale',
        addRow: 'Aggiungi riga',
        arrayTableRow: 'Riga {row}',
        arrayTableColumn: 'Colonna {column}',
        variant: 'Variante',
        arrayTableScrollHint:
            'Scorri orizzontalmente per vedere tutte le colonne.',
        async: 'Asincrono',
        chartHideAll: 'Nascondi tutte le serie',
        chartShowAll: 'Mostra tutte le serie',
        chartValueAxis: 'Valore',
        chartDomain: 'Dominio',
        chartSeries: 'Serie {number}',
        chartControls: 'Controlli del grafico',
        chartZoomIn: 'Aumenta zoom',
        chartZoomOut: 'Riduci zoom',
        chartResetView: 'Ripristina vista',
        chartPan: 'Sposta',
        chartExpand: 'Espandi grafico',
        chartCollapse: 'Riduci grafico',
        chartDownloadImage: 'Scarica PNG',
        chartZoomHint:
            'Trascina per ingrandire un’area. Usa Ctrl + rotellina o due dita per lo zoom; attiva Sposta per esplorare il grafico.',
        chartPanHint:
            'Trascina per spostare la vista. Usa Ctrl + rotellina o due dita per lo zoom; disattiva Sposta per ingrandire un’area.',
        chartZoomUnavailable:
            'I controlli di zoom non sono disponibili. Ricarica la pagina per riprovare.',
        checkInputs: 'Controlla gli input del processo',
        checkProcessData: 'Controlla i dati del processo',
        csvPreviewTruncated:
            'Anteprima limitata alle prime righe. Scarica il CSV per il file completo.',
        defaultResponse: 'Risposta predefinita',
        execute: 'Esegui',
        execution: 'Esecuzione',
        expectedOutputs: 'Output previsti',
        expectedOutputsDescription:
            'Il processo produrrà automaticamente questi risultati.',
        fieldValid: 'Campo valido',
        file: 'File',
        geotiffDownload: 'GeoTIFF',
        image: 'Immagine',
        inline: 'Inline',
        inputs: 'Input',
        inputPrefillDescription:
            'Sono stati copiati solo gli input. Nome, nota e output mantengono i valori predefiniti di un nuovo processo.',
        inputPrefillSkipped:
            'Input non copiati perché oscurati o non più disponibili: {inputs}.',
        inputPrefillTitle: 'Input copiati da “{source}”',
        showSupportReferences: 'Mostra riferimenti per l’assistenza',
        showSupportReferencesTooltip:
            'Mostra i nomi tecnici dei campi da comunicare all’assistenza. Clicca su un nome tra parentesi per copiarlo negli appunti.',
        copySupportReference: 'Copia riferimento per l’assistenza {name}',
        supportReferenceCopied: 'Riferimento per l’assistenza copiato',
        supportReferenceCopyError:
            'Impossibile copiare il riferimento per l’assistenza',
        jobControls: 'Controlli processo',
        mapLayerHillshadeWarning:
            'Lo stile SLD applicato usa solo una hillshade: il DEM può apparire come un raster scuro o rettangolare. La resa dipende dallo SLD fornito, non dalla mappa.',
        mapLayerPreparing: 'Mappa in preparazione.',
        mapLayerUnavailable: 'Mappa non disponibile.',
        mapLayerUnpublished: 'Mappa non ancora pubblicata.',
        noDescription: 'Nessuna descrizione disponibile.',
        noOutputsSelected: 'Selezione automatica del risultato',
        noOutputsSelectedDescription:
            'Se non selezioni output, verrà richiesto automaticamente un risultato nel suo formato predefinito.',
        notAdvertised: 'Non pubblicizzato',
        openProcess: 'Apri processo',
        outputModes: 'Modalità output',
        outputCountMany: '{count} output',
        outputCountOne: '{count} output',
        outputFormat: 'Formato output',
        outputs: 'Output',
        serviceExample: 'Esempi proposti',
        clearFields: 'Svuota campi',
        clearFieldsTitle: 'Svuotare i campi?',
        clearFieldsDescription:
            'Gli input verranno svuotati e i loro eventuali valori predefiniti ripristinati.',
        chooseExample: 'Seleziona un esempio',
        loadInputParameters: 'Carica parametri di input',
        serviceExampleDescription:
            'Scegli un esempio, poi carica i suoi parametri per sostituire gli input del modulo.',
        previewUnavailable: 'Anteprima non disponibile.',
        previewUnavailableMedia:
            'Anteprima non disponibile per questo tipo di media.',
        copyRawPayload: 'Copia contenuto raw',
        rawCopied: 'Contenuto raw copiato',
        rawCopyError: 'Impossibile copiare il contenuto raw',
        rawJson: 'JSON raw',
        rawPayload: 'Contenuto raw',
        processCountMany: '{count} processi',
        processCountOne: '{count} processo',
        processPreparing: 'Processo in preparazione',
        processPreparingDescription:
            'Il modulo del processo apparirà al termine della preparazione.',
        processPreparingTitle: 'La descrizione del processo è in preparazione',
        processesDescription:
            'Esplora i modelli di Geo-INQUIRE. Scegli un processo e dai forma alla tua prossima ricerca.',
        processesTitle: 'Processi',
        reference: 'Riferimento',
        referenceUrl: 'URL di riferimento',
        recenterMap: 'Ricentra sulla mappa',
        mapTitle: 'Mappa',
        mapZoomIn: 'Ingrandisci',
        mapZoomOut: 'Riduci',
        mapToggleAttribution: 'Mostra o nascondi le attribuzioni',
        mapFeedback: 'Invia un commento sulla mappa',
        mapContributors: 'Collaboratori di OpenStreetMap',
        removeRow: 'Rimuovi riga',
        serviceDescription: 'Descrizione del servizio',
        servicePreparingDescription:
            'L’elenco dei processi apparirà al termine della preparazione.',
        servicePreparingTitle: 'Catalogo servizi in preparazione',
        selectOutputsDescription:
            'Scegli gli output da richiedere e, quando disponibile, il formato desiderato.',
        servicesLastUpdatedAt: 'Ultimo aggiornamento servizi: {date}',
        sldDownload: 'SLD',
        someValuesNeedAttention:
            'Alcuni valori richiedono attenzione prima di eseguire il processo.',
        sync: 'Sincrono',
        transmissionReference: 'Riferimento',
        transmissionValue: 'Valore',
        unexpectedFileExtension:
            '{file} non ha l’estensione attesa ({extensions}). Puoi inviarlo comunque, ma controlla di aver scelto il file giusto.',
        upload: 'Carica',
        validationAdditionalProperty: 'Questa proprietà non è consentita.',
        validationExclusiveMaximum: 'Il valore deve essere minore di {value}.',
        validationExclusiveMinimum:
            'Il valore deve essere maggiore di {value}.',
        validationInteger: 'Inserisci un numero intero.',
        validationInvalid: 'Inserisci un valore valido.',
        validationInvalidNumber: 'Inserisci un numero valido.',
        validationInvalidUrl: 'Inserisci un URL valido.',
        validationItemPropertySum:
            'La somma di {property} deve essere inferiore a {value}.',
        validationMaximum: 'Il valore deve essere minore o uguale a {value}.',
        validationMaximumItems: 'Inserisci al massimo {count} elementi.',
        validationMaximumLength: 'Inserisci al massimo {count} caratteri.',
        validationMinimum: 'Il valore deve essere maggiore o uguale a {value}.',
        validationMinimumItems: 'Inserisci almeno {count} elementi.',
        validationMinimumLength: 'Inserisci almeno {count} caratteri.',
        validationOption: 'Seleziona una delle opzioni disponibili.',
        validationPattern: 'Usa il formato richiesto.',
        validationPatternExamples:
            'Usa il formato richiesto, ad esempio 1273., .0400 o 1.00D8.',
        validationPatternExpression: 'Usa il formato richiesto: {pattern}',
        validationRequired: 'Compila questo campo.',
        validationUndeclaredInput:
            'Questo input non è dichiarato dal processo.',
        value: 'Valore',
    },
    settings: {
        appearance: {
            breadcrumb: 'Impostazioni aspetto',
            dark: 'Scuro',
            description:
                "Aggiorna le impostazioni dell'aspetto per il tuo account",
            languageDescription: "Scegli la lingua dell'interfaccia",
            languageTitle: 'Lingua',
            light: 'Chiaro',
            nav: 'Aspetto',
            system: 'Sistema',
            themeTitle: 'Tema',
            title: 'Impostazioni aspetto',
        },
        deleteAccount: {
            confirmDescription:
                'Una volta eliminato l’account, tutte le sue risorse e i suoi dati verranno eliminati definitivamente.',
            confirmTitle: 'Vuoi davvero eliminare il tuo account?',
            description: 'Elimina il tuo account e tutte le sue risorse',
            sendCode: 'Invia codice di conferma',
            title: 'Elimina account',
            warning: 'Attenzione',
            warningDescription:
                'Procedi con cautela, questa azione non può essere annullata.',
        },
        layout: {
            ariaLabel: 'Impostazioni',
            description: 'Gestisci profilo e impostazioni account',
            title: 'Impostazioni',
        },
        passkeys: {
            add: 'Aggiungi passkey',
            added: 'Aggiunta {date}',
            description: 'Gestisci le passkey per accedere senza password',
            emptyDescription:
                'Aggiungi una passkey per accedere senza password',
            emptyTitle: 'Nessuna passkey',
            lastUsed: 'Ultimo utilizzo {date}',
            nameDescription:
                'Un nome ti aiuta a riconoscere questa passkey in seguito.',
            nameLabel: 'Nome passkey',
            namePlaceholder: 'es. MacBook Pro, iPhone',
            notSupported: 'Le passkey non sono supportate in questo browser.',
            cancelled: 'L’operazione con la passkey è stata annullata.',
            alreadyRegistered:
                'Questo dispositivo è già registrato come passkey.',
            invalidDomain:
                'Le passkey non possono essere usate su questo dominio.',
            unknownError: 'Si è verificato un errore con la passkey. Riprova.',
            networkError:
                'Impossibile contattare il server. Controlla la connessione e riprova.',
            requestFailed:
                'La richiesta della passkey non è riuscita (codice {status}). Riprova.',
            deviceName: '{browser} su {os}',
            register: 'Registra passkey',
            registering: 'Registrazione...',
            remove: 'Rimuovi passkey',
            removeDescription:
                'Vuoi davvero rimuovere la passkey "{name}"? Non potrai più usarla per accedere.',
            removing: 'Rimozione...',
            signIn: 'Accedi con una passkey',
            signInLoading: 'Autenticazione...',
            title: 'Passkey',
            withEmail: 'Oppure continua con email',
        },
        profile: {
            avatarDescription:
                'Carica un’immagine personalizzata o usa l’avatar del provider collegato',
            avatarImage: 'Immagine avatar',
            avatarProgress: 'Avanzamento caricamento avatar',
            avatarTitle: 'Avatar',
            breadcrumb: 'Impostazioni profilo',
            description: 'Aggiorna nome e indirizzo email',
            emailPlaceholder: 'Indirizzo email',
            removeAvatar: 'Rimuovi avatar',
            saveAvatar: 'Salva avatar',
            title: 'Impostazioni profilo',
            titleShort: 'Profilo',
        },
        security: {
            breadcrumb: 'Impostazioni sicurezza',
            codeSent: 'Codice inviato',
            confirmPassword: 'Conferma password',
            currentPassword: 'Password attuale',
            description:
                'Assicurati che il tuo account usi una password lunga e casuale per restare sicuro',
            newPassword: 'Nuova password',
            title: 'Impostazioni sicurezza',
            updatePassword: 'Aggiorna password',
        },
    },
} as const satisfies MessageTree;

const en = {
    technicalContact: {
        badge: 'Technical contact',
        appoint: 'Appoint technical contact',
        current: 'Current technical contact',
        notConfigured:
            'No technical contact configured. Appoint an active administrator to enable support submissions.',
        confirmCandidate: 'Appoint {name} ({email}) as the technical contact?',
        replace:
            'This will replace {name} ({email}). Future support emails will go to the new contact.',
        firstAppointment: 'Support emails will be sent to this administrator.',
        confirm: 'Confirm appointment',
    },
    support: {
        title: 'Support',
        loginHelp: 'Trouble signing in? Email the technical contact:',
        disabledHelp: 'Why Support is disabled',
        technicalContactDisabled:
            'You are the technical contact and receive support requests. You cannot send a request to yourself.',
        intro: 'Send a request to the technical contact. You will receive a reply by email.',
        technicalNotice:
            'When you submit, we collect technical information about your browser and operating system, language, time zone and window size. We include it in the email solely to diagnose and resolve the issue.',
        email: 'Contact email',
        emailHint:
            'You can change this address: we will use it to reply without changing your profile.',
        subject: 'Subject',
        subjectHint: 'Maximum 200 characters.',
        description: 'Description',
        descriptionHint:
            'Describe the problem and the steps to reproduce it. Between 10 and 10,000 characters.',
        attachments: 'Attachments',
        attachmentLimits: 'Up to {count} attachments, {size} MB each.',
        attachmentLimitReached:
            'You have reached the limit of {count} attachments. Remove a file to add another.',
        removeFile: 'Remove {name}',
        uploadProgress: 'Uploading: {percent}%',
        sending: 'Sending…',
        sendingDescription:
            'Please wait while we receive your request and any attachments.',
        successTitle: 'Request accepted',
        successDescription:
            'Your support request has been accepted. Replies will be sent to:',
        failureTitle: 'Send not confirmed',
        failureDescription:
            'We did not receive confirmation of your submission. Your details have been kept: check your connection and return to the request to try again.',
        backToRequest: 'Back to request',
        send: 'Send request',
        unavailable:
            'Support is currently unavailable. Please contact an administrator.',
        fileError: {
            count: 'You can attach up to {count} files.',
            size: 'The file {name} exceeds {size} MB.',
            extension: 'The format of {name} is not supported.',
        },
    },
    errors: {
        forbidden: {
            title: 'Access denied',
            description: 'You do not have permission to access this page.',
            catalog: 'Go to catalog',
            jobs: 'Go to my jobs',
            login: 'Return to login',
        },
        notFound: {
            title: 'Page not found',
            description:
                'The page you are looking for does not exist or is no longer available.',
            catalog: 'Go to catalog',
            jobs: 'Go to my jobs',
            login: 'Return to login',
        },
    },
    tables: {
        resetSettings: 'Reset settings',
        settingsSaveError: 'Table settings could not be saved.',
        loadError: 'The table could not be refreshed.',
        retry: 'Retry',
    },
    common: {
        appName: 'INGV Pygeoapi Proxy',
        adminOnly: 'Admins only',
        adminOnlyDescription:
            'A little extra help for those managing the application. These tools and details are reserved for admins.',
        breadcrumb: 'Breadcrumb',
        cancel: 'Cancel',
        chooseAction: 'Choose action',
        close: 'Close',
        confirm: 'Confirm',
        continue: 'Continue',
        copied: 'Copied',
        copy: 'Copy',
        clearSelection: 'Clear selection',
        delete: 'Delete',
        details: 'Details',
        download: 'Download',
        edit: 'Edit',
        email: 'Email',
        loading: 'Loading',
        name: 'Name',
        never: 'Never',
        notAvailable: 'Not available',
        open: 'Open',
        openNavigationMenu: 'Open navigation menu',
        openUserMenu: 'Open user menu',
        more: 'More',
        navigationMenu: 'Navigation menu',
        next: 'Next',
        previous: 'Previous',
        remove: 'Remove',
        retry: 'Retry',
        role: 'Role',
        save: 'Save',
        search: 'Search',
        selectAllRows: 'Select all visible rows',
        selectedRows: '{count} selected',
        selectRow: 'Select row',
        status: 'Status',
        submit: 'Submit',
        sidebar: 'Sidebar',
        sidebarDescription: 'Displays the mobile sidebar.',
        toggleSidebar: 'Toggle sidebar',
        user: 'User',
    },
    navigation: {
        administration: 'Administration',
        allJobs: 'All Jobs',
        allUsers: 'All Users',
        logout: 'Log out',
        myJobs: 'My Jobs',
        platform: 'Platform',
        processes: 'Processes',
        settings: 'Settings',
    },
    userGuide: {
        help: 'Help',
        support: {
            label: 'Request support',
            title: 'Request support',
            description:
                'Send a request to the technical contact and receive a reply by email.',
            firstTitle: 'Open the form',
            firstBody:
                'Click Support, with its support icon next to Help, to open the form in a dialog. If the service is unavailable, contact an administrator.',
            secondTitle: 'Describe the problem',
            secondBody:
                'Enter a subject (up to 200 characters) and description (between 10 and 10,000 characters). Check the email address: it is prefilled from your account and can be changed. You can add up to 3 attachments, each no larger than 5 MB. The notice explains that, upon submission, browser, operating system, language, time zone and window size are included in the email solely to diagnose and resolve the issue.',
            thirdTitle: 'Submit and wait for a reply',
            thirdBody:
                'While sending, the form is replaced by a loading indicator; the outcome appears in the same dialog with the reply email. If submission is not confirmed, you can return to the request without losing your details or attachments. The technical contact will reply by email to the address provided.',
            tip: 'Allowed formats: PNG, JPG/JPEG, WebP, PDF, TXT, LOG, CSV, JSON, Word (DOC/DOCX), Excel (XLS/XLSX) and PowerPoint (PPT/PPTX).',
            guestEnabled:
                'The form is also available without signing in, from the sign-in screens.',
            guestDisabled:
                'You need to sign in to use the form. For sign-in problems, the login page provides an email link to the technical contact, if configured.',
        },
        adminSupport: {
            label: 'Manage the technical contact',
            title: 'Manage the technical contact',
            description:
                'Choose the administrator who receives support requests. [ASSISTENZA] emails include the message, reply contact and browser-reported technical details, to be used solely to diagnose and resolve the issue.',
            firstTitle: 'Choose an active admin',
            firstBody:
                "Open All users and select Appoint technical contact from an active administrator's menu.",
            secondTitle: 'Confirm the replacement',
            secondBody:
                'The appointment automatically replaces the previous one. In the Role column, the colored TECHNICAL CONTACT badge with an icon appears below ADMIN; the summary identifies the current contact. If guest support is disabled, the contact’s email appears on the login page for sign-in problems.',
            thirdTitle: 'Transfer before changing the account',
            thirdBody:
                'Appoint a replacement before deactivating, deleting or removing the admin role from the current contact.',
            tip: 'There can be only one technical contact. If you are the contact, Support is disabled: the popover explains that you receive requests and cannot send one to yourself. Without a contact, the form cannot accept requests.',
        },
        open: 'Help: open user guide',
        greeting: 'Hi',
        description:
            'Let’s walk through choosing a process, running an analysis, and exploring your results.',
        adminDescription:
            'Let’s walk through running analyses and administering the platform: users, sign-in, and supervision of all jobs.',
        chapters: 'Guide steps',
        step: 'Step {current} of {total}',
        previous: 'Back',
        next: 'Next',
        finish: 'Start using the app',
        close: 'Close guide',
        reopen: 'You can reopen this guide at any time using the Help button.',
        saveError:
            'Your first access could not be saved. The guide may appear again the next time you sign in.',
        tip: 'Good to know',
        choose: {
            label: 'Choose a process',
            title: 'Which analysis will you start with?',
            description:
                'Processes lists the available services. Each card shows a process name and a short description.',
            firstTitle: 'Open the catalog',
            firstBody:
                'Select Processes in the sidebar. On smaller screens, open the menu in the top left corner.',
            secondTitle: 'Choose a card',
            secondBody:
                'Click the card of the process you want to run to open its configuration form.',
            thirdTitle: 'Read the description',
            thirdBody:
                'Expand Service description to understand what the process does before entering your data.',
            tip: 'Processes contains the available services; My Jobs collects the executions you have started.',
        },
        configure: {
            label: 'Configure and run',
            title: 'Prepare the data for your analysis',
            description:
                'The form adapts to the selected process and guides you through its required inputs.',
            firstTitle: 'Name the job and fill in the inputs',
            firstBody:
                'Choose a recognizable name. Enter the parameters and, where supported, add table rows or upload the required files.',
            secondTitle: 'Choose your outputs',
            secondBody:
                'Select the results you need and their available formats. You can add a note to remember the purpose of this execution.',
            thirdTitle: 'Review and run',
            thirdBody:
                'Press Execute. If a value is invalid or a required input is missing, correct the highlighted fields and try again.',
            tip: 'The instructions beside each field explain the formats, units, and limits expected by the process.',
        },
        monitor: {
            label: 'Follow your job',
            title: 'Find all your executions in one place',
            description:
                'In My Jobs you can find your analyses and follow their status through to completion.',
            firstTitle: 'Find your job',
            firstBody:
                'Use the table search and filters to find an execution by name, process, or status.',
            secondTitle: 'Open the details',
            secondBody:
                'Check the execution status and details. Updates arrive automatically while the job is running.',
            thirdTitle: 'Organize your work',
            thirdBody:
                'Edit the name or note to identify the analysis. You can also review the inputs used in the job details.',
            tip: 'You can leave the page while a job is running and return to it later in My Jobs.',
        },
        results: {
            label: 'Explore the results',
            title: 'From your results to the next analysis',
            description:
                'Once the execution finishes, open its details to explore the available outputs.',
            firstTitle: 'View the previews',
            firstBody:
                'Depending on the result type, you may find tables, charts, images, or maps. Some formats are only available as downloadable files.',
            secondTitle: 'Download the files',
            secondBody:
                'Use Download on the result you need. If result collection fails, use Retry when available.',
            thirdTitle: 'Reuse your inputs',
            thirdBody:
                'Press Reuse inputs to prepare a new execution with the same data. Review the copied values and choose the name, note, and outputs again.',
            tip: 'For language, appearance, and account settings, use the top bar controls and your profile menu.',
        },
        adminUsers: {
            label: 'Manage users',
            title: 'Platform users and roles',
            description:
                'As an admin, you have an Administration section in the sidebar. Open All Users to view and manage accounts.',
            firstTitle: 'Find a user',
            firstBody:
                'Search by name, email, sign-in method, role, or status and combine the role and active or inactive account filters. The columns also show first access and the number of jobs started.',
            secondTitle: 'Create an account',
            secondBody:
                'Press Create user, enter a name and email, and choose the User or Admin role. The Admin role enables user management and access to jobs across the platform.',
            thirdTitle: 'Edit details and roles',
            thirdBody:
                'Choose Edit from the actions menu. You can update the name, email, and role; if you change the email, repeat it in the confirmation field. An address already used by another account cannot be saved.',
            tip: 'You cannot change your own role from this screen. Use View jobs to open the selected user’s executions directly.',
        },
        adminSignIn: {
            label: 'Social sign-in',
            title: 'How sign-ins are matched to users',
            description:
                'The Registered with column shows the account’s sign-in methods. The edit form also explains social sign-in reconciliation.',
            firstTitle: 'An already linked social identity',
            firstBody:
                'If a provider identity is already linked, future sign-ins keep using the same account even after its email changes.',
            secondTitle: 'A new social connection',
            secondBody:
                'For an identity that is not yet linked, the provider’s verified email is matched against existing accounts. If no match exists, a new social user is created. If the provider does not supply a trusted email, the user must confirm an address using an OTP.',
            thirdTitle: 'Check the effects of changing an email',
            thirdBody:
                'A new social sign-in that is not yet linked is matched using its verified email. If it still reports the old address, it may match a different account or create a separate one.',
            tip: 'Before changing an address, check the sign-in methods already linked and read the guidance in the edit form.',
        },
        adminAccounts: {
            label: 'Manage accounts',
            title: 'Activate, deactivate, or remove an account',
            description:
                'The actions in All Users let you manage platform access and the lifecycle of accounts.',
            firstTitle: 'Deactivate or reactivate a user',
            firstBody:
                'Use Deactivate in the actions menu to revoke access immediately. Data is retained, and you can use Restore to restore access.',
            secondTitle: 'Manage several accounts at once',
            secondBody:
                'Select users with the table checkboxes, then choose Deactivate selected or Restore selected. Review the affected accounts and confirm the action.',
            thirdTitle: 'Delete permanently',
            thirdBody:
                'Choose Delete in the user’s menu and type their exact email to confirm. The account and related data are removed, including jobs, results, sessions, social connections, passkeys, and the local avatar. This cannot be undone.',
            tip: 'You cannot deactivate or delete your own account from All Users. Deactivation is reversible; permanent deletion also removes the user’s data.',
        },
        adminJobs: {
            label: 'Supervise jobs',
            title: 'Follow every user’s executions',
            description:
                'Open Administration → All Jobs to view executions across the platform, including their user, status, and progress.',
            firstTitle: 'Combine search and filters',
            firstBody:
                'Search by user, process, identifier, status, or message. Use the user and status filters, sort columns, and choose which ones to display with the Columns button.',
            secondTitle: 'Go from a user to their executions',
            secondBody:
                'In All Users, choose View jobs to open an already filtered list. You can change the user or reset the filters to return to the full view.',
            thirdTitle: 'Open and manage the details',
            thirdBody:
                'Open an execution to review its status, messages, submitted data, and results. As an admin, you can also edit names and notes, download outputs, and reuse inputs from other users’ jobs. The Disk usage button shows local files and their sizes.',
            tip: 'My Jobs collects your own executions; All Jobs also includes those started by other users.',
        },
        adminDiagnostics: {
            label: 'Diagnostics and cleanup',
            title: 'Inspect technical details and clean up jobs',
            description:
                'Job details include additional information for admins to inspect submitted data and investigate problems.',
            firstTitle: 'Inspect the technical data',
            firstBody:
                'Expand Submitted data to inspect the request JSON, when available. Chart results let you open the original JSON, and maps show warnings about layer preparation. Look for the Admins only shield to recognize restricted content. Select the badge next to a section or on a button to learn more.',
            secondTitle: 'Check errors and result collection',
            secondBody:
                'Review the execution status and available messages. If output collection failed, use Retry when available to attempt collecting the results again.',
            thirdTitle: 'Delete one or more executions',
            thirdBody:
                'Use Delete in a job’s details, or select several rows in All Jobs and choose Delete selected. The confirmation for a single job also shows the local file space that will be freed, including saved inputs. Review the affected jobs before confirming: removal from the platform cannot be undone.',
            tip: 'Disk usage shows the size and number of local files, including saved inputs. Expand folders to explore them. While the dialog is open, it updates when processing ends and results become available. Some jobs store results only in the database: the dialog explains this and shows no local files. Database storage is excluded from the total and the estimate of space to be freed; deleting the job also removes its database records. Before deleting an execution, download any outputs you want to keep.',
        },
    },
    toast: {
        close: 'Close notification',
        defaultError: 'The request could not be completed.',
        defaultInfo: 'New information is available.',
        defaultSuccess: 'The change has been saved.',
        defaultWarning: 'Review this before continuing.',
        notifications: 'Notifications',
    },
    auth: {
        accountDeactivated: {
            description: 'You cannot sign in with this account.',
            noticeDescription:
                'Contact an administrator and ask them to reactivate your account before trying again.',
            noticeTitle: 'Reactivation required',
            returnToLogin: 'Back to sign in',
            title: 'Account deactivated',
        },
        accountNotice: 'Account notice',
        alreadyHaveAccount: 'Already have an account?',
        codeSent: 'Code sent',
        confirmPassword: {
            description:
                'This is a secure area of the application. Please confirm your password before continuing.',
            passkeyLabel: 'Confirm with passkey',
            passkeyLoading: 'Confirming...',
            passwordSeparator: 'Or confirm with password',
            submit: 'Confirm password',
            title: 'Confirm password',
        },
        createAccount: 'Create account',
        emailAddress: 'Email address',
        forgotPassword: {
            description: 'Enter your email to receive a password reset link',
            returnTo: 'Or, return to',
            resetLinkSent: 'Reset link sent',
            submit: 'Email password reset link',
            title: 'Forgot password',
        },
        forgotYourPassword: 'Forgot your password?',
        fullName: 'Full name',
        platformDescription: 'Models, data and analysis for the geosciences.',
        login: {
            description: 'Sign in to run analyses and return to your results.',
            divider: 'Or',
            providerButton: 'Continue with {provider}',
            socialLabel: 'Access or register with {provider}',
            submit: 'Log in',
            title: 'Access or register',
        },
        loginLink: 'log in',
        newPassword: 'New password',
        noAccount: "Don't have an account?",
        password: 'Password',
        hidePassword: 'Hide password',
        showPassword: 'Show password',
        register: {
            description: 'Enter your details below to create your account',
            title: 'Create an account',
        },
        rememberMe: 'Remember me',
        resetPassword: {
            description: 'Please enter your new password below',
            submit: 'Reset password',
            title: 'Reset password',
        },
        sendCode: 'Send code',
        sendNewCode: 'Send new code',
        signUp: 'Sign up',
        socialEmail: {
            description: 'Enter the email address to link with this account',
            title: 'Verify your email',
        },
        verifyCode: {
            codeLabel: 'Verification code',
            description: 'Enter the code from the verification message',
            submit: 'Verify code',
            title: 'Check your email',
        },
    },
    admin: {
        actionUnavailable: 'Action unavailable',
        activate: 'Activate',
        activateTitle: 'Activate this user?',
        activateUser: 'Activate user',
        administration: 'Administration',
        allJobs: 'All Jobs',
        allRoles: 'All roles',
        allUsers: 'All Users',
        confirmEmail: 'Confirm email',
        copyUserEmail: 'Copy email',
        createUser: 'Create user',
        createUserDescription: 'Create an account and assign its role.',
        bulkDeactivate: 'Deactivate selected',
        bulkDeactivateConfirm: 'Deactivate selected',
        bulkDeactivateDescription:
            'The selected users will immediately lose access to the application.',
        bulkDeactivateTitle: 'Deactivate selected users?',
        bulkRestore: 'Restore selected',
        bulkRestoreConfirm: 'Restore selected',
        bulkRestoreDescription:
            'The selected users will regain access to the application.',
        bulkRestoreTitle: 'Restore selected users?',
        selectedUsers: '{count} users selected',
        deactivate: 'Deactivate',
        deactivateTitle: 'Deactivate this user?',
        deactivateUser: 'Deactivate user',
        editUserDetails: 'Edit user details',
        forceDelete: 'Delete',
        forceDeleteConfirm: 'Permanently delete',
        forceDeleteDescription:
            'This operation will permanently delete the user and all related data.',
        forceDeleteEmailCopied: 'User email copied',
        forceDeleteEmailCopyError: 'Unable to copy the user email',
        forceDeleteEmailCopyUnavailable: 'Clipboard access is not available.',
        forceDeleteEmailMismatch: 'Type the user email exactly to continue.',
        forceDeleteJobsCount: '{count} jobs will be deleted.',
        forceDeleteTitle: 'Permanently delete this user?',
        forceDeleteTypedEmail: 'Type the email to confirm',
        forceDeleteUnavailable:
            'You cannot permanently delete your own account.',
        forceDeleteWarningDescription:
            'This removes the user, all jobs, results, sessions, social accounts, passkeys, and local avatar. This cannot be undone.',
        forceDeleteWarningTitle: 'Irreversible operation',
        emailAlreadyUsed:
            'Email already used: saving is blocked by the unique email rule.',
        emailChanged:
            'Changing this email: new unlinked provider logins with the new verified email reconcile to this user, while logins still reporting the old email may match another account or create a separate one.',
        filterUsers: 'Filter {status} users',
        jobsByUser: 'Filter jobs by user',
        local: 'LOCAL',
        noUserJobsStarted: 'No jobs have been started by users.',
        noTrustedProviderEmail:
            'No trusted provider email: the user must confirm an address with OTP, then that normalized address is matched or created.',
        providerEmail:
            'Verified provider email: if no provider link exists yet, the normalized email is matched to an existing user; otherwise a new social-only user is created.',
        providerLinked:
            'Provider identity already linked: future sign-ins keep using this user, even if the account email changes.',
        restore: 'RESTORE',
        roleAdmin: 'Admin',
        roleFilter: 'Role filter',
        searchJobsPlaceholder:
            'Search user, process, job ID, status or message...',
        searchUsers: 'Search users',
        searchUsersPlaceholder: 'Search name, email, social, role or status...',
        shownJobs: '{shown} of {total} jobs shown',
        shownUsers: '{shown} of {total} users shown',
        socialReconciliation: 'How social sign-in reconciliation works',
        statusActive: 'ACTIVE',
        statusInactive: 'INACTIVE',
        statusRestoreDescription:
            'This user will regain access to the application.',
        statusDeactivateDescription:
            'This user will immediately lose access to the application.',
        registeredWith: 'Registered with',
        userSelfStatusUnavailable:
            'You cannot change the status of your own account.',
        userJobs: 'Jobs',
        firstAccess: 'First access',
        usersNoMatch: 'No users match the current filters.',
        viewUserJobs: 'View jobs',
    },
    welcome: {
        deployNow: 'Deploy now',
        descriptionLine1: 'Laravel has an incredibly rich ecosystem.',
        descriptionLine2: 'We suggest starting with the following.',
        documentation: 'Documentation',
        heading: "Let's get started",
        readDocumentation: 'Read the',
        title: 'Welcome',
        watchTutorials: 'Watch video tutorials at',
    },
    jobs: {
        actions: 'Actions',
        all: 'ALL',
        backToJobs: 'Back to Jobs',
        columns: 'Columns',
        bulkDelete: 'Delete selected',
        bulkDeleteConfirm: 'Delete selected',
        bulkDeleteDescription:
            'This action removes the selected jobs from the platform. It cannot be undone.',
        bulkDeleteTitle: 'Delete selected jobs?',
        selectedJobs: '{count} jobs selected',
        completed: 'Completed',
        created: 'Created',
        currentState: 'Current state and timeline.',
        delete: 'Delete',
        deleteConfirm: 'Delete',
        deleteDescription:
            'This action removes the job from the platform. It cannot be undone.',
        deleteTitle: 'Delete this job?',
        details: 'Details',
        editProcessName: 'Edit name',
        editProcessNameDescription:
            'Update the name shown in tables. Leave it empty to use the automatic name.',
        editNote: 'Edit note',
        editNoteDescription:
            'Update the job note. You can edit it while the job is still running.',
        failed: 'Failed',
        failureTitle: 'Process ended with an error',
        filterJobs: 'Filter {status} jobs',
        finished: 'Finished',
        first: 'First',
        inputs: 'Inputs',
        inputsDescription: 'Inputs submitted to the process.',
        submittedInputs: 'Submitted data',
        submittedInputsDescription:
            'Data used for this execution. Read-only view.',
        readOnly: 'Read only',
        inputNotProvided: 'Not provided',
        inputEmpty: 'No values',
        inputUnavailable: 'Data unavailable',
        inputBinaryContent: 'Binary content. See the attached file.',
        inputReviewLegacy:
            'For this earlier request, the form is reconstructed from the data still available. The original labels and structure may no longer be recoverable.',
        inputReviewIncomplete:
            'Some submitted data is no longer available: {inputs}.',
        inputReviewEmpty: 'No input data is available for this request.',
        submittedFiles: 'Submitted files',
        documentTitle: 'Job {jobId}',
        jobId: 'Job ID',
        jobIdCopied: 'Job ID copied',
        jobIdCopyError: 'Unable to copy Job ID',
        jobIdCopyLabel: 'Copy job ID {jobId}',
        jobIdCopyUnavailable: 'Clipboard access is not available.',
        jobIdCopyTooltip: 'Click to copy this job ID.',
        jobSummary: 'Job Summary',
        last: 'Last',
        local: 'Local',
        localIdentifier: 'Local #{id}',
        localJobId: 'Local ID',
        message: 'Message',
        noJobMessage: 'No job message available.',
        remoteJobMissing: 'The remote job is no longer available.',
        noJobsMatch: 'No jobs match the current filters.',
        noJobsStarted: 'You have not started any jobs yet.',
        noNote: 'No note saved for this job.',
        noResultsDescription: 'The job has not produced stored outputs.',
        noResultsTitle: 'No results yet',
        note: 'Note',
        outputPendingDescription:
            'Outputs will be available when the job completes successfully.',
        outputPendingTitle: 'Job in progress',
        resultCollectionFailedDescription:
            'The job completed successfully, but not all outputs could be collected.',
        resultCollectionFailedTitle: 'Results unavailable',
        resultCollectionPendingDescription:
            'The job completed successfully. The application is collecting its outputs.',
        resultCollectionPendingTitle: 'Collecting results',
        noteDescription: 'Optional user note for this job.',
        noteLinkPrompt: 'Link URL',
        noteSaved: 'Note saved',
        noteToolbar: {
            blockquote: 'Quote',
            bold: 'Bold',
            bulletList: 'Bullet list',
            codeBlock: 'Code block',
            italic: 'Italic',
            link: 'Link',
            orderedList: 'Numbered list',
            redo: 'Redo',
            undo: 'Undo',
        },
        noteUpdatedAt: 'Updated {date}',
        pageRows: '{count} / page',
        pagination: 'Page {page} of {pages}',
        pollingActive: 'Polling active: refreshing running jobs',
        pollingInactive: 'Polling inactive: no running jobs',
        pollingShowActive: 'Polling active: waiting for this job to finish',
        pollingShowInactive: 'Polling inactive: this job is finished',
        process: 'Process',
        processName: 'Process name',
        processNameDescription: 'Optional name used in details and tables.',
        processNamePlaceholder: 'e.g. North crater scenario',
        processRuns: 'Process runs',
        progress: 'Progress',
        request: 'Request',
        requestDescription: 'Submitted inputs and output preferences.',
        requestedOutputs: 'Requested Outputs',
        resetFilters: 'Reset filters',
        results: 'Results',
        remoteJobId: 'Remote ID',
        reuseInputs: 'Reuse inputs',
        storage: {
            title: 'Disk usage',
            adminDescription:
                'Available only to administrators: view local files and the space used by the job’s results and inputs.',
            description:
                'Local files for “{name}”, including saved results and inputs.',
            total: 'Total file size',
            fileCount: '{count} files',
            files: 'Job files',
            loading: 'Reading disk usage…',
            empty: 'This job has no files saved on disk yet.',
            databaseOnly:
                'Results are stored in the database: this job has no local files. Database storage is not included in the total.',
            databaseResults:
                'Some results are stored in the database. The total includes only local files, not database storage.',
            reclaimTitle: 'File space to be freed',
            reclaimDescription:
                'Includes results and inputs saved as files. The job’s data will also be removed from the database.',
            reclaimUnavailable:
                'The space to be freed could not be calculated.',
            errorTitle: 'Disk usage unavailable',
            errorDescription:
                'The job files could not be read. Close and reopen the dialog to try again.',
            updatedAt: 'Checked on {date}',
        },
        rowsPerPage: 'Rows per page',
        saveProcessName: 'Save name',
        saveNote: 'Save note',
        searchAria: 'Search jobs',
        searchPlaceholder: 'Search process, job ID, status or message...',
        shown: '{shown} of {total} jobs shown',
        status: {
            accepted: 'ACCEPTED',
            failed: 'FAILED',
            remoteMissing: 'REMOTE MISSING',
            running: 'RUNNING',
            submissionFailed: 'SUBMISSION FAILED',
            submitting: 'SUBMITTING',
            successful: 'SUCCESSFUL',
        },
        startProcess: 'Start a process',
        submitted: 'Submitted',
        title: 'My Jobs',
        visibleColumns: 'Visible columns',
    },
    ogc: {
        required: 'Required',
        optional: 'Optional',
        addRow: 'Add row',
        arrayTableRow: 'Row {row}',
        arrayTableColumn: 'Column {column}',
        variant: 'Variant',
        arrayTableScrollHint: 'Scroll horizontally to view all columns.',
        async: 'Async',
        chartHideAll: 'Hide all series',
        chartShowAll: 'Show all series',
        chartValueAxis: 'Value',
        chartDomain: 'Domain',
        chartSeries: 'Series {number}',
        chartControls: 'Chart controls',
        chartZoomIn: 'Zoom in',
        chartZoomOut: 'Zoom out',
        chartResetView: 'Reset view',
        chartPan: 'Pan',
        chartExpand: 'Expand chart',
        chartCollapse: 'Collapse chart',
        chartDownloadImage: 'Download PNG',
        chartZoomHint:
            'Drag to zoom into an area. Use Ctrl + scroll or pinch to zoom; enable Pan to explore the chart.',
        chartPanHint:
            'Drag to move the view. Use Ctrl + scroll or pinch to zoom; disable Pan to zoom into an area.',
        chartZoomUnavailable:
            'Zoom controls are unavailable. Reload the page to try again.',
        checkInputs: 'Check the process inputs',
        checkProcessData: 'Check the process data',
        csvPreviewTruncated:
            'Preview limited to the first rows. Download the CSV for the full file.',
        defaultResponse: 'Default response',
        execute: 'Execute',
        execution: 'Execution',
        expectedOutputs: 'Expected outputs',
        expectedOutputsDescription:
            'The process will automatically produce these results.',
        fieldValid: 'Field is valid',
        file: 'File',
        geotiffDownload: 'GeoTIFF',
        image: 'Image',
        inline: 'Inline',
        inputs: 'Inputs',
        inputPrefillDescription:
            'Only inputs were copied. Name, note, and outputs keep the defaults for a new job.',
        inputPrefillSkipped:
            'Inputs not copied because they were redacted or are no longer available: {inputs}.',
        inputPrefillTitle: 'Inputs copied from “{source}”',
        showSupportReferences: 'Show support references',
        showSupportReferencesTooltip:
            'Shows the technical field names to share with support. Click a name in parentheses to copy it to the clipboard.',
        copySupportReference: 'Copy support reference {name}',
        supportReferenceCopied: 'Support reference copied',
        supportReferenceCopyError: 'Unable to copy the support reference',
        jobControls: 'Job controls',
        mapLayerHillshadeWarning:
            'The applied SLD style only defines hillshade: the DEM may appear as a dark or rectangular raster. The rendering depends on the supplied SLD, not the map.',
        mapLayerPreparing: 'Map preparing.',
        mapLayerUnavailable: 'Map unavailable.',
        mapLayerUnpublished: 'Map not published yet.',
        noDescription: 'No description provided.',
        noOutputsSelected: 'Automatic result selection',
        noOutputsSelectedDescription:
            'If you select no outputs, one result will be requested automatically in its default format.',
        notAdvertised: 'Not advertised',
        openProcess: 'Open process',
        outputModes: 'Output modes',
        outputCountMany: '{count} outputs',
        outputCountOne: '{count} output',
        outputFormat: 'Output format',
        outputs: 'Outputs',
        serviceExample: 'Suggested examples',
        clearFields: 'Clear fields',
        clearFieldsTitle: 'Clear the fields?',
        clearFieldsDescription:
            'The inputs will be cleared and any default input values restored.',
        chooseExample: 'Select an example',
        loadInputParameters: 'Load input parameters',
        serviceExampleDescription:
            'Choose an example, then load its parameters to replace the form inputs.',
        previewUnavailable: 'Preview unavailable.',
        previewUnavailableMedia: 'Preview unavailable for this media type.',
        copyRawPayload: 'Copy raw content',
        rawCopied: 'Raw content copied',
        rawCopyError: 'Unable to copy raw content',
        rawJson: 'Raw JSON',
        rawPayload: 'Raw content',
        processCountMany: '{count} processes',
        processCountOne: '{count} process',
        processPreparing: 'Process preparing',
        processPreparingDescription:
            'The process form will appear when the background warm-up finishes.',
        processPreparingTitle: 'Process description is being prepared',
        processesDescription:
            'Explore Geo-INQUIRE models. Pick a process and bring your next research idea to life.',
        processesTitle: 'Processes',
        reference: 'Reference',
        referenceUrl: 'Reference URL',
        recenterMap: 'Recenter map',
        mapTitle: 'Map',
        mapZoomIn: 'Zoom in',
        mapZoomOut: 'Zoom out',
        mapToggleAttribution: 'Toggle attribution',
        mapFeedback: 'Map feedback',
        mapContributors: 'OpenStreetMap contributors',
        removeRow: 'Remove row',
        serviceDescription: 'Service description',
        servicePreparingDescription:
            'The process list will appear when the background warm-up finishes.',
        servicePreparingTitle: 'Service catalog is being prepared',
        selectOutputsDescription:
            'Choose the outputs to request and, when available, the preferred format.',
        servicesLastUpdatedAt: 'Services last updated: {date}',
        sldDownload: 'SLD',
        someValuesNeedAttention:
            'Some values need attention before the process can run.',
        sync: 'Sync',
        transmissionReference: 'Reference',
        transmissionValue: 'Value',
        unexpectedFileExtension:
            '{file} does not have the expected extension ({extensions}). You can still submit it, but check that you chose the right file.',
        upload: 'Upload',
        validationAdditionalProperty: 'This property is not allowed.',
        validationExclusiveMaximum: 'The value must be less than {value}.',
        validationExclusiveMinimum: 'The value must be greater than {value}.',
        validationInteger: 'Enter an integer.',
        validationInvalid: 'Enter a valid value.',
        validationInvalidNumber: 'Enter a valid number.',
        validationInvalidUrl: 'Enter a valid URL.',
        validationItemPropertySum:
            'The sum of {property} must be less than {value}.',
        validationMaximum: 'The value must be less than or equal to {value}.',
        validationMaximumItems: 'Enter no more than {count} items.',
        validationMaximumLength: 'Enter no more than {count} characters.',
        validationMinimum:
            'The value must be greater than or equal to {value}.',
        validationMinimumItems: 'Enter at least {count} items.',
        validationMinimumLength: 'Enter at least {count} characters.',
        validationOption: 'Select one of the available options.',
        validationPattern: 'Use the requested format.',
        validationPatternExamples:
            'Use the requested format, for example 1273., .0400, or 1.00D8.',
        validationPatternExpression: 'Use the requested format: {pattern}',
        validationRequired: 'Please fill out this field.',
        validationUndeclaredInput: 'This input is not declared by the process.',
        value: 'Value',
    },
    settings: {
        appearance: {
            breadcrumb: 'Appearance settings',
            dark: 'Dark',
            description: 'Update the appearance settings for your account',
            languageDescription: 'Choose the interface language',
            languageTitle: 'Language',
            light: 'Light',
            nav: 'Appearance',
            system: 'System',
            themeTitle: 'Theme',
            title: 'Appearance settings',
        },
        deleteAccount: {
            confirmDescription:
                'Once your account is deleted, all of its resources and data will also be permanently deleted.',
            confirmTitle: 'Are you sure you want to delete your account?',
            description: 'Delete your account and all of its resources',
            sendCode: 'Send confirmation code',
            title: 'Delete account',
            warning: 'Warning',
            warningDescription:
                'Please proceed with caution, this cannot be undone.',
        },
        layout: {
            ariaLabel: 'Settings',
            description: 'Manage your profile and account settings',
            title: 'Settings',
        },
        passkeys: {
            add: 'Add passkey',
            added: 'Added {date}',
            description: 'Manage your passkeys for passwordless sign-in',
            emptyDescription: 'Add a passkey to sign in without a password',
            emptyTitle: 'No passkeys yet',
            lastUsed: 'Last used {date}',
            nameDescription: 'A name helps you identify this passkey later.',
            nameLabel: 'Passkey name',
            namePlaceholder: 'e.g., MacBook Pro, iPhone',
            notSupported: 'Passkeys are not supported in this browser.',
            cancelled: 'The passkey operation was cancelled.',
            alreadyRegistered:
                'This device is already registered as a passkey.',
            invalidDomain: 'Passkeys cannot be used on this domain.',
            unknownError: 'A passkey error occurred. Please try again.',
            networkError:
                'Unable to reach the server. Check your connection and try again.',
            requestFailed:
                'The passkey request failed (status {status}). Please try again.',
            deviceName: '{browser} on {os}',
            register: 'Register passkey',
            registering: 'Registering...',
            remove: 'Remove passkey',
            removeDescription:
                'Are you sure you want to remove the "{name}" passkey? You will no longer be able to use it to sign in.',
            removing: 'Removing...',
            signIn: 'Sign in with a passkey',
            signInLoading: 'Authenticating...',
            title: 'Passkeys',
            withEmail: 'Or continue with email',
        },
        profile: {
            avatarDescription:
                'Upload a custom image or use your linked provider avatar',
            avatarImage: 'Avatar image',
            avatarProgress: 'Avatar upload progress',
            avatarTitle: 'Avatar',
            breadcrumb: 'Profile settings',
            description: 'Update your name and email address',
            emailPlaceholder: 'Email address',
            removeAvatar: 'Remove avatar',
            saveAvatar: 'Save avatar',
            title: 'Profile settings',
            titleShort: 'Profile',
        },
        security: {
            breadcrumb: 'Security settings',
            codeSent: 'Code sent',
            confirmPassword: 'Confirm password',
            currentPassword: 'Current password',
            description:
                'Ensure your account is using a long, random password to stay secure',
            newPassword: 'New password',
            title: 'Security settings',
            updatePassword: 'Update password',
        },
    },
} as const satisfies MessageShape<typeof it>;

export const messages = {
    it,
    en,
} as const satisfies Record<Language, MessageShape<typeof it>>;

export type Messages = typeof it;
