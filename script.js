function toonScherm(scherm){  // function om tussen homepage en spelscherm te wisselen

    const homepage = document.getElementById("homepage"); //Homepage ophalen uit de html.
    const spelscherm = document.getElementById("spelscherm");  // spelscherm ophalen uit de html.

    // Beide schermen eerst ontzichtbaar maken
    homepage.hidden = true;
    spelscherm.hidden = true;
    //// Het scherm dat we willen tonen zichtbaar maken
    scherm.hidden = false;
    
}

// We halen het formulier op en luisteren naar het moment waarop de gebruiker het formulier verstuurt.
document.getElementById("naamFormulier") .addEventListener("submit", function(event){

    //// Voorkomen dat de pagina opnieuw wordt geladen bij het versturen van het formulier.
   event.preventDefault(); 

    const naamInvoer = document.getElementById("naamInvoer");
    const naamFout = document.getElementById("naamFout");

    let naam = naamInvoer.value.trim();  // wij halen de ingevuld naam op en met trim verwijderen de spatie aan het begin en aan het van het naam.
    if(naam ===""){
        naamFout.hidden = false;
        return;
    }

    startSpel();
    
})

function startSpel(){
    alert("startSpel wordt uitgevoerd!");

    const spelscherm = document.getElementById("spelscherm");   //  spelscherm van uit de HTML opgehald, zodat het straks zichtbaar kunnen maken.
    toonScherm(spelscherm); // We laten het spelscherm zien.
    maakGaten();
}

function maakGaten(){
    const speelveld = document.getElementById("speelveld");

    // hier maak ik 9 gaten voor de mollen
    for(let i = 0; i < 9; i++){
        const gat = document.createElement("div");
        gat.classList.add("gat");

        speelveld.appendChild(gat);
    }
}