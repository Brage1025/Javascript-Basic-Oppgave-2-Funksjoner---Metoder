/******************************************************************************
Funksjoner og metoder oppgave

Les oppgaveteksten NØYE. Vis noen eksempler i koden din som tester
funksjonene og metodene dine. Bruk en variasjon av pilfunksjoner (arrow functions)
og funksjoner laget med nøkkelordet `function`.

Legg til kommentarer i koden din som kort forklarer hva den gjør.

******************************************************************************/

/******************************************************************************
1.

Lag følgende funksjon:

Funksjonen skal ta inn et tall som parameter og returnere
"Oddetall" hvis tallet er et oddetall og "Partall" hvis tallet er et partall.
(PS: Funksjonen skal bruke return, du skal ikke bruke console log inni
funksjonen)

******************************************************************************/

// Skriv koden for oppgave 1 her

function numberCheck(number) {
  if (number % 2 === 0) {
    // ser etter partall
    return "Partall";
    // vist ikkje er det eit partal
  } else {
    return "Oddetall";
  }
}

//Ser om tallet 15 er eit partall eller oddetall ved bruk av koden over
console.log(numberCheck(15));
//Ser om eit anna tall (6) er eit partall eller oddetall
console.log(numberCheck(6));
/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter og returnere stringen
i STORE BOKSTAVER med et utropstegn på slutten.

Eksempel: "Dette er kult" skal returnere "DETTE ER KULT!"

******************************************************************************/

const textUppies = (text) => text.toUpperCase();
// const som gjer text om til store bokstaver ved hjelp arrow function til den innebygde metoden: "toUpperCase()"
console.log(textUppies("If it works, don't fix it") + "!");
// Gir tester om teksten "If it works, don't fix it" blir til "IF IT WORKS, DON'T FIX IT!" separerte "!" siden oppgaven eksplisitt nevnte att det skulle være et utropstegn på slutten

/******************************************************************************
3.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere:

 - Et navn (string)
 - En time på døgnet (nummer)

Funksjonen skal returnere:
"Ugyldig tid" hvis timeverdien er mindre enn 0.
"God natt (mottatt navn)" hvis timeverdien er mellom 0 og 5.
"God morgen (mottatt navn)" hvis timeverdien er mellom 6 og 11.
"God dag (mottatt navn)" hvis timeverdien er mellom 12 og 17.
"God kveld (mottatt navn)" hvis timeverdien er mellom 18 og 23.
"Ugyldig tid" hvis timeverdien er større enn 23.

Hvis ingen timeverdi mottas, skal funksjonen returnere en feilmelding.

******************************************************************************/

// Skriv koden for oppgave 3 her

function greeting(navn, time) {
  // Sjekker om timeverdi mangler
  if (time === undefined) {
    return "Udefinert tidsverdi";
  }

  // Sjekker om timeverdi er ugyldig
  if (time < 0 || time > 23) {
    return "Ugyldig tid";
  }

  // Sjekker forskjellige intervall og returnerer korrekt verdi
  if (time >= 0 && time <= 5) {
    return "God natt " + navn;
  } else if (time >= 6 && time <= 11) {
    return "God morgen " + navn;
  } else if (time >= 12 && time <= 17) {
    return "God dag " + navn;
  } else if (time >= 18 && time <= 23) {
    return "God kveld " + navn;
  }
}

// Tester om verdien (2) gir resultatet: "God natt Brage"
console.log(greeting("Brage", 2));
// Tester om verdien (7) gir resultatet: "God morgen Brage"
console.log(greeting("Brage", 7));
// Tester om verdien (15) gir resultatet: "God dag Brage"
console.log(greeting("Brage", 15));
// Tester om verdien (20) gir resultatet: "God kveld Brage"
console.log(greeting("Brage", 20));
// Tester om verdien (-69) som er mindre enn 0 gir resultatet: "Ugyldig tid"
console.log(greeting("Brage", -69));
// Tester om verdien (148) som er større enn 23 gir resultatet: "Ugyldig tid"
console.log(greeting("Brage", 148));
// Tester om ingen verdi gir resultatet: "Udefinert tidsverdi"
console.log(greeting("Brage"));

/******************************************************************************
4.

Lag følgende funksjon:

Funksjonen skal ta inn en array som parameter og returnere arrayen
med første og siste indeks fjernet.

Eksempel 1: ["Rød", "Grønn", "Blå", "Gul"] skal returnere ["Grønn", "Blå"].

Eksempel 2: ["En", "To", "Tre", "Fire", "Fem", "Seks"] skal returnere
["To", "Tre", "Fire", "Fem"].

******************************************************************************/

// Skriv koden for oppgave 4 her

function tolkienPicker(array) {
  const books = [
    "The Hobbit",
    "The Fellowship of the Ring",
    "The Two Towers",
    "The Return of the King",
  ];
  return books.slice(1, 3);
}
// Funksjon med eit array av J.R.R. Tolkien bøker som så returnerer berre dei to i mitten av arrayet.

console.log(tolkienPicker());
// Returnerer verdier

/******************************************************************************
5.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter.

Bruk stringmetoder på stringen for å gjøre følgende:
 - Erstatt ordet "vanskelig" med "gøy".
 - Fjern mellomrom fra starten og slutten av stringen.

Returner deretter den oppdaterte stringen.

Eksempel 1: "  Javascript er vanskelig   " skal returnere "Javascript er gøy".
Eksempel 2: " Det er vanskelig å bruke metoder " skal returnere "Det er gøy å bruke metoder".
Eksempel 3: "   vanskelig        " skal returnere "gøy".

******************************************************************************/

// Skriv koden for oppgave 5 her

function noFun(funString) {
  return funString.replace("vanskelig", "gøy").trim();
}
console.log(noFun("  Javascript er vanskelig   "));
console.log(noFun(" Det er vanskelig å bruke metoder "));
console.log(noFun("   vanskelig        "));

/******************************************************************************
6.

Fullfør følgende steg for å manipulere "items"-arrayet. Hvert steg skal
fullføres ved å bruke passende array-metoder.

*******************************************************************************/

const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

/*******************************************************************************
Steg 1: Fjern det første elementet ("Bok") fra arrayen ved hjelp av riktig metode.

Steg 2: Finn og erstatt "Viskelær" med "Linjal" i arrayen.

Steg 3: Bruk splice-metoden til å fjerne både "Penn" og "Notatbok", og legg til "Markeringspenn" i deres plass.

Steg 4: Kombiner alle elementene i arrayen til en enkelt string ved å bruke " | " som separator.

Ekstra utfordring: Lag et nytt array som kun inkluderer elementer som inneholder bokstaven "e".

******************************************************************************/

// Skriv koden for oppgave 6 her

// Bruker const-en i oppgave teksten:

// Steg 1
items.shift();
console.log(items);

// Steg 2
items.splice(2, 1, "Linjal");
console.log(items);

// Steg 3
items.splice(0, 2, "Markeringspenn");
console.log(items);

// Steg 4
console.log(items.join(" | "));

/******************************************************************************
7.

EKSTRA UTFORDRING #1:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere, en array og en string.

Sjekk om arrayen inneholder stringen. Hvis den gjør det, fjern elementet
fra arrayet og returner den oppdaterte arrayen.

Hvis arrayet ikke inneholder stringen, legg stringen til på slutten
av arrayet og returner det oppdaterte arrayet.

Eksempel 1: (["Rød", "Grønn"], "Blå") --> ["Rød", "Grønn", "Blå"]
Eksempel 2: (["Rød", "Grønn", "Blå"], "Grønn") --> ["Rød", "Blå"]
Eksempel 3: (["En", "To", "Tre"], "Fire") --> ["En", "To", "Tre", "Fire"]
Eksempel 4: (["En", "To", "Tre"], "To") --> ["En", "Tre"]

******************************************************************************/

// Skriv koden for oppgave 7 her

/******************************************************************************
8.

EKSTRA UTFORDRING #2:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn ett parameter.

Hvis parameteret er en string:
Returner stringen med "😎" lagt til i starten og slutten.

Hvis parameteret er et tall:
Doble verdien, konverter den til en string, og returner den med "😎" lagt til i
starten og slutten.

Hvis parameteret er en boolean:
Returner "😎Ja😎" hvis parameteret er true, eller "😎Slapp av😎" hvis parameteret er false.

Hvis parameteret er en annen datatype:
Returner "😎Kun primitive verdier😎".

******************************************************************************/

// Skriv koden for oppgave 8 her
