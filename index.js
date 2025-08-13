let btn=document.querySelectorAll(".btn");
let resetbtn=document.querySelector("#reset");
let newBtn=document.querySelector("#new-btn");
let Container=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn0=true;
 let winPattern=[
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4,  6] ,
];
const resetBox =()=>{ 
turn0=true;
enableBoxes();
Container.classList.add("hide");
msg.innerText='';
}

btn.forEach((btn)=>{
 btn.addEventListener("click",()=>{
    if(turn0){
        btn.innerText="X";
        btn.style.color='red' 
turn0=false; 
    }else{
        btn.innerText='O';
        btn.style.color='black'
        turn0=true;
    }
btn.disabled=true;
checkWinner();
 });
});
//Function for disable btn  when the winner is declare
let disableBoxes = () => {
  for (let box of btn) {
    box.disabled = true;
  }
};
let enableBoxes = () => {
  for (let box of btn) {
    box.disabled = false;
    box.innerText='';
  }
}

const Winner=(winner)=>{
    msg.innerText=`Congratulation,Winner is ${winner}`;
   Container.classList.remove("hide");
    disableBoxes();

}

const checkWinner=()=>{
    for(let i=0;i<winPattern.length;i++){
        let pattern=winPattern[i];
let pos1=btn[pattern[0]].innerText;
let pos2=btn[pattern[1]].innerText;
let pos3=btn[pattern[2]].innerText;
if(pos1!=""&& pos2!=""&&pos3!=""){
    if(pos1===pos2 && pos2===pos3){
        console.log("WINNER",pos1);
        Winner(pos1);
     
    }
}

}
};
newBtn.addEventListener("click",resetBox);
resetbtn.addEventListener("click",resetBox);


