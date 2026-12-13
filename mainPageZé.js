let image = [
                [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,1,1,1,5,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,1,1,1,5,5,5,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,1,1,1,1,1,5,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,6,1,1,1,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,1,4,1,1,1,1,1,1,1,6,6,6,1,1,1,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,1,4,4,4,1,1,1,1,1,1,1,6,1,1,1,1,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,1,1,4,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,3,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,1,1,1,1,1,1,3,3,3,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,3,1,1,1,1,7,1,1,1,1,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,7,7,7,1,1,1,1,0,0,0,0,0,0],
                [0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,7,1,1,1,1,1,1,0,0,0,0,0],
                [0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0],
                [0,0,0,0,0,0,1,1,1,6,1,1,1,1,1,1,1,1,1,4,1,1,1,1,1,1,0,0,0,0,0,0],
                [0,0,0,0,0,1,1,1,6,6,6,1,1,1,1,1,1,1,4,4,4,1,1,1,1,1,1,0,0,0,0,0],
                [0,0,0,0,1,1,1,1,1,6,1,1,1,1,1,1,1,1,1,4,1,1,1,1,1,1,1,1,0,0,0,0],
                [0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],
                [0,0,1,1,1,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0],
                [0,1,1,1,3,3,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],
                [0,0,0,0,0,3,0,0,0,0,0,0,2,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0],
                [0,0,0,0,0,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,0,0]
            ]
let size = 10
function setup(){
    createCanvas(320,320).parent("tree")
    frameRate(1)
}
function draw(){
    for(let y = 0; y < image.length; y++){
        for(let x = 0; x < image[y].length; x++){
            if(image[y][x]==0){
                fill("rgb(224, 32, 32)")
            }
            if(image[y][x]==1){
                fill("rgb(32,177,76)")
            }
            if(image[y][x]==2){
                fill("rgb(156,90,60)")
            }
            if(image[y][x]==3){
                fill("rgb(237,28,36)")
                
            }
            if(image[y][x]==4){
                fill("rgb(255,126,0)")
                
            }
            if(image[y][x]==5){
                fill("rgb(255,194,14)")
                
            }
            if(image[y][x]==6){
                fill("rgb(0,183,239)")
                
            }
            if(image[y][x]==7){
                fill("rgb(111,49,255)")
                
            }
            rect(x*size,y*size,size,size)
            if(image [y][x]==3){
                image[y][x] = 4
            }
            else if(image [y][x]==4){
                image[y][x] = 5
            }
            else if(image [y][x]==5){
                image[y][x] = 6
            }
            else if(image [y][x]==6){
                image[y][x] = 7
            }
            else if(image [y][x]==7){
                image[y][x] = 3
            }
        }
    }
}

const target = document.getElementById("list")
const books = document.getElementById("booksButton")
const boardGames = document.getElementById("boardGamesButton")
const toys = document.getElementById("toysButton")
const others = document.getElementById("othersButton")

let booksIWant =["The Hobbit de J.R.R. Tolkiens (em Inglês de preferência)",  
                "Colorir por Números: Animais de Thomas Pavitte", 
                "Introdução à Economia em BD: Livro 1 de Grady Klein", 
                "O berço da Civilização de Peter Hollins e Nathan Mercer"]
let booksIWantLinks = ["https://www.fnac.pt/The-Hobbit-J-R-R-Tolkien/a371264?origin=google_pla_livro&gad_source=1&gad_campaignid=19550090093&gclid=Cj0KCQiArNTYBhCTARIsAFDons_PzRl4H95_FdFfe2SPNDbAi8ip5wYLAHxJMQ2WVKxQxc2EP5m2hlIaAp8lEALw_wcB",
                    "https://www.fnac.pt/Colorir-por-Numeros-Animais-Thomas-Pavitte/a980857",
                    "https://www.fnac.pt/Introducao-a-Economia-em-BD-Livro-1-Grady-Klein/a7252785?origin=google_pla_livro&gad_source=1&gad_campaignid=19550090093&gclid=Cj0KCQiArNTYBhCTARIsAFDons9qd1Hj598mRYhGRnsjsy4m5vBmpvGYYeuUCLNxjEvaybw8iiefyxMaAqTbEALw_wcB",
                    "https://www.amazon.es/dp/B0H9X3VKCH/ref=asc_df_B0H9X3VKCH?mcid=9c13738ae2d63f4f8b061617a348ad82&language=pt_PT&tag=ptgogshpadde-21&linkCode=df0&hvadid=718197110143&hvpos=&hvnetw=g&hvrand=3880538879312524226&hvpone=&hvptwo=&hvqmt=&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9207082&hvtargid=pla-2498105217316&hvcampaign=21836376953&psc=1&hvocijid=3880538879312524226-B0H9X3VKCH-&hvexpln=0&language=pt_PT"]

let boardGamesIWant = ["Small World of Warcraft","Carcassonne: Expansão Construtores e Comerciantes","Carcassonne: Expansão Mensageiros e Alcaides","Catan: Cidades e Cavaleiros"]
let boardGamesIWantLinks = ["https://www.fnac.pt/SMALL-WORLD-OF-WARCRAFT-Jogos-de-Sociedade-Jogo-de-Tabuleiro/a8099177","https://www.fnac.pt/Jogo-Carcassonne-Expansao-Construtores-e-Comerciantes-Devir-Jogos-de-Sociedade-Jogo-de-Tabuleiro/a13877499","https://www.fnac.pt/Expansao-para-Jogo-de-Tabuleiro-Carcassonne-Mensageiros-e-Alcaides-Devir-Jogos-de-Sociedade-Jogo-de-Tabuleiro/a13990538","https://www.fnac.pt/Catan-Cidades-e-Cavaleiros-Jogos-de-Sociedade-Jogo-de-Tabuleiro/a7812360?oref=e6563265-0636-b30b-0b3e-4692cf2cce5a"]

let toysIWant = ["Legos: Technic, Minecraft, Pokemon, Botanica e Creator"]
let toysIWantLinks = ["https://www.lego.com/pt-pt/themes"]

let othersIWant = ["Rato Bluetooth","Kit Eletrónica Micro:bit (Sem Micro:Bit)",""]
let othersIWantLinks = ["https://www.worten.pt/informatica-e-acessorios/acessorios-pc/ratos-e-tapetes-de-rato-para-pc/ratos-para-pc?gad_source=1&gad_campaignid=23785545527&gclid=Cj0KCQiAofnYBhCxARIsANRuMWvYllUQ0Nt0P6ucyczefpjZBYDKPW3RD11_rQu1Ph1dEmQjNudPvMEaAtIpEALw_wcB","https://junicoders.pt/products/elecfreaks-ef08180-micro-bit-starter-kit-medium-level?srsltid=AY6E9629SHlPe2iv3yZpUPDhnaXJ1L33mGb2dsRzAmPRby3MqQc_8y0g"]

let allButtons = [books, boardGames, toys, others]

function handleButtonClick(clickedButton, items, links) {
    target.replaceChildren()
    let wasActive = clickedButton.classList.contains("active");

    allButtons.forEach(button => {
        button.classList.remove("active");
        button.setAttribute('aria-pressed', 'false');
    })

    if (!wasActive) {
        clickedButton.classList.add("active");
        clickedButton.setAttribute('aria-pressed', 'true');
        target.hidden = false;

        if (items.length === 0){
            let emptyMessage = document.createElement('p');
            emptyMessage.textContent = "Ups! Aqui não há nada.";
            target.appendChild(emptyMessage);
        }
        else{
            for (let i = 0; i < items.length; i++){
                let gift = document.createElement('a');
                gift.href = links[i];
                gift.textContent = items[i];
                gift.target = "_blank";
                gift.rel = "noopener noreferrer";

                let br = document.createElement('br');

                target.append(gift, br)
            }
        }
    }
    else {
        target.hidden = true;
    }
}

books.addEventListener("click", () => {
    handleButtonClick(books, booksIWant, booksIWantLinks);
})

boardGames.addEventListener("click", () => {
    handleButtonClick(boardGames, boardGamesIWant, boardGamesIWantLinks);
})

toys.addEventListener("click", () => {
    handleButtonClick(toys, toysIWant, toysIWantLinks);
})

others.addEventListener("click", () => {
    handleButtonClick(others, othersIWant, othersIWantLinks);
})
