function makebubble() {
    var clutter = "";



for(i = 1; i <= 140; i++){
    var rn = Math.floor(Math.random()*10);
clutter += `<div class="bubble">${rn}</div>`;
}


document.querySelector("#pbtm").innerHTML = clutter;
}

var timer = 60; 

function runtimer() {
  var timerr =  setInterval(function () {

     if(timer > 0){
                        timer--;
            document.querySelector("#timerval").textContent = timer;
        }
else{
    clearInterval(timerr);
    document.querySelector("#pbtm").innerHTML = `<div>Game Over</div>`;
}


    }, 1000)
}

var hitrn;

function hitvalue () {
    hitrnn = Math.floor(Math.random() * 10);
    document.querySelector("#hitval").textContent = hitrnn;

}

var score = 0;
function increaseScore(){
    score += 10;
    document.querySelector("#scoreval").textContent = score;
}


document.querySelector("#pbtm").addEventListener("click", function (e) {
    var clickednum = console.log(Number(e.target.textContent));
    if (clickednum === hitrn) {
        increaseScore();
        makebubble();
        hitvalue();
    }
})


runtimer();
makebubble();
hitvalue();