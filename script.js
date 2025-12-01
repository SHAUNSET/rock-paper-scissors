let userscore = 0 ;
let compscore = 0;
let msg = document.querySelector("#msg");
let user_score = document.querySelector("#user-score")
let comp_score = document.querySelector("#comp-score")
const themeBtn = document.querySelector("#theme-btn");

const choices = document.querySelectorAll(".choice")

const getComputerchoice = () =>{
    const option = ["rock" , "paper" , "scissors"];
    const randopt = Math.floor(Math.random() * 3) ;
    return option[randopt];
}


const playgame = (choiceId) =>{

    console.log("user choice : " , choiceId);
    const compChoice = getComputerchoice();
    console.log("comp choice : " , compChoice);

    if(choiceId === compChoice){
        msg.innerHTML = "GAME WAS DRAWN";
        msg.style.backgroundColor = "navy";
    }
    if(compChoice == "scissors" && choiceId == "paper" || compChoice == "paper" && choiceId == "rock"
        || compChoice == "rock" && choiceId == "scissors"
    ){
        msg.innerHTML = "COMP WINS :("
        compscore++;
        comp_score.innerHTML = compscore;
        popScore(comp_score);
        msg.style.backgroundColor = "red";
    }
    if(choiceId == "scissors" && compChoice == "paper" || choiceId == "paper" && compChoice == "rock"
        || choiceId == "rock" && compChoice == "scissors"
    ){
        msg.innerHTML = "CONGRATS! YOU WIN!"
        userscore++;
        user_score.innerHTML = userscore;
        popScore(user_score);
        msg.style.backgroundColor = "green";
    }

}


choices.forEach((choice) => {
    console.log(choice)
    choice.addEventListener("click" , () =>{
        const choiceId = choice.getAttribute("id");
        playgame(choiceId);
    })
})


themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});


function popScore(element) {
    element.classList.add("pop");
    setTimeout(() => {
        element.classList.remove("pop");
    }, 200);
}
