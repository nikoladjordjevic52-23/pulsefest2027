const pocetak=new Date("July 10, 2027 18:00:00").getTime();
function odbrojavanje(){
    if(!document.getElementById("dani")) return;

    const razlika=pocetak-Date.now();

    document.getElementById("dani").textContent=Math.floor(razlika/(1000*60*60*24));
    document.getElementById("sati").textContent=Math.floor((razlika/(1000*60*60))%24);
    document.getElementById("minuti").textContent=Math.floor((razlika/1000/60)%60);
    document.getElementById("sekunde").textContent = Math.floor((razlika / 1000) % 60);
}
odbrojavanje();
 setInterval(odbrojavanje,1000);


const izvodjaci = [
    { ime: "Amelie Lens", zanr: "Techno", dan: "Petak", bina: "Main Stage", vreme: "23:30", slika: "img/izvodjac1.jpg" },
    { ime: "Buč Kesidi", zanr: "Indie Rock", dan: "Petak", bina: "Arena", vreme: "21:30", slika: "img/izvodjac2.jpg" },
    { ime: "Arctic Monkeys", zanr: "Alternative Rock", dan: "Subota", bina: "Main Stage", vreme: "22:00", slika: "img/izvodjac3.jpg" },
    { ime: "Solomun", zanr: "Melodic House", dan: "Subota", bina: "Pulse Zone", vreme: "01:00", slika: "img/izvodjac4.jpg" },
    { ime: "Dubioza Kolektiv", zanr: "Balkan Dub / Rock", dan: "Nedelja", bina: "Arena", vreme: "22:00", slika: "img/izvodjac5.jpg" },
    { ime: "Boris Brejcha", zanr: "High-Tech Minimal", dan: "Nedelja", bina: "Main Stage", vreme: "00:30", slika: "img/izvodjac6.jpg" }
];

function prikaziIzvodjace(dan){
    const lista=document.getElementById("lista-izvodjaca");
    if(!lista) return;
    lista.innerHTML="";

    let izabraniIzvodjaci=izvodjaci;
    if(dan !=="svi"){
        izabraniIzvodjaci=izvodjaci.filter(function(izvodjac){
            return izvodjac.dan===dan;
        });
    }
    izabraniIzvodjaci.forEach(function (izvodjac) {
        const kolona = document.createElement("div");
        kolona.className = "col-md-6 col-lg-4";

        kolona.innerHTML = `
            <div class="kartica-izvodjac">
                <img src="${izvodjac.slika}" alt="${izvodjac.ime}" class="slika-izvodjac">
                <div class="p-3">
                    <p class="small ljubicasta fw-bold mb-1">${izvodjac.dan} • ${izvodjac.vreme} • ${izvodjac.bina}</p>
                    <h3 class="h5 fw-bold mb-1">${izvodjac.ime}</h3>
                    <p class="text-secondary small mb-0">${izvodjac.zanr}</p>
                </div>
            </div>
        `;

        lista.appendChild(kolona);
    });
}
prikaziIzvodjace("svi");

function proveri(event){
    event.preventDefault();

    const ime=document.getElementById("ime")
    const email=document.getElementById("email")
    const tip=document.getElementById("tip")
    const uslov=document.getElementById("uslov")
    const preuzimanje=document.querySelector('input[name="preuzimanje"]:checked');

    const greskaIme = document.getElementById("greska-ime");
    const greskaEmail = document.getElementById("greska-email");
    const greskaTip = document.getElementById("greska-tip");
    const greskaUslov = document.getElementById("greska-uslov");
    const greskaPreuzimanje=document.getElementById("greska-preuzimanje")

    const poruka=document.getElementById("poruka");

    const regexIme=/^[A-ZČĆŽŠĐ][a-zčćžšđ]+(\s[A-ZČĆŽŠĐ][a-zčćžšđ]+)+$/;
    const regexEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let ispravno=true;

    if(!regexIme.test(ime.value.trim())){
        ime.classList.add("is-invalid");
        ime.classList.remove("is-valid");
        greskaIme.textContent="Unesite ime i prezime pocetnim velikim slovom!";
        ispravno=false;
    }
    else{
        ime.classList.remove("is-invalid");
        ime.classList.add("is-valid");
        greskaIme.textContent="";
    }

    if(!regexEmail.test(email.value.trim())){
       email.classList.add("is-invalid");
       email.classList.remove("is-valid");
       greskaEmail.textContent="Unesite email u ispravnom formatu!";
       ispravno=false;
    }
    else{
        email.classList.remove("is-invalid");
        email.classList.add("is-valid");
        greskaEmail.textContent="";
    }
    if(tip.value===""){
        tip.classList.add("is-invalid");
       tip.classList.remove("is-valid");
       greskaTip.textContent="Niste izabrali tip ulaznice!";
       ispravno=false;
    }
    
    else{
         tip.classList.remove("is-invalid");
        tip.classList.add("is-valid");
        greskaTip.textContent="";
    }
    if(!preuzimanje){
        greskaPreuzimanje.textContent="Izaberite nacin preuzimanje ulaznice!";
        ispravno=false;
    }
    else{
        greskaPreuzimanje.textContent="";
    }
    if(!uslov.checked){
        uslov.classList.add("is-invalid");
        uslov.classList.remove("is-valid");
        greskaUslov.textContent = "Morate prihvatiti uslove kupovine!";
        ispravno = false;
    }
    else{
        uslov.classList.remove("is-invalid");
        uslov.classList.add("is-valid");
        greskaUslov.textContent = "";
    }
    if(!ispravno){
        poruka.textContent = "";
        return;
    }

    poruka.style.color="#008000";
    poruka.textContent="Uspesno ste rezervisali kartu, vidimo se!";
    document.getElementById("ulaznice-forma").reset();

    ime.classList.remove("is-valid");
    email.classList.remove("is-valid");
    tip.classList.remove("is-valid");
    uslov.classList.remove("is-valid");
}
document.getElementById("ime").addEventListener("blur", function(){
    const regexIme = /^[A-ZČĆŽŠĐ][a-zčćžšđ]+(\s[A-ZČĆŽŠĐ][a-zčćžšđ]+)+$/;
    const greskaIme = document.getElementById("greska-ime");
    if(!regexIme.test(this.value.trim())){
        this.classList.add("is-invalid");
        this.classList.remove("is-valid");
        greskaIme.textContent = "Unesite ime i prezime pocetnim velikim slovom!";
    } else {
        this.classList.remove("is-invalid");
        this.classList.add("is-valid");
        greskaIme.textContent = "";
    }
});

document.getElementById("email").addEventListener("blur", function(){
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const greskaEmail = document.getElementById("greska-email");
    if(!regexEmail.test(this.value.trim())){
        this.classList.add("is-invalid");
        this.classList.remove("is-valid");
        greskaEmail.textContent = "Unesite email u ispravnom formatu!";
    } else {
        this.classList.remove("is-invalid");
        this.classList.add("is-valid");
        greskaEmail.textContent = "";
    }
});

document.getElementById("tip").addEventListener("blur", function(){
    const greskaTip = document.getElementById("greska-tip");
    if(this.value === ""){
        this.classList.add("is-invalid");
        this.classList.remove("is-valid");
        greskaTip.textContent = "Niste izabrali tip ulaznice!";
    } else {
        this.classList.remove("is-invalid");
        this.classList.add("is-valid");
        greskaTip.textContent = "";
    }
});