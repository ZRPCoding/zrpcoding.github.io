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
                fill("rgb(211, 175, 55)")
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
const books = document.getElementById("books_button")
const boardGames = document.getElementById("board_games_button")
const toys = document.getElementById("toys_button")
const others = document.getElementById("stuff_button")

let booksIWant =["Murdoku 2","Murdoku 3","Ponto a Ponto 1000 pontos: Maravilhas do Mundo de Thomas Pavitte","O Estranhão (Já temos o livro 1)"]
let booksIWantLinks = ["https://www.fnac.pt/Murdoku-Volume-2-Manuel-Garand/a14231733?origin=google_livro&gad_source=1&gad_campaignid=1398243500&gclid=Cj0KCQiArNTYBhCTARIsAFDons9YdBoCn_q0t1O551i6qtRbrv-SQytCMCyPwHACFE6jz69vLaZqiOEaAjWhEALw_wcB","https://www.fnac.pt/Murdoku-Volume-3-80-Crimes-para-Resolver-Volta-ao-Mundo-Manuel-Garand/a14716012","https://www.fnac.pt/The-1000-Dot-to-Dot-Book-Wonders-of-the-World-Thomas-Pavitte/a1649986","https://www.fnac.pt/n1263100/Livros-mais-de-10-anos/O-Estranhao"]

let boardGamesIWant = ["Dorfromantik","Dixit"]
let boardGamesIWantLinks = ["https://www.fnac.pt/Jogo-Dorfromantik-Divercentro-Jogos-de-Sociedade-Jogo-de-Tabuleiro/a12574206","https://www.fnac.pt/Dixit-Jogos-de-Sociedade-Jogo-de-Tabuleiro/a737006"]

let toysIWant = ["Legos Star Wars"]
let toysIWantLinks = ["https://www.lego.com/pt-pt/themes/star-wars?cmp=KAC-INI-GOOGEU-GO-PT_GL-PT-RE-PS-BUY-EXPLORE-STAR_WARS_TM-SHOP-THINT-MM-ALL-CIDNA00000-THEME-STAR_WARS_TM&ef_id=CjwKCAiA_vPYBhA4EiwAiexW8gVzK7XHQJ8nFxTbOAYWC6W3JmLYQIWhV3uISh4ul5VdAP0z3PWWDRoCHLUQAvD_BwE%3AG%3As&gad_campaignid=20514275436&gad_source=1&gbraid=0AAAAADESMXIzRUVdtsNdDqwU5iX88Gpml&gclid=CjwKCAiA_vPYBhA4EiwAiexW8gVzK7XHQJ8nFxTbOAYWC6W3JmLYQIWhV3uISh4ul5VdAP0z3PWWDRoCHLUQAvD_BwE&gclsrc=aw.ds&s_kwcid=AL%21933%213%21672796888440%21e%21%21g%21%21lego+star+wars%2120514275436%21150428787342"]

let othersIWant = []
let othersIWantLinks = []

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
