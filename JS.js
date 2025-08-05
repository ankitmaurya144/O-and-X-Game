let boxs = document.querySelectorAll("#box");
let reset = document.querySelector("#Reset");
let msg =document.querySelector(".msg")
let msgp = document.querySelector("#msgp")

let Winpatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

let count = 0;
let resetGame =()=>{
  turnO =true;
  count =0;
  enbox();
  msg.classList.add("hide")
}

let turnO = true;
boxs.forEach((boxs) => {
  boxs.addEventListener("click", () => {
    if (turnO === true) {
      boxs.innerText = "O";
      turnO = false;
    } else {
      boxs.innerText = "X";
      turnO = true;
    }
    boxs.disabled = true;
    count++;

    let iswinner = cheakWinner();
    if(count === 9 && !iswinner){
      gamedraw();
    }
  });
});

let gamedraw =() =>{
  msgp.innerText="Game is Draw"
  msg.classList.remove("hide")
  disbox();
}

let disbox = () =>{
  for( let b of boxs){
      b.disabled =true;
  }
}

let enbox = () =>{
  for( let b of boxs){
      b.disabled =false;
      b.innerText="";
  }
}

const win=(W) =>{
  msg.innerHTML = `Yaah! Win ${W}`
  msg.classList.remove("hide")
  disbox();
}
const cheakWinner = () => {
  for (Pattern of Winpatterns) {
    let posi1 =boxs[Pattern[0]].innerText
    let posi2 =boxs[Pattern[1]].innerText
    let posi3 =boxs[Pattern[2]].innerText

    if(posi1 != "" && posi2 != "" && posi3 != ""){
      if (posi1 === posi2 && posi2 === posi3){
        console.log("Winner", posi1 )
        win(posi1);
      }
    }
  }
};

reset.addEventListener("click", resetGame)

let draw =() =>{

}