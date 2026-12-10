import React, { useState } from "react";
import './app.css'
const RockPaperScissors = () => {
  const [message, setMessage] = useState("Play you move");
  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [isWin, setIsWin] = useState(null);

  let choices = ["rock", "paper", "scissors"];
  const comp1 = () => {
    let randomIdx = Math.floor(Math.random() * choices.length);
    return choices[randomIdx];
  };

  const winner = (yourChoice, compChoice) => {
    if (yourChoice === compChoice) {
      return "draw";
    }

    const win =
      (yourChoice === "rock" && compChoice === "scissors") ||
      (yourChoice === "paper" && compChoice === "rock") ||
      (yourChoice === "scissors" && compChoice === "paper");

    return win ? true : false;
  };

  const handlePlay = (yourChoice) => {
    const compChoice = comp1();
    const result = winner(yourChoice, compChoice);
    if (result === "draw") {
      setIsWin(null);
      setMessage("Draw Match");
    } else if (result) {
      setIsWin(true);
      setMessage(`You win! Your ${yourChoice} beats your ${compChoice} `);
      setUserScore((p) => p + 1);
    } else {
      setIsWin(false);
      setMessage(`You lose! Comp ${compChoice} beats your ${yourChoice}`);
      setCompScore((p) => p + 1);
    }
  };

  return (
    <div>
      <h1>Rock-Paper-Scissors</h1>

      <div className="container">
        <button
          className="child"
          type="button"
          onClick={() => handlePlay("rock")}
        >
          <img className="img" src="../rock.png" alt="" />
        </button>

        <button
          type="button"
          onClick={() => handlePlay("paper")}
          className="child"
        >
          <img className="img" src="../paper.jpg" alt="" />
        </button>

        <button
          type="button"
          onClick={() => handlePlay("scissors")}
          className="child"
        >
          <img className="img" src="../scissors.png" alt="" />
        </button>
      </div>

      <div className="score-container">
        <div className="score">
          <p>{userScore}</p>
          <p>You</p>
        </div>
        <div className="score">
          <p>{compScore}</p>
          <p>Computer</p>
        </div>
      </div>

      <div>
        <p
          style={{
            background: isWin === null ? "gray" : isWin ? "green" : "red",
          }}
          className="msg"
        >
          {message}
        </p>
      </div>
    </div>
  );
};

export default RockPaperScissors;
