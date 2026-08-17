let userScore = 0;
let compScore = 0;
const msg = document.querySelector("#msg");
const choices = document.querySelectorAll(".choice");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const drawGame = () =>{
    console.log('Game was Draw');
    msg.innerText = 'Game was Draw';
    msg.style.backgroundColor = "#1b034a"
}

const getCompchoice = () =>{
    let options = ['rock','paper','scissors'];
    let randonIdx = Math.floor(Math.random() * 3);
    return options[randonIdx];
}

const showWinner = (userWin , userChoice, compChoice) =>{
    if(userWin){
        console.log("You win the game");
        msg.innerText = `You Win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "Green"
        userScore++;
        userScorePara.innerText = userScore
    }else {
        console.log("you lose");
        msg.innerText = `You lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
        compScore++;
        compScorePara.innerText = compScore
    }
}


const playGame = (userChoice)=>{
    console.log("User Choice =" , userChoice); 
    //Generate Computer Choice --> modular  
    const compChoice = getCompchoice();
    console.log('compChoice =' ,compChoice );

    if(userChoice===compChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userChoice === 'rock'){
            //scissors,paper
            userWin = compChoice==='scissors' ?true:false
        }else if(userChoice ==='paper'){
            //scissors,rock
            userWin=compChoice==='rock'?false:true
        }else if(userChoice==='scissors'){
            //paper,rock
            userWin = compChoice === 'rock' ? false:true
        }
        showWinner(userWin , userChoice , compChoice);
    } 
}

choices.forEach((choice) =>{
    console.log(choice);
    choice.addEventListener('click',()=>{
        const userChoice = choice.getAttribute("Id"); 
       playGame(userChoice)
    })
});