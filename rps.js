let user_score=0;
let comp_score=0;
let user=document.querySelector("#user-score");
let comp=document.querySelector("#comp-score");
let msg=document.querySelector("#msg");
const choices=document.querySelectorAll(".choice");
const gen_comp_choice=function(){
 let options=["rock","paper","scissors"];
 let rndinx=Math.floor(Math.random()*3);
 return options[rndinx];
};
const draw=function(){
    msg.innerText="GAME IS DRAW";
    msg.style.backgroundColor="#193232";
};
const showWinner=function(userwin,comp_choice){
  if(userwin){
    msg.innerText="You win!,computer choose "+comp_choice;
    msg.style.backgroundColor="green";
    user_score++;
    user.innerText=user_score;
  }
  else{
    msg.innerText="You loose,computer choose "+comp_choice;
    msg.style.backgroundColor="red";
    comp_score++;
    comp.innerText=comp_score;
  }
}
const playgame=function(user_choice){
    const comp_choice=gen_comp_choice();
    if(user_choice===comp_choice){
        draw();
    }
    else{
        let userwin=true;
        if(user_choice==="rock"){
            if(comp_choice==="paper"){
               userwin=false;
            }
            else{
                userwin=true;
            }
        }
        else if(user_choice==="paper"){
            if(comp_choice==="scissors"){
               userwin=false;
            }
            else{
                userwin=true;
            }
        }
        else if(user_choice==="scissors"){
            if(comp_choice==="rock"){
               userwin=false;
            }
            else{
                userwin=true;
            }
        }
        showWinner(userwin,comp_choice);
    }
};
choices.forEach(function(choice){
    choice.addEventListener("click",function(){
    const user_choice=choice.getAttribute("id");
     playgame(user_choice);
    });
   
});
