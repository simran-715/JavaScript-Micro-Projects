
let num=0;
document.getElementById('dec').onclick = function () {
    num--;
    console.log(num);
    document.getElementById('no').textContent = num;
    
}

document.getElementById('inc').onclick = function () {
    num++;
    console.log(num);
    document.getElementById('no').textContent = num;
    
}
document.getElementById('re').onclick = function () {
    num = 0;
    console.log(num);
    document.getElementById('no').textContent = num;
    
}