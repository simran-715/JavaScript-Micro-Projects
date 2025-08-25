



function diceroll() {
    const num = document.getElementById("num").value;
    const roll = document.getElementById("roll");
    const diceresult = document.getElementById("diceresult");
    const diceimage = document.getElementById("diceimage");
    const values = [];
    const images = [];
    for (let i = 0; i < num; i++) {
        let value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<img src="dice_images/${value}.png" alt="Dice:${value}" height="200px">`);
    }

    diceresult.textContent = `Dice:${values.join(', ')}`;
    diceimage.innerHTML = images.join(' ');

}