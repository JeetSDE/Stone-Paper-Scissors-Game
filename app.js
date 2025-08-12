let computer = document.querySelector(".computer img");
let player = document.querySelector(".player img");
let computerPoint = document.querySelector(".computerPoints");
let playerPoint = document.querySelector(".playerPoints");
let buttons = document.querySelectorAll(".options button");

buttons.forEach((button) => {
    button.addEventListener("click", ()=>{
        computer.classList.add("shake");
        player.classList.add("shake");

        setTimeout(() => {
            computer.classList.remove("shake");
            player.classList.remove("shake");

            player.src = button.innerHTML + "Player.png";

            const choice = ["STONE", "PAPER", "SCISSORS"];
            let arrayNo = Math.floor(Math.random()*3);
            // console.log(arrayNo)
            let computerChoice = choice[arrayNo];
            computer.src = computerChoice + "Computer.png";

            let cPoints = Number(computerPoint.innerHTML);
            let pPoints = Number(playerPoint.innerHTML);

            if(button.innerHTML == "STONE"){
                if(computerChoice == "PAPER"){
                    computerPoint.innerHTML = cPoints + 1;
                }
                else if(computerChoice == "SCISSORS"){
                    playerPoint.innerHTML = pPoints + 1;
                }
            }
            else if(button.innerHTML == "PAPER"){
                if(computerChoice == "SCISSORS"){
                    computerPoint.innerHTML = cPoints + 1;
                }
                else if(computerChoice == "STONE"){
                    playerPoint.innerHTML = pPoints + 1;
                }
            }
            else{
                if(computerChoice == "STONE"){
                    computerPoint.innerHTML = cPoints + 1;
                }
                else if(computerChoice == "PAPER"){
                    playerPoint.innerHTML = pPoints + 1;
                }
            }
        },900);
    })
})