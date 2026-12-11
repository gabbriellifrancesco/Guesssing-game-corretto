function mostraIstruzioni() {
    let p;
    p = document.getElementById("p-ist");
    p.classList.toggle("d-none");

    let i;
    i = document.getElementById("freccia");
    i.classList.toggle("bi-arrow-down-circle-fill");
    i.classList.toggle("bi-arrow-right-circle");


}
let random;
function gioca() {
    let div;
    div = document.getElementById("box-gioco");
    div.classList.toggle("d-none");
    random = Math.floor(Math.random() * 100);
    random = parseInt(random);
    console.log(random)

}
let numbers = [];
let conta=7;

function controlla() {
    // PRENDERE NUMERO INSERITO DA INPUT 
    let num;
    num = document.getElementById("numero").value;
    num = parseInt(num);
    let sugg;
    sugg=document.getElementById("suggerimenti");
    let numeri_tentati;
    numeri_tentati=document.getElementById("num-tent");
    let tentativi;
    tentativi=document.getElementById("tentativi");


    //INSERISCI ARRAY DEI NUMERI
    if (numbers.includes(num) == true) {
        alert("già presente");
    } else {
        numbers.push(num);



    }
    //VERIFICARE SE HO VINTO-->
    if(num==random){
        //-->GESTIRE BOX VERDE E TESTO
        youwin();
    }
    //CONTROLLARE SE È MAGGIORE O MINORE
    if(num>random){
        sugg.innerHTML="il numero che cerchi è minore";

    }else{
                sugg.innerHTML="il numero che cerchi è maggiore";

    }
    //STAMPA I NUMERI TENTATI
    numeri_tentati.innerHTML=numbers;
    //TENTATIVI DA SCALARE
    conta--;
    tentativi.innerHTML= conta;
    //SE TENTATIVI FINITI-->
    if(conta==0){
        //-->GESTIONE BOX ROSSO E TESTO
        youlose();
    }
    
}

function youwin(){
    //recupero div
    //lo mostra
    //cambia testo
    let div;
    div=document.getElementById("box-gioco");
    div.classList.remove("bg-white");
    div.classList.add("bg-success")

}
function youlose(){
    //recupero div
    //lo mostra
    //cambia testo
    let div;
    div=document.getElementById("box-gioco");
    div.classList.remove("bg-white");
    div.classList.add("bg-danger");

}