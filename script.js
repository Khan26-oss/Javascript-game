const homepage = document.getElementById("homepage"); // hier haal ik homepage 

// Spelscherm opgehaald
const spelscherm = document.getElementById("speelscherm1");

// functie om tussen schermen te wisselen
function toonScherm(scherm) {
    homepage.hidden = true;
    spelscherm.hidden = true;
    scherm.hidden = false;
}
