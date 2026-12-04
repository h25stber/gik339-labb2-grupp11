/**
 * Labb 2 - Grupp 11
 * Huvudskript för att hämta DOM-element och förbereda för interaktion.
 */
//Uppgift 4 – Skapa variabler
// 1. för att hämta checkboxen (<input type="checkbox">)
// Använder getElementById eftersom ID:n är unika i DOM-tråden.
const checkboxElement = document.getElementById('divStyle');

// 2. Hämta alla textfält (<input type="text">) som en samling
// Använder getElementsByClassName för att hitta alla element med klassen 'textfield'.
// Detta returnerar en HTMLCollection.
const textFields = document.getElementsByClassName('textfield');

// 3. Hämta knappen (<button>)
// Använder querySelector med CSS-selektor (#removeBtn) för maximal flexibilitet.
const removeButton = document.querySelector('#removeBtn');

// 4. Hämta div-elementet (<div>)
// Använder querySelector för att få tag i det tomma div-elementet via dess ID.
const outputDiv = document.querySelector('#outputBox');

// Enkel kontroll i konsolen för att verifiera att skriptet laddas korrekt via defer
console.log("Script.js har lästs in och alla variabler har skapats.");

// Uppgift 5 – Skapa en fördefinierad funktion som eventlyssnare
function handleInput(e) {
    // Skriv ut avsändaren (target) till konsolen
    console.log("Avsändare:", e.target);
    console.log("ID:", e.target.id);
    console.log("Värde:", e.target.value);

    // Om avsändaren är fältet med id "content", skriv ut dess värde till div-elementet
    if (e.target.id === 'content') {
        outputDiv.innerHTML = e.target.value;
    }
}

