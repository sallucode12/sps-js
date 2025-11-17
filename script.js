let userscore = 0;
let compscore = 0;
const yourscore=document.getElementById('you');
const computerscore=document.getElementById('computer');

const choices = document.querySelectorAll('.choice');
const msg = document.getElementById('msg');

const gencompchoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randidx = Math.floor(Math.random() * 3);
    return options[randidx];
};

const drawgame = () => {
    console.log("game was a draw");
    msg.innerText = "Game was a draw play again";
    msg.style.backgroundColor = "rgba(29, 14, 95, 1)";
};

const showwinner = (userwin) => {
    if (userwin) {
       userscore++;
       yourscore.innerText=userscore;
        msg.innerText="you are the winner";
        msg.style.backgroundColor = "rgb(11,112,11)";
    }
    else {
        compscore++;
        computerscore.innerText=compscore;  
        console.log("your are the loser");
        msg.innerText="you are the loser";
        msg.style.backgroundColor = "rgba(70, 7, 7, 1)";
    }
};

const playgame = (userchoice) => {
    console.log("User choice:", userchoice);
    const compchoice = gencompchoice();
    console.log("Computer choice:", compchoice);

    if (userchoice === compchoice) {
        drawgame();
    }
    else {
        let userwin = true;
        if (userchoice === 'rock') {
            userwin = compchoice === "paper" ? false : true;
        } else if (userchoice === "paper") {
            usesrwin = compchoice === "scissors" ? false : true;
        } else if (userchoice === "scissors") {
            userwin = compchoice === "rock" ? false : true;
        }
        showwinner(userwin);
    }
    };
    choices.forEach((choice) => {
        choice.addEventListener('click', () => {
            const userchoice = choice.getAttribute('id');
            playgame(userchoice);
        });
    });