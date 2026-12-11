const stone = document.querySelector("#stone");
const paper = document.querySelector("#paper");
const scissor = document.querySelector("#scissor");
let you =0;
let computer =0;
let option = "None";
let arr = ["stone","paper","scissor"];
let counter = "None";
function select(event){
    if(option!="None")
    document.getElementById(option).style.border = "0px";
    option = event.target.id;
    event.target.style.border = "5px solid black";
    let ran = Math.floor((Math.random()*10))%3;
    counter = arr[ran];
    let decision = decide(option,counter);
    if(decision>0)
        you++;
    else if(decision<0)
        computer++;
    document.querySelector("#you").innerHTML = you.toString();
    document.querySelector("#computer").innerHTML = computer.toString();
    document.querySelector("#counter").innerHTML = "Computer chose "+counter;
}
function decide(option,counter){
    if(option==counter)
        return 0;
    let win = [option=="stone"&&counter=="scissor",option=="paper"&&counter=="stone",option=="scissor"&&counter=="paper"];
    let ans = false;
    for(item of win)
        ans|= item;
    if(ans)
        return 1;
    else 
        return -1;
}
stone.addEventListener("click",select);
paper.addEventListener("click",select);
scissor.addEventListener("click",select);