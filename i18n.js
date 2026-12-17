// Language switch EN / DE / IT.
// The HTML is written in English. Every English text below is looked up and
// replaced with its German or Italian version. To add a new text: copy the
// English exactly as it appears on the page and add the translations.
(function () {
  var T = {
    // nav + footer
    'Art Chiasma': { de: 'Art Chiasma', it: 'Art Chiasma' },
    'Art & Dance': { de: 'Art & Dance', it: 'Art & Dance' },
    'Space': { de: 'Space', it: 'Space' },
    'Paintings': { de: 'Bilder', it: 'Dipinti' },
    'Contact': { de: 'Kontakt', it: 'Contatti' },
    'Munich · 2026': { de: 'München · 2026', it: 'Monaco di Baviera · 2026' },

    // home: VHS dance classes
    'Dance Classes at the VHS': { de: 'Tanzkurse an der VHS', it: 'Corsi di danza alla VHS' },
    'from March 2027': { de: 'ab März 2027', it: 'da marzo 2027' },
    'Register →': { de: 'Anmeldung →', it: 'Iscrizione →' },
    'Register at the VHS →': { de: 'Zur Anmeldung bei der VHS →', it: 'Iscriviti alla VHS →' },
    'From March 2027 I teach two weekly dance classes at the VHS im Norden des Landkreises München, north of Munich: a hip-hop, house and Afro class in Garching and a commercial dance class with jazz influences in Ismaning. Both classes are for dancers with intermediate to advanced level who already have dance experience and want to build on it.': {
      de: 'Ab März 2027 unterrichte ich zwei wöchentliche Tanzkurse an der VHS im Norden des Landkreises München: einen Hip-Hop-Kurs mit House und Afro in Garching und einen Commercial-Dance-Kurs mit Jazz-Einflüssen in Ismaning. Die beiden Tanzkurse sind keine Anfängerkurse: Sie richten sich an Teilnehmende mit mittlerem bis fortgeschrittenem Niveau, die schon Tanzerfahrung mitbringen und darauf aufbauen möchten.',
      it: 'Da marzo 2027 insegno due corsi settimanali di danza alla VHS im Norden des Landkreises München, a nord di Monaco: un corso di hip-hop, house e afro a Garching e un corso di commercial dance con influenze jazz a Ismaning. Entrambi i corsi sono pensati per chi ha un livello intermedio o avanzato, ha già esperienza di danza e vuole crescere ancora.'
    },
    'From March 2027 · Garching · Tuesdays, 4:45–5:45 pm': { de: 'Ab März 2027 · Garching · dienstags, 16:45–17:45 Uhr', it: 'Da marzo 2027 · Garching · martedì, 16:45–17:45' },
    'From March 2027 · Ismaning · Fridays, 4:30–5:30 pm': { de: 'Ab März 2027 · Ismaning · freitags, 16:30–17:30 Uhr', it: 'Da marzo 2027 · Ismaning · venerdì, 16:30–17:30' },
    'Been dancing for a while and want more than the basics? Here we mix hip-hop grooves with house footwork and Afro. After the warm-up we work on technique, musicality and groove, and put it all together in a challenging choreography to current tracks. Less talking, more dancing!': {
      de: 'Du tanzt schon eine Weile und willst mehr als Grundschritte? Hier mischen wir Hip-Hop-Grooves mit House-Footwork und Afro. Nach dem Warm-up arbeiten wir an Technik, Musicality und Groove und setzen alles in einer anspruchsvollen Choreo zu aktuellen Tracks um. Wenig reden, viel tanzen!',
      it: 'Balli già da un po’ e vuoi andare oltre i passi base? Qui mescoliamo groove hip-hop, footwork house e afro. Dopo il riscaldamento lavoriamo su tecnica, musicalità e groove, e mettiamo tutto insieme in una coreografia impegnativa su brani attuali. Poche parole, tanto ballo!'
    },
    'For teens from 16 and adults with dance experience: you have danced regularly for at least a year (e.g. hip-hop, jazz or commercial) and can remember step sequences well. Not a beginners’ class.': {
      de: 'Für Jugendliche ab 16 und Erwachsene mit Tanzerfahrung: Du hast mindestens ein Jahr regelmäßig getanzt (z. B. Hip-Hop, Jazz oder Commercial) und kannst dir Schrittfolgen gut merken. Kein Einsteigerkurs.',
      it: 'Per ragazzi dai 16 anni e adulti con esperienza di danza: hai ballato regolarmente per almeno un anno (ad es. hip-hop, jazz o commercial) e memorizzi facilmente le sequenze di passi. Non è un corso per principianti.'
    },
    'Lights on, music loud: commercial dance is the style of music videos and big shows. After the warm-up we train technique and expression and learn a choreography to current pop and R&B songs with influences from jazz, hip-hop and contemporary. At the end we perform it as if on stage, with no audience, just for us. The perfect start to the weekend!': {
      de: 'Licht an, Musik laut: Commercial Dance ist der Style aus Musikvideos und großen Shows. Nach dem Warm-up trainieren wir Technik und Ausdruck und lernen eine Choreo zu aktuellen Pop- und R&B-Songs mit Einflüssen aus Jazz, Hip-Hop und Contemporary. Zum Schluss performen wir die Choreo wie auf einer Bühne, ganz ohne Publikum, nur für uns. Der perfekte Start ins Wochenende!',
      it: 'Luci accese, musica alta: il commercial dance è lo stile dei video musicali e dei grandi show. Dopo il riscaldamento alleniamo tecnica ed espressività e impariamo una coreografia su brani pop e R&B attuali, con influenze jazz, hip-hop e contemporary. Alla fine la eseguiamo come su un palco, senza pubblico, solo per noi. L’inizio perfetto del weekend!'
    },
    'For teens from 16 and adults with dance experience: you have danced regularly for at least a year (e.g. jazz, hip-hop or contemporary) and can remember step sequences well. Not a beginners’ class.': {
      de: 'Für Jugendliche ab 16 und Erwachsene mit Tanzerfahrung: Du hast mindestens ein Jahr regelmäßig getanzt (z. B. Jazz, Hip-Hop oder Contemporary) und kannst dir Schrittfolgen gut merken. Kein Einsteigerkurs.',
      it: 'Per ragazzi dai 16 anni e adulti con esperienza di danza: hai ballato regolarmente per almeno un anno (ad es. jazz, hip-hop o contemporary) e memorizzi facilmente le sequenze di passi. Non è un corso per principianti.'
    },
    'Bring: light sneakers, socks, water and comfortable clothes.': {
      de: 'Mitbringen: leichte Sneaker, Socken, Wasser und bequeme Kleidung.',
      it: 'Da portare: sneaker leggere, calzini, acqua e abbigliamento comodo.'
    },
    // home
    'Chiara Laurenza · Dance Classes in Garching & Ismaning: Hip-Hop, House, Afro, Commercial Dance': { de: 'Chiara Laurenza · Tanzkurse in Garching & Ismaning: Hip-Hop, House, Afro, Commercial Dance', it: 'Chiara Laurenza · Corsi di danza a Garching e Ismaning: hip-hop, house, afro, commercial dance' },
    'Chiara Laurenza · Chiara Laurenza': { de: 'Chiara Laurenza', it: 'Chiara Laurenza' },
    'Dancer & Painter · Munich': { de: 'Tänzerin & Malerin · München', it: 'Danzatrice & Pittrice · Monaco' },
    'Dance.': { de: 'Tanzen.', it: 'Danza.' },
    'Feel.': { de: 'Fühlen.', it: 'Senti.' },
    'Paint.': { de: 'Malen.', it: 'Dipingi.' },
    'Scroll': { de: 'Scrollen', it: 'Scorri' },
    'We dance a feeling, pause to listen, and translate what the body holds into colour on canvas.': {
      de: 'Wir tanzen ein Gefühl, halten inne, um hinzuhören, und übersetzen, was der Körper in sich trägt, in Farbe auf Leinwand.',
      it: 'Danziamo un’emozione, ci fermiamo ad ascoltare e traduciamo ciò che il corpo custodisce in colore sulla tela.'
    },
    'See Workshops': { de: 'Workshops ansehen', it: 'Scopri i workshop' },
    'Book a Workshop': { de: 'Workshop buchen', it: 'Prenota un workshop' },
    'What I Offer': { de: 'Was ich anbiete', it: 'Cosa offro' },
    'Workshops · 01': { de: 'Workshops · 01', it: 'Workshop · 01' },
    'Art Chiasma Workshops': { de: 'Art Chiasma Workshops', it: 'Workshop Art Chiasma' },
    'Explore →': { de: 'Entdecken →', it: 'Scopri →' },
    'Paintings · 02': { de: 'Bilder · 02', it: 'Dipinti · 02' },
    'Originals & Commissions': { de: 'Originale & Auftragsarbeiten', it: 'Originali & Commissioni' },
    'Notes from the Studio': { de: 'Notizen aus dem Atelier', it: 'Appunti dallo studio' },
    'Read →': { de: 'Lesen →', it: 'Leggi →' },
    'Let’s create': { de: 'Lass uns gemeinsam', it: 'Creiamo' },
    'together.': { de: 'etwas schaffen.', it: 'insieme.' },
    'Questions about workshops, paintings or commissions? I would love to hear from you.': {
      de: 'Fragen zu Workshops, Bildern oder Auftragsarbeiten? Ich freue mich, von dir zu hören.',
      it: 'Domande su workshop, dipinti o commissioni? Sarò felice di sentirti.'
    },
    'Location': { de: 'Ort', it: 'Luogo' },
    'Munich, Bavaria, Germany': { de: 'München, Bayern, Deutschland', it: 'Monaco di Baviera, Germania' },
    'First Name': { de: 'Vorname', it: 'Nome' },
    'Last Name': { de: 'Nachname', it: 'Cognome' },
    'Topic': { de: 'Thema', it: 'Argomento' },
    'Painting · Buy or Commission': { de: 'Bild · kaufen oder beauftragen', it: 'Dipinto · acquisto o commissione' },
    'General Enquiry': { de: 'Allgemeine Anfrage', it: 'Richiesta generale' },
    'Message': { de: 'Nachricht', it: 'Messaggio' },
    'Tell me what you have in mind...': { de: 'Erzähl mir, was du vorhast …', it: 'Raccontami cosa hai in mente…' },
    'Send Message': { de: 'Nachricht senden', it: 'Invia messaggio' },
    'Message received. I will be in touch shortly.': { de: 'Nachricht erhalten. Ich melde mich bald.', it: 'Messaggio ricevuto. Ti risponderò presto.' },

    // booking popup
    'Close ×': { de: 'Schließen ×', it: 'Chiudi ×' },
    'Booking': { de: 'Buchung', it: 'Prenotazione' },
    'Book a Session': { de: 'Termin buchen', it: 'Prenota' },
    'Your name': { de: 'Dein Vorname', it: 'Il tuo nome' },
    'Your surname': { de: 'Dein Nachname', it: 'Il tuo cognome' },
    'Phone (optional)': { de: 'Telefon (optional)', it: 'Telefono (facoltativo)' },
    'Preferred Date': { de: 'Wunschtermin', it: 'Data preferita' },
    'Level': { de: 'Erfahrung', it: 'Livello' },
    'Beginner': { de: 'Anfänger:in', it: 'Principiante' },
    'Some Experience': { de: 'Etwas Erfahrung', it: 'Un po’ di esperienza' },
    'Intermediate': { de: 'Fortgeschritten', it: 'Intermedio' },
    'Advanced': { de: 'Sehr erfahren', it: 'Avanzato' },
    'Tell me about your goals...': { de: 'Was wünschst du dir? …', it: 'Raccontami cosa desideri…' },
    'Send Request': { de: 'Anfrage senden', it: 'Invia richiesta' },
    'Received. I will be in touch shortly.': { de: 'Erhalten. Ich melde mich bald.', it: 'Ricevuto. Ti risponderò presto.' },
    'Ask About a Painting': { de: 'Anfrage zu einem Bild', it: 'Informazioni su un dipinto' },
    'Taster Workshop': { de: 'Schnupper-Workshop', it: 'Workshop introduttivo' },
    'Four-Evening Series': { de: 'Serie an vier Abenden', it: 'Ciclo di quattro serate' },
    'Teams & Events': { de: 'Teams & Events', it: 'Team & Eventi' },
    'Commission a Piece': { de: 'Bild in Auftrag geben', it: 'Commissiona un’opera' },
    'Art': { de: 'Kunst', it: 'Arte' },

    // paintings page
    'Art · Chiara Laurenza': { de: 'Bilder · Chiara Laurenza', it: 'Dipinti · Chiara Laurenza' },
    'Discipline · 03': { de: 'Malerei', it: 'Pittura' },
    'Painting': { de: 'Malerei', it: 'Pittura' },
    'Original acrylic paintings, for sale and made on commission.': {
      de: 'Original-Acrylbilder, zum Kaufen und auf Auftrag.',
      it: 'Dipinti originali in acrilico, in vendita e su commissione.'
    },
    'Get in Touch': { de: 'Kontakt aufnehmen', it: 'Scrivimi' },
    'Order a custom painting for your home, studio, or as a considered, deeply personal gift. Each piece is unique and made by hand: on canvas, textile, or any surface you choose.': {
      de: 'Ein Bild nach deinen Wünschen, für dein Zuhause, dein Studio oder als besonders persönliches Geschenk. Jedes Stück ist ein handgemachtes Unikat: auf Leinwand, Stoff oder einer Fläche deiner Wahl.',
      it: 'Un dipinto su misura per la tua casa, il tuo studio o come regalo davvero personale. Ogni pezzo è unico e fatto a mano: su tela, tessuto o qualsiasi superficie tu scelga.'
    },
    'Custom': { de: 'Individuell', it: 'Su misura' },
    'Canvas': { de: 'Leinwand', it: 'Tela' },
    'Textiles': { de: 'Textilien', it: 'Tessuti' },
    'Request Commission': { de: 'Auftrag anfragen', it: 'Richiedi una commissione' },
    'Buy an Original': { de: 'Original kaufen', it: 'Acquista un originale' },
    'Acrylic paintings on canvas, each one unique. Ask for available works, sizes and prices.': {
      de: 'Acrylbilder auf Leinwand, jedes ein Unikat. Frag nach verfügbaren Werken, Größen und Preisen.',
      it: 'Dipinti in acrilico su tela, ognuno unico. Chiedi le opere disponibili, le misure e i prezzi.'
    },
    'Originals': { de: 'Originale', it: 'Originali' },
    'Acrylic': { de: 'Acryl', it: 'Acrilico' },
    'Oil on canvas': { de: 'Öl auf Leinwand', it: 'Olio su tela' },
    'Watercolour on paper': { de: 'Aquarell auf Papier', it: 'Acquerello su carta' },
    'Watercolour and pencil on cardboard': { de: 'Aquarell und Bleistift auf Karton', it: 'Acquerello e matita su cartone' },
    'Mixed media on canvas': { de: 'Mischtechnik auf Leinwand', it: 'Tecnica mista su tela' },
    'Ask About Works': { de: 'Nach Werken fragen', it: 'Chiedi delle opere' },
    'Surface & Medium': { de: 'Untergrund & Material', it: 'Superficie & Materiale' },
    'The Surface': { de: 'Der Untergrund', it: 'La superficie' },
    'Fabric becomes a living canvas. Painting on cloth brings colour into everyday objects, from clothing to home pieces. Each piece absorbs the paint differently, making every result one of a kind.': {
      de: 'Stoff wird zur lebendigen Leinwand. Malerei auf Textil bringt Farbe in Alltagsdinge, von Kleidung bis zu Wohnstücken. Jedes Stück nimmt die Farbe anders auf, deshalb ist jedes Ergebnis einzigartig.',
      it: 'Il tessuto diventa una tela viva. Dipingere sulla stoffa porta il colore negli oggetti di ogni giorno, dagli abiti alla casa. Ogni pezzo assorbe il colore in modo diverso, rendendo ogni risultato unico.'
    },
    'Candles': { de: 'Kerzen', it: 'Candele' },
    'The Object': { de: 'Das Objekt', it: 'L’oggetto' },
    'Painting directly onto candles transforms a simple object into something decorative and personal. Delicate brushwork, botanical motifs, and layered colour sit beautifully on wax surfaces.': {
      de: 'Direkt auf Kerzen gemalt, wird ein einfaches Objekt dekorativ und persönlich. Feine Pinselstriche, florale Motive und Farbschichten wirken wunderschön auf Wachs.',
      it: 'Dipingere direttamente sulle candele trasforma un oggetto semplice in qualcosa di decorativo e personale. Pennellate delicate, motivi botanici e strati di colore risaltano sulla cera.'
    },
    'The Classic': { de: 'Der Klassiker', it: 'Il classico' },
    'The canvas is where painting finds its full freedom: colour, composition, and gesture with no constraints. Sessions range from guided studies to open, expressive painting for all levels.': {
      de: 'Auf der Leinwand findet die Malerei ihre ganze Freiheit: Farbe, Komposition und Geste ohne Grenzen.',
      it: 'Sulla tela la pittura trova tutta la sua libertà: colore, composizione e gesto senza vincoli.'
    },

    // dance & art page
    'Art Chiasma · Chiara Laurenza': { de: 'Art Chiasma · Chiara Laurenza', it: 'Art Chiasma · Chiara Laurenza' },
    'Discipline · 04': { de: 'Workshops', it: 'Workshop' },
    'Dance': { de: 'Tanz', it: 'Danza' },
    'I take a concept into the body, dance it, pause, and translate what the body felt into colour. The painting is not a trace of the movement. It is a translation of the feeling.': {
      de: 'Ich nehme ein Konzept in den Körper, tanze es, halte inne und übersetze, was der Körper gefühlt hat, in Farbe. Das Bild ist keine Spur der Bewegung. Es ist eine Übersetzung des Gefühls.',
      it: 'Porto un concetto nel corpo, lo danzo, mi fermo e traduco in colore ciò che il corpo ha sentito. Il dipinto non è una traccia del movimento. È una traduzione dell’emozione.'
    },
    'Book Now': { de: 'Jetzt buchen', it: 'Prenota ora' },
    'The Process': { de: 'Der Ablauf', it: 'Il processo' },
    'Choose': { de: 'Wählen', it: 'Scegliere' },
    'Step 1': { de: 'Schritt 1', it: 'Passo 1' },
    'A concept to explore: a memory, a border, letting go.': { de: 'Ein Konzept zum Erforschen: eine Erinnerung, eine Grenze, das Loslassen.', it: 'Un concetto da esplorare: un ricordo, un confine, il lasciar andare.' },
    'Embody': { de: 'Verkörpern', it: 'Incarnare' },
    'Step 2': { de: 'Schritt 2', it: 'Passo 2' },
    'Dance the concept until the body knows it.': { de: 'Das Konzept tanzen, bis der Körper es kennt.', it: 'Danzare il concetto finché il corpo non lo conosce.' },
    'Pause': { de: 'Innehalten', it: 'Fermarsi' },
    'Step 3': { de: 'Schritt 3', it: 'Passo 3' },
    'Stay still and listen: weight, warmth, tension, space. What is left in the body?': { de: 'Still werden und hinhören: Gewicht, Wärme, Spannung, Raum. Was ist im Körper geblieben?', it: 'Restare immobili e ascoltare: peso, calore, tensione, spazio. Cosa è rimasto nel corpo?' },
    'Translate': { de: 'Übersetzen', it: 'Tradurre' },
    'Step 4': { de: 'Schritt 4', it: 'Passo 4' },
    'Colour, pressure, rhythm and density on canvas, chosen only after the dance, never before.': { de: 'Farbe, Druck, Rhythmus und Dichte auf der Leinwand, erst nach dem Tanz gewählt, nie vorher.', it: 'Colore, pressione, ritmo e densità sulla tela, scelti solo dopo la danza, mai prima.' },
    'Reflect': { de: 'Reflektieren', it: 'Riflettere' },
    'Step 5': { de: 'Schritt 5', it: 'Passo 5' },
    'What came through? What was lost on the way?': { de: 'Was ist angekommen? Was ist unterwegs verloren gegangen?', it: 'Cosa è arrivato? Cosa si è perso lungo la strada?' },
    'Series I–III': { de: 'Serie I–III', it: 'Serie I–III' },
    'What it was': { de: 'Was war', it: 'Ciò che era' },
    'Becoming': { de: 'Werden', it: 'Divenire' },
    'New Identity': { de: 'Neue Identität', it: 'Nuova identità' },
    'In progress, autumn 2026': { de: 'In Arbeit, Herbst 2026', it: 'In corso, autunno 2026' },
    'Three hours to meet the process: one concept, one dance, one canvas to take home. No dance or painting experience needed.': {
      de: 'Drei Stunden, um den Ablauf kennenzulernen: ein Konzept, ein Tanz, eine Leinwand zum Mitnehmen. Keine Tanz- oder Malerfahrung nötig.',
      it: 'Tre ore per conoscere il processo: un concetto, una danza, una tela da portare a casa. Non serve esperienza di danza o pittura.'
    },
    '3 Hours': { de: '3 Stunden', it: '3 ore' },
    'Beginners': { de: 'Einsteiger:innen', it: 'Principianti' },
    'Book Workshop': { de: 'Workshop buchen', it: 'Prenota il workshop' },
    'One concept per evening. Over four weeks you create a small series of your own paintings, grown from movement.': {
      de: 'Ein Konzept pro Abend. In vier Wochen entsteht eine kleine eigene Bilderserie, gewachsen aus Bewegung.',
      it: 'Un concetto per serata. In quattro settimane crei una piccola serie di dipinti tuoi, nati dal movimento.'
    },
    '4 Evenings': { de: '4 Abende', it: '4 serate' },
    'Small Group': { de: 'Kleine Gruppe', it: 'Piccolo gruppo' },
    'Book Series': { de: 'Serie buchen', it: 'Prenota il ciclo' },
    'Out of the head, into the body: a creative session for companies, schools and groups.': {
      de: 'Raus aus dem Kopf, rein in den Körper: eine kreative Session für Firmen, Schulen und Gruppen.',
      it: 'Fuori dalla testa, dentro il corpo: una sessione creativa per aziende, scuole e gruppi.'
    },
    'On Request': { de: 'Auf Anfrage', it: 'Su richiesta' },
    'Groups': { de: 'Gruppen', it: 'Gruppi' },
    'Enquire': { de: 'Anfragen', it: 'Richiedi informazioni' },

    // blog
    'Blog · Chiara Laurenza': { de: 'Blog · Chiara Laurenza', it: 'Blog · Chiara Laurenza' },
    'Journal': { de: 'Tagebuch', it: 'Diario' },
    'Notes from the studio: what I dance, what I paint, and what happens in between.': {
      de: 'Notizen aus dem Atelier: was ich tanze, was ich male und was dazwischen passiert.',
      it: 'Appunti dallo studio: cosa danzo, cosa dipingo e cosa succede nel mezzo.'
    },
    'Subscribe': { de: 'Abonnieren', it: 'Iscriviti' },
    'September 2026': { de: 'September 2026', it: 'Settembre 2026' },
    'New post,': { de: 'Neuer Beitrag,', it: 'Nuovo post,' },
    'straight to you.': { de: 'direkt zu dir.', it: 'direttamente a te.' },
    'One email each time I publish something new: new paintings, workshop dates, thoughts from the studio. No spam, unsubscribe anytime.': {
      de: 'Eine E-Mail, wann immer ich etwas Neues veröffentliche: neue Bilder, Workshop-Termine, Gedanken aus dem Atelier. Kein Spam, jederzeit abbestellbar.',
      it: 'Una email ogni volta che pubblico qualcosa di nuovo: nuovi dipinti, date dei workshop, pensieri dallo studio. Niente spam, disiscrizione in qualsiasi momento.'
    },
    'Email address': { de: 'E-Mail-Adresse', it: 'Indirizzo email' },
    'Pick what you care about and I will only email you about that: new classes, workshop dates, new paintings. No spam, unsubscribe anytime.': {
      de: 'Wähle, was dich interessiert, und ich schreibe dir nur dazu: neue Kurse, Workshop-Termine, neue Bilder. Kein Spam, jederzeit abbestellbar.',
      it: 'Scegli cosa ti interessa e ti scriverò solo di quello: nuovi corsi, date dei workshop, nuovi dipinti. Niente spam, disiscrizione in qualsiasi momento.'
    },
    'Tell me about': { de: 'Informiere mich über', it: 'Avvisami per' },
    'Commercial dance': { de: 'Commercial Dance', it: 'Commercial dance' },
    'Contemporary & jazz': { de: 'Contemporary & Jazz', it: 'Contemporanea & jazz' },
    'Hip hop': { de: 'Hip Hop', it: 'Hip hop' },
    'Aqua fit': { de: 'Aqua Fit', it: 'Acquagym' },
    'Painting workshops': { de: 'Mal-Workshops', it: 'Workshop di pittura' },
    'Art Chiasma workshops': { de: 'Art Chiasma Workshops', it: 'Workshop Art Chiasma' },
    'New paintings': { de: 'Neue Bilder', it: 'Nuovi dipinti' },
    'Notes from the studio': { de: 'Notizen aus dem Atelier', it: 'Appunti dallo studio' },
    'Everything': { de: 'Alles', it: 'Tutto' },
    'Please pick at least one topic.': { de: 'Bitte wähle mindestens ein Thema.', it: 'Scegli almeno un argomento.' },
    'You are subscribed. Thank you!': { de: 'Du bist angemeldet. Danke!', it: 'Iscrizione completata. Grazie!' },
    'Unsubscribe': { de: 'Abmelden', it: 'Disiscriviti' },
    'Unsubscribe · Chiara Laurenza': { de: 'Abmelden · Chiara Laurenza', it: 'Disiscriviti · Chiara Laurenza' },
    'Sorry to see you go. Choose what you no longer want to receive.': {
      de: 'Schade, dass du gehst. Wähle, was du nicht mehr bekommen möchtest.',
      it: 'Mi dispiace vederti andare. Scegli cosa non vuoi più ricevere.'
    },
    'Fewer emails,': { de: 'Weniger E-Mails,', it: 'Meno email,' },
    'your choice.': { de: 'deine Wahl.', it: 'a tua scelta.' },
    'You can stop only the notes from the studio and keep news about classes and paintings, or stop everything.': {
      de: 'Du kannst nur die Notizen aus dem Atelier abbestellen und Neuigkeiten zu Kursen und Bildern behalten, oder alles abbestellen.',
      it: 'Puoi smettere di ricevere solo gli appunti dallo studio e continuare a ricevere le novità su corsi e dipinti, oppure disiscriverti da tutto.'
    },
    'Stop sending me': { de: 'Nicht mehr senden', it: 'Non inviarmi più' },
    'All emails': { de: 'Alle E-Mails', it: 'Tutte le email' },
    'Done. You will not get these emails any more.': { de: 'Erledigt. Du bekommst diese E-Mails nicht mehr.', it: 'Fatto. Non riceverai più queste email.' },
    'Blog · September 2026': { de: 'Blog · September 2026', it: 'Blog · Settembre 2026' },
    'Handwritten in my journal.': { de: 'Handgeschrieben in meinem Tagebuch.', it: 'Scritto a mano nel mio diario.' },
    'Photo of page 1': { de: 'Foto von Seite 1', it: 'Foto della pagina 1' },
    'Workshops': { de: 'Workshops', it: 'Workshop' },
    'For Professionals': { de: 'Für Profis', it: 'Per professionisti' },
    'For dancers, painters and movement artists. Work with your own material, go deeper into the process, and take the method into your practice.': {
      de: 'Für Tänzer:innen, Maler:innen und Bewegungskünstler:innen. Arbeite mit deinem eigenen Material, geh tiefer in den Prozess und nimm die Methode in deine Praxis mit.',
      it: 'Per danzatori, pittori e artisti del movimento. Lavora con il tuo materiale, approfondisci il processo e porta il metodo nella tua pratica.'
    },
    'Dancers & Artists': { de: 'Tänzer:innen & Künstler:innen', it: 'Danzatori & Artisti' },
    'Intensive': { de: 'Intensiv', it: 'Intensivo' },
    'Small Groups': { de: 'Kleine Gruppen', it: 'Piccoli gruppi' },
    'For anyone who is curious. We move, pause and paint together in a small group. No dance or painting experience needed.': {
      de: 'Für alle, die neugierig sind. Wir bewegen uns, halten inne und malen gemeinsam in einer kleinen Gruppe. Keine Tanz- oder Malerfahrung nötig.',
      it: 'Per chiunque sia curioso. Ci muoviamo, ci fermiamo e dipingiamo insieme in un piccolo gruppo. Non serve esperienza di danza o pittura.'
    },
    'No Experience Needed': { de: 'Ohne Vorkenntnisse', it: 'Nessuna esperienza richiesta' },
    'Companies': { de: 'Firmen', it: 'Aziende' },
    'Out of the head, into the body: a creative session for teams, as a workshop or as part of an event.': {
      de: 'Raus aus dem Kopf, rein in den Körper: eine kreative Session für Teams, als Workshop oder als Teil eines Events.',
      it: 'Fuori dalla testa, dentro il corpo: una sessione creativa per team, come workshop o all’interno di un evento.'
    },
    'Teams': { de: 'Teams', it: 'Team' },
    'Art Chiasma · Small Groups': { de: 'Art Chiasma · Kleine Gruppen', it: 'Art Chiasma · Piccoli gruppi' },
    'Art Chiasma · For Professionals': { de: 'Art Chiasma · Für Profis', it: 'Art Chiasma · Per professionisti' },
    'Art Chiasma · Companies': { de: 'Art Chiasma · Firmen', it: 'Art Chiasma · Aziende' },
    'Dancer & Painter': { de: 'Tänzerin & Malerin', it: 'Danzatrice & Pittrice' },
    'Order a custom painting for your home, your studio, or as a personal gift. Each piece is unique and made by hand.': {
      de: 'Ein Bild nach deinen Wünschen, für dein Zuhause, dein Studio oder als persönliches Geschenk. Jedes Stück ist ein handgemachtes Unikat.',
      it: 'Un dipinto su misura per la tua casa, il tuo studio o come regalo personale. Ogni pezzo è unico e fatto a mano.'
    },
    'Events': { de: 'Termine', it: 'Eventi' },
    'Events · Chiara Laurenza': { de: 'Termine · Chiara Laurenza', it: 'Eventi · Chiara Laurenza' },
    'Classes, workshops and performances: where you can move and meet me next.': {
      de: 'Kurse, Workshops und Performances: wo du als Nächstes mit mir tanzen und mich treffen kannst.',
      it: 'Corsi, workshop e performance: dove puoi muoverti e incontrarmi la prossima volta.'
    },
    'Upcoming': { de: 'Demnächst', it: 'Prossimamente' },
    'All Events →': { de: 'Alle Termine →', it: 'Tutti gli eventi →' },
    'Register': { de: 'Anmelden', it: 'Iscriviti' },
    'Add to calendar': { de: 'In Kalender übernehmen', it: 'Aggiungi al calendario' },
    'No upcoming events right now. New dates are coming soon.': { de: 'Gerade keine Termine. Neue Daten folgen bald.', it: 'Nessun evento in programma. Nuove date in arrivo.' },
    'Events could not be loaded. Please try again later.': { de: 'Termine konnten nicht geladen werden. Bitte später erneut versuchen.', it: 'Impossibile caricare gli eventi. Riprova più tardi.' },
    'Paintings · Chiara Laurenza': { de: 'Bilder · Chiara Laurenza', it: 'Dipinti · Chiara Laurenza' },
    'Events · Chiara Laurenza': { de: 'Termine · Chiara Laurenza', it: 'Eventi · Chiara Laurenza' },
    'About': { de: 'Über mich', it: 'Chi sono' },
    'About · Chiara Laurenza': { de: 'Über mich · Chiara Laurenza', it: 'Chi sono · Chiara Laurenza' },
    'About · 03': { de: 'Über mich · 03', it: 'Chi sono · 03' },
    'Showreel, CV & Notes': { de: 'Showreel, Lebenslauf & Notizen', it: 'Showreel, CV & Note' },
    'Contemporary, jazz and hip hop dancer, painter and choreographer, based in Munich.': { de: 'Contemporary-, Jazz- und Hip-Hop-Tänzerin, Malerin und Choreografin in München.', it: 'Danzatrice contemporanea, jazz e hip hop, pittrice e coreografa a Monaco di Baviera.' },
    'Portrait coming soon': { de: 'Porträt folgt', it: 'Ritratto in arrivo' },
    'I am Chiara, a contemporary, jazz and hip hop dancer, and a painter. I completed the Basic Year at Iwanson, the International School of Contemporary Dance in Munich, training in contemporary dance, jazz and ballet, and I paint in acrylics.': { de: 'Ich bin Chiara, Tänzerin für Contemporary, Jazz und Hip Hop und Malerin. Ich habe das Basic Year an der Iwanson International School of Contemporary Dance in München abgeschlossen, mit Contemporary, Jazz und Ballett, und male mit Acryl.', it: 'Sono Chiara, danzatrice contemporanea, jazz e hip hop e pittrice. Ho completato il Basic Year alla Iwanson International School of Contemporary Dance di Monaco, formandomi in danza contemporanea, jazz e balletto, e dipingo con colori acrilici.' },
    'Basic Year, completed': { de: 'Basic Year, abgeschlossen', it: 'Basic Year, completato' },
    'Iwanson International School of Contemporary Dance, Munich': { de: 'Iwanson International School of Contemporary Dance, München', it: 'Iwanson International School of Contemporary Dance, Monaco' },
    'In Art Chiasma, movement comes first: we dance a feeling, pause, and let the body decide the colours on the canvas.': { de: 'In Art Chiasma kommt die Bewegung zuerst: Wir tanzen ein Gefühl, halten inne und lassen den Körper die Farben auf der Leinwand wählen.', it: 'In Art Chiasma il movimento viene prima: danziamo un’emozione, ci fermiamo e lasciamo che il corpo scelga i colori sulla tela.' },
    'Before dance became my path, I studied bioinformatics at TUM and LMU. It taught me to look closely at what happens inside a system. Today, that system is the body.': { de: 'Bevor der Tanz mein Weg wurde, habe ich Bioinformatik an der TUM und LMU studiert. Dort habe ich gelernt, genau hinzuschauen, was in einem System passiert. Heute ist dieses System der Körper.', it: 'Prima che la danza diventasse la mia strada, ho studiato bioinformatica alla TUM e alla LMU. Mi ha insegnato a guardare da vicino cosa succede dentro un sistema. Oggi quel sistema è il corpo.' },
    'Contemporary': { de: 'Contemporary', it: 'Contemporanea' },
    'Showreel': { de: 'Showreel', it: 'Showreel' },
    'Showreel coming soon': { de: 'Showreel folgt', it: 'Showreel in arrivo' },
    'Training & Education': { de: 'Ausbildung', it: 'Formazione' },
    'Intensive dance training in classical ballet, jazz, contemporary dance and somatic practice.': { de: 'Intensive Tanzausbildung in klassischem Ballett, Jazz, Contemporary und somatischer Praxis.', it: 'Formazione intensiva in danza classica, jazz, contemporanea e pratica somatica.' },
    'B.Sc. Bioinformatics': { de: 'B.Sc. Bioinformatik', it: 'Laurea in Bioinformatica' },
    'TUM & LMU Munich': { de: 'TUM & LMU München', it: 'TUM & LMU Monaco' },
    'Thesis at RostLab on protein language models.': { de: 'Abschlussarbeit am RostLab zu Protein-Sprachmodellen.', it: 'Tesi al RostLab sui modelli linguistici per proteine.' },
    'Choreography & Performance': { de: 'Choreografie & Performance', it: 'Coreografia & Performance' },
    'Performer, “Empathy”': { de: 'Tänzerin, „Empathy“', it: 'Interprete, „Empathy“' },
    'Choreography by Johannes Härtl · Open Stage Iwanson, IMAL, Gasteig HP8, Munich': { de: 'Choreografie von Johannes Härtl · Open Stage Iwanson, IMAL, Gasteig HP8, München', it: 'Coreografia di Johannes Härtl · Open Stage Iwanson, IMAL, Gasteig HP8, Monaco' },
    'Ten-minute group piece.': { de: 'Zehnminütiges Gruppenstück.', it: 'Pezzo di gruppo di dieci minuti.' },
    'Choreographer & performer, “The Chain”': { de: 'Choreografin & Tänzerin, „The Chain“', it: 'Coreografa e interprete, „The Chain“' },
    'Open Stage Iwanson, IMAL, Gasteig HP8, Munich': { de: 'Open Stage Iwanson, IMAL, Gasteig HP8, München', it: 'Open Stage Iwanson, IMAL, Gasteig HP8, Monaco' },
    'Original 90-second solo.': { de: 'Eigenes Solo, 90 Sekunden.', it: 'Assolo originale di 90 secondi.' },
    'The Chain · choreography and performance by Chiara Laurenza · Open Stage Iwanson, IMAL, Gasteig HP8 · June 2026': { de: 'The Chain · Choreografie und Tanz: Chiara Laurenza · Open Stage Iwanson, IMAL, Gasteig HP8 · Juni 2026', it: 'The Chain · coreografia e interpretazione di Chiara Laurenza · Open Stage Iwanson, IMAL, Gasteig HP8 · giugno 2026' },
    'Empathy · choreography by Johannes Härtl · Open Stage Iwanson, IMAL, Gasteig HP8 · June 2026': { de: 'Empathy · Choreografie von Johannes Härtl · Open Stage Iwanson, IMAL, Gasteig HP8 · Juni 2026', it: 'Empathy · coreografia di Johannes Härtl · Open Stage Iwanson, IMAL, Gasteig HP8 · giugno 2026' },
    'Choreographer, UEFA 2024 Side Event': { de: 'Choreografin, UEFA-2024-Side-Event', it: 'Coreografa, evento collaterale UEFA 2024' },
    'MoveMent, Olympiapark Munich': { de: 'MoveMent, Olympiapark München', it: 'MoveMent, Olympiapark Monaco' },
    'Hip-hop choreography for eight dancers and a solo, performed in the Olympiapark.': { de: 'Hip-Hop-Choreografie für acht Tänzer:innen und ein Solo, aufgeführt im Olympiapark.', it: 'Coreografia hip-hop per otto danzatori e un assolo, eseguita all’Olympiapark.' },
    'Workshop & performance, City Birthday': { de: 'Workshop & Aufführung, Stadtgeburtstag', it: 'Workshop & performance, compleanno della città' },
    'Wittelsbacher Platz, Munich': { de: 'Wittelsbacher Platz, München', it: 'Wittelsbacher Platz, Monaco' },
    'Workshop and a 90-second choreography with a youth group for a public performance.': { de: 'Workshop und eine 90-sekündige Choreografie mit einer Jugendgruppe für eine öffentliche Aufführung.', it: 'Workshop e una coreografia di 90 secondi con un gruppo di ragazzi per un’esibizione pubblica.' },
    'Choreographer, music video': { de: 'Choreografin, Musikvideo', it: 'Coreografa, videoclip' },
    'Choreography for the music video, coaching the performers through the shooting day.': { de: 'Choreografie für das Musikvideo und Begleitung der Darsteller:innen am Drehtag.', it: 'Coreografia per il videoclip e accompagnamento dei performer durante le riprese.' },
    'Teaching & Organisation': { de: 'Unterricht & Organisation', it: 'Insegnamento & Organizzazione' },
    'Festival assistant': { de: 'Festivalassistenz', it: 'Assistente di festival' },
    'Tanzwerkstatt Europa, Munich': { de: 'Tanzwerkstatt Europa, München', it: 'Tanzwerkstatt Europa, Monaco' },
    'Artist care and festival organisation.': { de: 'Künstler:innenbetreuung und Festivalorganisation.', it: 'Assistenza agli artisti e organizzazione del festival.' },
    'Dance teacher': { de: 'Tanzlehrerin', it: 'Insegnante di danza' },
    'Dance Station, Munich': { de: 'Dance Station, München', it: 'Dance Station, Monaco' },
    'K-pop and TikTok dance classes for teenagers, including a stage show.': { de: 'K-Pop- und TikTok-Dance-Kurse für Jugendliche, inklusive Bühnenshow.', it: 'Corsi di K-pop e TikTok dance per adolescenti, con spettacolo finale.' },
    'Co-organiser, Korean Day': { de: 'Mitorganisation, Korean Day', it: 'Co-organizzatrice, Korean Day' },
    'Kongresshalle, Munich': { de: 'Kongresshalle, München', it: 'Kongresshalle, Monaco' },
    'K-pop showcase day with over 400 guests; twelve young dancers presented their own solos.': { de: 'K-Pop-Showcase mit über 400 Gästen; zwölf junge Tänzer:innen zeigten eigene Solos.', it: 'Giornata showcase K-pop con oltre 400 ospiti; dodici giovani danzatori hanno presentato i loro assoli.' },
    'All posts →': { de: 'Alle Beiträge →', it: 'Tutti i post →' },
    'Questions': { de: 'Fragen', it: 'Domande' },
    'Do I need dance or painting experience?': { de: 'Brauche ich Tanz- oder Malerfahrung?', it: 'Serve esperienza di danza o di pittura?' },
    'No. The workshops are made for curious people, not for experts. We start gently, and there is no right or wrong movement or colour.': { de: 'Nein. Die Workshops sind für Neugierige gemacht, nicht für Expert:innen. Wir beginnen sanft, und es gibt keine richtige oder falsche Bewegung oder Farbe.', it: 'No. I workshop sono pensati per persone curiose, non per esperti. Iniziamo con calma, e non esiste un movimento o un colore giusto o sbagliato.' },
    'What should I wear and bring?': { de: 'Was soll ich anziehen und mitbringen?', it: 'Cosa devo indossare e portare?' },
    'Comfortable clothes you can move in and that may get a little paint on them. All painting materials are provided.': { de: 'Bequeme Kleidung, in der du dich bewegen kannst und die ein bisschen Farbe abbekommen darf. Alle Malmaterialien sind vorhanden.', it: 'Vestiti comodi in cui muoverti e che possono sporcarsi un po’ di colore. Tutti i materiali per dipingere sono forniti.' },
    'How much does a workshop cost?': { de: 'Was kostet ein Workshop?', it: 'Quanto costa un workshop?' },
    'Prices are listed with each date on the Events page. For companies and private groups, I make an individual offer.': { de: 'Die Preise stehen bei jedem Termin auf der Seite Termine. Für Firmen und private Gruppen mache ich ein individuelles Angebot.', it: 'I prezzi sono indicati per ogni data nella pagina Eventi. Per aziende e gruppi privati preparo un’offerta personalizzata.' },
    'Where do the workshops take place?': { de: 'Wo finden die Workshops statt?', it: 'Dove si svolgono i workshop?' },
    'In studios and partner cafés in Munich. The exact location is shown with each date.': { de: 'In Studios und Partner-Cafés in München. Der genaue Ort steht bei jedem Termin.', it: 'In studi e caffè partner a Monaco. Il luogo esatto è indicato per ogni data.' },
    'Do I have to show my dance or painting to others?': { de: 'Muss ich meinen Tanz oder mein Bild anderen zeigen?', it: 'Devo mostrare la mia danza o il mio dipinto agli altri?' },
    'Only if you want to. Nobody is watched or judged. At the end we sit together over tea or coffee, and you can share as much or as little as you like.': { de: 'Nur wenn du möchtest. Niemand wird beobachtet oder bewertet. Am Ende sitzen wir bei Tee oder Kaffee zusammen, und du teilst so viel oder so wenig, wie du magst.', it: 'Solo se lo desideri. Nessuno viene osservato o giudicato. Alla fine ci sediamo insieme con un tè o un caffè, e condividi quanto vuoi.' },
    'Can I take my painting home?': { de: 'Darf ich mein Bild mit nach Hause nehmen?', it: 'Posso portare a casa il mio dipinto?' },
    'Yes, your painting is yours to keep.': { de: 'Ja, dein Bild gehört dir.', it: 'Sì, il dipinto è tuo.' },
    'How big are the groups?': { de: 'Wie groß sind die Gruppen?', it: 'Quanto sono grandi i gruppi?' },
    'Small, so there is space for everyone to move and paint.': { de: 'Klein, damit alle genug Platz zum Bewegen und Malen haben.', it: 'Piccoli, così c’è spazio per tutti per muoversi e dipingere.' },
    'Which language are the workshops in?': { de: 'In welcher Sprache sind die Workshops?', it: 'In che lingua sono i workshop?' },
    'German, English or Italian, whatever the group needs.': { de: 'Deutsch, Englisch oder Italienisch, je nachdem, was die Gruppe braucht.', it: 'Tedesco, inglese o italiano, in base al gruppo.' },
    'Can I book a workshop for my team or a private group?': { de: 'Kann ich einen Workshop für mein Team oder eine private Gruppe buchen?', it: 'Posso prenotare un workshop per il mio team o un gruppo privato?' },
    'Yes. Write to me with your idea, the size of the group and a possible date, and I will send you an offer.': { de: 'Ja. Schreib mir deine Idee, die Gruppengröße und einen möglichen Termin, und ich schicke dir ein Angebot.', it: 'Sì. Scrivimi la tua idea, il numero di persone e una possibile data, e ti invierò un’offerta.' },
    'Didn’t find your answer?': { de: 'Keine Antwort gefunden?', it: 'Non hai trovato la risposta?' },
    'Ask me anything, anonymously. No name, no email needed. I read every question and add the answers here.': { de: 'Frag mich alles, anonym. Ohne Namen, ohne E-Mail. Ich lese jede Frage und ergänze die Antworten hier.', it: 'Chiedimi qualsiasi cosa, in modo anonimo. Nessun nome, nessuna email. Leggo ogni domanda e aggiungo le risposte qui.' },
    'Your question': { de: 'Deine Frage', it: 'La tua domanda' },
    'e.g. Can I come alone?': { de: 'z. B. Kann ich allein kommen?', it: 'es. Posso venire da sola/o?' },
    'Send Question': { de: 'Frage senden', it: 'Invia domanda' },
    'Thank you. Your question has been sent anonymously.': { de: 'Danke. Deine Frage wurde anonym gesendet.', it: 'Grazie. La tua domanda è stata inviata in forma anonima.' },
    'Read the FAQ': { de: 'Häufige Fragen lesen', it: 'Leggi le FAQ' },
    'Works': { de: 'Werke', it: 'Opere' },
    'Acrylic on canvas': { de: 'Acryl auf Leinwand', it: 'Acrilico su tela' },
    'All posts': { de: 'Alle Beiträge', it: 'Tutti i post' },
    'Sending…': { de: 'Wird gesendet …', it: 'Invio in corso…' },
    'Something went wrong. Please try again.': { de: 'Etwas ist schiefgelaufen. Bitte versuch es noch einmal.', it: 'Qualcosa è andato storto. Riprova.' }
  };

  var LANGS = ['en', 'de', 'it'];
  var originals = new WeakMap();
  var attrOriginals = new WeakMap();

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  function tr(en, lang) {
    if (lang === 'en') return en;
    var e = T[en];
    return (e && e[lang]) || en;
  }
  window.t = function (en) { return tr(en, currentLang()); };

  function currentLang() {
    return document.documentElement.getAttribute('data-lang') || 'en';
  }

  function apply(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang;

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        return (p === 'SCRIPT' || p === 'STYLE') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      if (!originals.has(node)) {
        var key = norm(node.nodeValue);
        if (!key || !T[key]) continue;
        originals.set(node, { key: key, raw: node.nodeValue });
      }
      var o = originals.get(node);
      node.nodeValue = lang === 'en' ? o.raw : o.raw.replace(/\S[\s\S]*\S|\S/, tr(o.key, lang));
    }

    document.querySelectorAll('[placeholder],[aria-label]').forEach(function (el) {
      if (!attrOriginals.has(el)) {
        attrOriginals.set(el, { placeholder: el.getAttribute('placeholder'), aria: el.getAttribute('aria-label') });
      }
      var a = attrOriginals.get(el);
      if (a.placeholder) el.setAttribute('placeholder', tr(a.placeholder, lang));
      if (a.aria) el.setAttribute('aria-label', tr(a.aria, lang));
    });

    if (!document.documentElement.hasAttribute('data-title-en')) {
      document.documentElement.setAttribute('data-title-en', norm(document.title));
    }
    document.title = tr(document.documentElement.getAttribute('data-title-en'), lang);

    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang);
    });
  }

  function saved() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }
  function save(lang) {
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  function initial() {
    var s = saved();
    if (LANGS.indexOf(s) >= 0) return s;
    var b = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return LANGS.indexOf(b) >= 0 ? b : 'en';
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.lang-switch button');
    if (!b) return;
    var lang = b.getAttribute('data-lang');
    save(lang);
    apply(lang);
  });

  function start() { apply(initial()); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
