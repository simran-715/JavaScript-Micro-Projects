 // object

      // const Score={
      //   win:0,
      //   lose:0,
      //   tie:0

      // };

      // 2.
      let Score = JSON.parse(localStorage.getItem("Score")) || {
        win: 0,
        lose: 0,
        tie: 0,
      };
      // either the left side works or the right;

      // 3.  if(!Score) will also work here. means Score does not exist
      /*

if(Score===null){
  Score={
    win:0,
    lose:0,
    tie:0
  }
}
  */

      const gameScore = document.querySelector(".js-score");

      gameScore.innerHTML = `Wins: ${Score.win} , Losses: ${Score.lose}, Ties: ${Score.tie}`;

      //  either make the variable global
      // let comp;

      // or return the variable comp in order to access it globally
      function pickComputerMove() {
        let comp = "";
        let randomNum = Math.random();

        if (randomNum >= 0 && randomNum < 1 / 3) {
          comp = "Rock";
        } else if (randomNum >= 1 / 3 && randomNum < 2 / 3) {
          comp = "Paper";
        } else {
          comp = "Scissors";
        }
        return comp;
}

let isAutoplay = false;
let intervalID;
function AutoPlay() {
  if (!isAutoplay) {
    intervalID=setInterval(function () {
      const comp = pickComputerMove();
      const playerMove = pickComputerMove();
      giveResult(playerMove, comp);
    }, 1000)
    isAutoplay = true;
  }
  else {
    clearInterval(intervalID);
    isAutoplay = false;

  }

}

      function giveResult(choice, comp) {
        if (choice == "Rock" && comp == "Scissors") {
          result = "You win";
          Score.win = Score.win + 1;
        } else if (choice == "Scissors" && comp == "Paper") {
          result = "You win";
          Score.win = Score.win + 1;
        } else if (choice == "Paper" && comp == "Rock") {
          result = "You win";
          Score.win = Score.win + 1;
        } else if (choice == comp) {
          result = "Tie";
          Score.tie = Score.tie + 1;
        } else {
          result = "You Lose";
          Score.lose = Score.lose + 1;
        }

        // 1.
        localStorage.setItem("Score", JSON.stringify(Score));

        document.querySelector(".js-result").innerHTML = result;

        document.querySelector(".js-choice").innerHTML = `You ${
          choice == "Rock"
            ? document.querySelector(".rock").innerHTML
            : choice == "Paper"
            ? document.querySelector(".paper").innerHTML
            : document.querySelector(".scissor").innerHTML
        } - ${
          comp == "Rock"
            ? document.querySelector(".rock").innerHTML
            : comp == "Paper"
            ? document.querySelector(".paper").innerHTML
            :document.querySelector(".scissor").innerHTML}
        Computer`;

        document.querySelector(
          ".js-score"
        ).innerHTML = `Wins: ${Score.win} , Losses: ${Score.lose}, Ties: ${Score.tie}`;

       
        console.log(`You choose ${choice} and computer choose ${comp}.${result}.
WIN: ${Score.win}  LOSE: ${Score.lose}  TIE: ${Score.tie}`);
      }


