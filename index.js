let  userScore = 0;
let  compScore = 0;

const hands = document.querySelectorAll("#hand ");
const msg  = document.querySelector(".msg");
const user_score = document.querySelector(".user-score");
const comp_score = document.querySelector(".comp-score");


const genCompChoice = () =>{
    const options = ["rock" , "paper" , "scissor"];
    const random  =Math.floor(Math.random() * 3);
    return options[random];
}

const drawgame = () =>{
    msg.innerText = "game is draw !";
    msg.style.backgroundColor = "black" ;
};
 
const showwinner = (userwin , gameclass , compChoice) =>{
  if (userwin){
    userScore++;
    user_score.innerText = userScore;
    msg.innerText = `You Win! your ${gameclass} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
   
  }else{
    compScore++;
    comp_score.innerText = compScore;
    msg.innerText = `You Loose! ${compChoice} beats your ${gameclass}`;
     msg.style.backgroundColor = "red";
  }
}

const playGame = (gameclass) =>{

 const compChoice = genCompChoice();


 if(gameclass === compChoice){
   drawgame();
 }else{
    let userwin = true;
    if (gameclass === "rock"){
        userwin = compChoice === "paper"? false : true;
    } else if (gameclass === "paper"){
         userwin = compChoice === "scissor"? false : true;
    }else {
       userwin = compChoice === "rock"?  false :true;
    }
    showwinner(userwin , gameclass, compChoice);
 }
};

hands.forEach((hand)=>{
    hand.addEventListener("click",()=>{
        const gameclass = hand.getAttribute("class")
        playGame(gameclass);
    })
})