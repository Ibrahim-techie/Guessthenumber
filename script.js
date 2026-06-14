
document.addEventListener('keydown', (event) => {
  // Check if the key is 'A' AND Shift is held down for the checking purpose early exiting
  if (event.key === "A" && event.shiftKey) {
    displaymessage("Game Over! The number was " + randomnumber);
    endgame();
    
    
  }
});   

const form = document.querySelector("form");
const guessnumber = document.getElementById("guessField");
const submit=document.getElementById("subt");
const previousguess = document.querySelector(".guesses");
const rg = document.querySelector(".lastResult");
const p = document.querySelector(".lowOrHi");
const resultdiv=document.getElementsByClassName("resultParas");


let randomnumber = Math.floor(Math.random() * 100) + 1;


let playgame = true;
let number = 0;
let arr = [];

function checkvalue(value) {
  if (isNaN(value) || value <= 0 || value > 100) {
    alert("Please enter a number between 1 and 100");
    return false;
  } else {
    number++;
    return true;
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let value = Number(guessnumber.value); 

  if (checkvalue(value)) {
   const keepPlaying = checkchances(value);
    if (keepPlaying) checkans(value);
  }
});

function checkchances(value) {
     arr.push(value);
  if (10 - number===0) {
    rg.textContent=0;
    playgame = false;
    displaymessage("Game Over! The number was " + randomnumber);
    
    endgame();
    return false;

  } else {
   
    previousguess.textContent = arr.join(", ");
    rg.textContent = 10 - number; 
    return true;
  }
}

function checkans(value) {
    guessnumber.value='';
  if (value === randomnumber) {
    displaymessage("🎉 You guessed it right!");
    playgame = false;
    endgame();
  } else if (value < randomnumber) {
    displaymessage("Too low!");
  } else {
    displaymessage("Too high!");
  }
}

function displaymessage(msg) {
  p.textContent = msg;
}

function endgame() {
 guessnumber.disabled = true;
  submit.disabled = true;
  let btn=document.createElement("button");
  btn.id='reset';
  btn.classList.add("button");
  btn.innerText="Reset";
resultdiv[0].appendChild(btn);
btn.addEventListener("click", resetGame);
}



function resetGame(){
    arr=[];
    number=0;
    playgame=true;
 guessnumber.disabled = false;
  submit.disabled = false;
randomnumber=Math.floor(Math.random() * 100) + 1;
rg.textContent=10;
previousguess.textContent ='';
guessnumber.value = '';
let btn = document.getElementById("reset");
  if (btn) btn.remove();
   p.textContent ='';
console.log("New number:", randomnumber);

}



