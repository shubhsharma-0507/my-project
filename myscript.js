let show_text=document.getElementById("show_text")
let form=document.getElementById("form")
let score;
let time;
let timer;
let score1=document.getElementById("score")
let gaussing_number
//console.log(gaussing_number)
let input=document.getElementById("input")
let c=document.getElementById("submitbtn")
let startg=document.getElementById("start.g")
let timed=document.getElementById("timer")
let restart=document.getElementById("restart")
function startgame(){
 score=0;
time=120;
score1.innerText=score;

  clearInterval(timer)
timer=setInterval(()=>{
    time--;
    timed.textContent=time;
    if(time===0)
    {
       clearInterval(timer);
        alert("TIME'S UP! YOUR FINAL SCORE:"+score);
    }
},1000);
restart.classList="my-10 cursor-pointer border-2 bottom-25 rounded-4xl  bg-amber-500 absolute w-40 h-20 px-6 py-0.5 text-center text-3xl "
restart.textContent="Restart"
   show_number();
   startg.innerHTML=""
   startg.classList=""
}
function show_number()
{
  gaussing_number=Math.floor(Math.random()*100)
console.log(gaussing_number)
show_text.textContent="GUESS A NUMBER"
input.placeholder='enter a number'
c.textContent="submit"
c.classList=" p-2 border-2 bg-white text-black cursor-pointer hover:bg-black hover:text-white"
input.classList=" p-2 border-2 bg-white text-black cursor-pointer hover:bg-black hover:text-white"
}
function guessing_number(){
let guess=(input.value);
 check_number(guess);
}
function check_number(guess){
   // while (true) {
   if (guess==gaussing_number ) {
    score=score+10
score1.innerText=score;
gaussing_number=Math.floor(Math.random()*100)
console.log(gaussing_number)

    alert("🎉 Great job! Your guessing number is absolutely correct !!!!!!. \n🎯yippee your score is increase by 10+🎯");
  input.value=""
  } else if (guess > gaussing_number) {
        alert("😅 Opps! Your entered value is higher.\n👉 Try guessing a lower number.");
      } else {
        alert("😅 Opps! Your entered value is lower.\n👉 Try guessing a higher number.");
      }
// }
}
function restart1()
{
  startgame();
}
