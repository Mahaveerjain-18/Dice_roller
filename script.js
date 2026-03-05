function rollDice() {
    let diceEmoji=["⚀","⚁","⚂","⚃","⚄","⚅"];
    let r=Math.random();
    if(r <= 0.16){
        document.getElementById("dice").textContent = diceEmoji[0];
    }else if(r<=0.32){
        document.getElementById("dice").textContent = diceEmoji[1];
    }else if(r<=0.48){
        document.getElementById("dice").textContent = diceEmoji[2];
    }else if(r<=0.64){
        document.getElementById("dice").textContent = diceEmoji[3];
    }else if(r<=0.80){
        document.getElementById("dice").textContent = diceEmoji[4];
    }else{
        document.getElementById("dice").textContent = diceEmoji[5];
    }
}
