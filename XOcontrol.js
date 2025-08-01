
let username=localStorage.getItem("username")
if(username){
    var int=document.getElementById("player1")
    var playername=document.getElementById("playerName")
    playername.textContent=username
    int.value=username;
    int.style.zIndex="4";
    ;
    int.placeholder=username;
}
    



let friends=document.getElementById("friends");
let freindmode=document.getElementById("friendmode");
let endgame=document.getElementById("endgame")
var currentTurn=1
let nfr=0;
let msg=document.getElementById("msg")
friends.addEventListener("click",()=>{
    if(ncp%2!==0){
        compMode.style.display="none";
        ncp+=1;
    }
    if(nfr%2==0){
    freindmode.style.display="flex";
 }else{
    freindmode.style.display="none";
}
nfr+=1;
})
let computers=document.getElementById("computers");
let compMode=document.getElementById("commode");
let ncp=0;
computers.addEventListener("click",()=>{
if(nfr%2!==0){
    freindmode.style.display="none";
    nfr+=1;
}
if(ncp%2==0){
    compMode.style.display="flex";
}else{
compMode.style.display="none";
}
ncp+=1;
})
let titlelevel=document.getElementById("title-level")
let back=document.getElementById("back");
let btns=document.getElementsByClassName("friend-btn");
let containerfr=document.getElementById("container-fr");
let game=document.getElementById("game");
let enter=document.getElementById("input");
let input=document.getElementById("player1");
let opponent=document.querySelector(".opponent");
let list=document.getElementById("list")
let settinglist=document.getElementById("settinglist")
let signList1=document.getElementById("signlist1")
let signList2=document.getElementById("signlist2")
let listclick=0;
let thinking=document.getElementById("thinking")
let footer=document.getElementById("footer")
//most of events of click in this addeventlistener block by class or id of target 
document.addEventListener("click",(e)=>{
    if(e.target.classList.contains("offline")){
       containerfr.style.display="none";
    game.style.display="flex";
    footer.style.display="none"
    titlelevel.textContent="Offline Friend MODE";
    opponent.textContent="Player2";
    makeboard("offline");
    }
   else if(e.target.classList.contains("online")){
    msg.style.display="inline"
    msg.style.opacity="1"
   }
    else if(e.target.classList.contains("message")){
     msg.style.opacity="0"
        msg.style.display="none"
    }
    else if(e.target.classList.contains("easy")){
    containerfr.style.display="none";
    game.style.display="flex";
    footer.style.display="none"
    titlelevel.textContent="Easy MODE";
    titlelevel.style.color="lightgreen";
    opponent.textContent="Computer";
    makeboard("easy");
    }
    else if(e.target.classList.contains("setting")|| e.target.classList.contains("sign")){
        listclick+=1
        if(listclick % 2!==0){
        settinglist.style.color="#33CCCC";
        list.style.display="flex";
        list.style.opacity="1";
        signList1.style.transform="translateY(150%) scale(1.2)";
        signList2.style.transform="translateY(-150%) scale(1.2)";
      }
      else{
        signList1.style.transform="translateY(0)";
        signList2.style.transform="translateY(0)";
        list.style.opacity="0";
        settinglist.style.color="white";
      }
    }

    else if(e.target.classList.contains("normal")){
        containerfr.style.display="none";
        footer.style.display="none"
        game.style.display="flex";
        titlelevel.textContent="Normal MODE";
        titlelevel.style.color="orange";
        titlelevel.style.fontSize="35px";
        opponent.textContent="Computer";
        makeboard("normal");
    }
    else if(e.target.classList.contains("hard")){
        containerfr.style.display="none";
        footer.style.display="none"
        game.style.display="flex";
        titlelevel.textContent="Hard MODE";
        titlelevel.style.color="red";
        opponent.textContent="Computer";
        currentTurn=1
        makeboard("hard");
    }
    else if(e.target.id==="back" || e.target.id==="mainmenu"){
        containerfr.style.display="block";
        footer.style.display="block"
        board.innerHTML=" ";
        board.classList.remove("winner","loser","draw","com-win");
        pl1score.textContent=0;
        pl2score.textContent=0;
        game.style.display="none";
        titlelevel.textContent="xxxx";
        titlelevel.style.color="var(--maincolor)";
        titlelevel.style.fontSize="40px";
        endgame.style.display="none"

    }
    else if(e.target.id==="playagain"){
        console.log("playagain")
        for(let i=0;i<board.children.length;i++){
            board.children[i].classList.remove("x","o")
            board.children[i].textContent="";
            board.children[i].style.pointerEvents="auto";
            board.children[i].classList.remove("win-cell","draw-color")
            console.log(board.children[i])
            
        }
        board.classList.remove("draw","winner","loser","com-win")
        endgame.style.display="none"
        currentTurn=1
        turnai="off"
    }
    else if(e.target.id==="player1"){
        
        enter.classList.remove("input");
      /*  localStorage.setElement("username",e.target.value);
        username=localStorage.getItem("username");
        console.log(username);*/

    }
    })
    /* save user name in the local storage to use it later         */
 document.addEventListener("keypress",(e)=>{
    if(e.key==="Enter"){
        localStorage.setItem("username",input.value);
        username=localStorage.getItem("username");
        input.placeholder=username;
        input.style.zIndex="4";
    }
    else if(e.key==="Enter" && !enter.classList.contains("input")){
        enter.classList.add("input");
    }
 }   )
 /* end of saving username in the local storage */
 /* make the logic of the game and make the board */
 let turn=0;
 let pl1score=document.getElementById("pl1-score")
 let board=document.getElementById("board");
 let pl2score=document.getElementById("pl2-score")
 
 function makeboard(mode){
    
    for(let i=0;i<9;i++){
        console.log(i);
        let div=document.createElement("div");
        div.classList.add("cell");
        div.id=`cell-${i}`;
        if(mode==="offline"){
            div.addEventListener("click",function(){offlinemode(this)});
        }
        
        else if(mode ==="easy"){
            div.addEventListener("click",function(){easyMode(this)});

        }
        
        else if(mode==="normal"){
            div.addEventListener("click",function(){normalMode(this)});
        }
        
        else if(mode==="hard"){
            div.addEventListener("click",function(){ hardMode(this)});
        }
         board.appendChild(div);
    }
 }
 
 function offlinemode(cell){
    if(cell.textContent==="" && turn%2===0){
        cell.textContent="X";
        turn++;
        cell.style.pointerEvents="none";
        cell.classList.add("x");
        
    }
    else if(cell.textContent==="" && turn%2!==0){
        cell.textContent="O";
        turn++;
        cell.style.pointerEvents="none";
        cell.classList.add("o");
        
    }
      if(checkwin()=="draw"){
        console.log("Draw")
       drawedit()
    }

    else if(checkwin()== "winner"){
 winedit()

}
    else if(checkwin()== "loser"){
        loseedit()
 }
}
function winedit(){
    for(let i=0;i<board.children.length;i++){
            board.children[i].style.pointerEvents="none"
            if(board.children[i].classList.contains("x")){
                board.children[i].classList.add("win-cell")
            }
            

    }
    turn=0
    board.classList.add("winner")
    pl1score.textContent=Number(pl1score.textContent) +1;
    endgame.style.display="flex";
      endgame.style.opacity="1";
}
function drawedit(){
    for(let i=0;i<board.children.length;i++){
            board.children[i].classList.add("draw-color")
            console.log("happy")
            

      }
      turn=0
      board.classList.add("draw")
      endgame.style.display="flex"
      endgame.style.opacity="1"
    
}
function loseedit(com){
    for(let i=0;i<board.children.length;i++){
             board.children[i].style.pointerEvents="none"
            if(board.children[i].classList.contains("o")){
                board.children[i].classList.add("win-cell")
            }
            

    }
    board.classList.add("loser")
    if(com){
        board.classList.add("com-win")
    }
    pl2score.textContent=Number(pl2score.textContent) +1;
    endgame.style.display="flex";
      endgame.style.opacity="1";
}
/*chick win fumcation for know who win*/
 function checkwin(){
    

    var cells=Array.from(board.children)
    cellscontent=cells.map(child => child.textContent)
    console.log(cellscontent)
    console.log("from check")
    for(const icon of ["X","O"]){
        
    if((cells[0].textContent===cells[1].textContent && cells[2].textContent===icon && cells[1].textContent ==cells[2].textContent) || 
        (cells[0].textContent == cells[3].textContent && cells[6].textContent ==icon && cells[6].textContent ==cells[3].textContent) ||
    (cells[3].textContent == cells[4].textContent && cells[4].textContent == cells[5].textContent && cells[5].textContent == icon) ||
    (cells[6].textContent == cells[7].textContent && cells[7].textContent ==cells[8].textContent && cells[8].textContent == icon) ||
    (cells[1].textContent==cells[4].textContent && cells[4].textContent ==cells[7].textContent && cells[7].textContent == icon) ||
    (cells[2].textContent == cells[5].textContent && cells[5].textContent == cells[8].textContent && cells[8].textContent == icon) ||
    (cells[0].textContent == cells[4].textContent && cells[4].textContent == cells[8].textContent && cells[8].textContent == icon) ||
    (cells[2].textContent == cells[4].textContent && cells[4].textContent == cells[6].textContent && cells[6].textContent == icon
    ))
       
    {
        console.log("done check")
        if(icon == "X"){
            return "winner"

        } 
        else if (icon == "O"){
    
            return "loser"
        }
     
    
    }
     else if (!cellscontent.includes("")){
        console.log("draw")
        return "draw"
     }
    
    }
 }
/*modes of computer Ai (easy,normal and hard)*/
/*easy mode Ai */
function makeAisign(cells,cellN){
       //make a sign of computer by bass the number of cell into it 
        cells[cellN].textContent="O";
        cells[cellN].style.pointerEvents="none";
        cells[cellN].classList.add("o");
        console.log(cells)
        console.log(cellN)
} 
function easyMode(cell){
   var game="on"
   var turnai="off"
   var cellscom=board.children
    if(cell.textContent==="" && turnai==="off"){
        cell.textContent="X";
        cell.style.pointerEvents="none";
        cell.classList.add("x");
        turnai="on";
        
    }
    if(checkwin()=="winner"){
        winedit()
        game="off"
    }
    if(checkwin()==="draw"){
     drawedit()
     game="off"
}
    Aimode(turnai,cellscom,game)
    turnai="off"
    if(checkwin()=="loser"){
      turnai="on"
      loseedit(true)
    }
}
function Aimode(turnai,cellscom,game){
    // make random move by random number
    while(game=="on" && turnai=="on"){
      var rancell=Math.random()
      console.log(rancell);
      if(rancell<.11 && cellscom[0].textContent==""){
        turnai="off"
        makeAisign(cellscom,0)
        
      }
      else if(.11 <= rancell < .22 && cellscom[1].textContent==""){
        turnai="off"
        makeAisign(cellscom,1)
        

      }
      else if(.22 <= rancell <.33 && cellscom[2].textContent==""){
       turnai="off"
        makeAisign(cellscom,2);
       
      }
      else if(.33 <= rancell <.44 && cellscom[3].textContent==""){
       turnai="off"
        makeAisign(cellscom,3)
       
      }
      else if(.44 <= rancell <.55 && cellscom[4].textContent==""){
       turnai="off"
        makeAisign(cellscom,4)
       
      }
      else if(.55 <= rancell < .66 && cellscom[5].textContent==""){
       turnai="off"
        makeAisign(cellscom,5)
      }
      else if(.66 <= rancell < .77 && cellscom[6].textContent==""){
        turnai="off"
        makeAisign(cellscom,6)}
       else if(.77 <= rancell < .88 && cellscom[7].textContent==""){
       turnai="off"
        makeAisign(cellscom,7)
       }else if(.88<= rancell <=1 && cellscom[8].textContent==""){
        turnai="off"
        makeAisign(cellscom,8)
       }
      
    }
}
 /*end of easy mode AI*/
 /* start of normal mode */
var turnai="off"
 function normalMode(cell){
  var game="on"
  
  var cellscom=board.children
      if(cell.textContent==="" && turnai==="off"){
        cell.textContent="X";
        cell.style.pointerEvents="none";
        cell.classList.add("x");
        turnai="on";
        
    }

    if(checkwin()=="winner"){
        winedit()
        game="off"
    }
    else if(checkwin()==="draw"){
     drawedit()
     game="off"
}
   else{
    thinking.style.opacity="1"
   }
setTimeout(()=>{
 thinking.style.opacity="0";   
if (game=="on" && turnai=="on"){
for(const i of ["O","X"]){
           let lineswin=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
           for(const linewin of lineswin){
            [a,b,c]=linewin
            if(cellscom[a].textContent==cellscom[b].textContent && cellscom[b].textContent==i && cellscom[c].textContent ==""){
               makeAisign(cellscom,c)
               turnai="off";
               break
            }
            else if(cellscom[a].textContent==cellscom[c].textContent && cellscom[c].textContent==i && cellscom[b].textContent==""){
               makeAisign(cellscom,b)
               turnai="off";
               break
            }
            else if(cellscom[b].textContent==cellscom[c].textContent && cellscom[c].textContent==i && cellscom[a].textContent==""){
cellscom[a].textContent=i
               makeAisign(cellscom,a)
               turnai="off"
               break
            }
            
            }
        if( turnai=="off"){
            break
        }  
        }
     if(turnai=="on"){
       Aimode(turnai,cellscom,game)
       turnai="off"

    }
    if(checkwin()=="loser"){
        loseedit(true)
        turnai="off"
    }
    if(checkwin()==="draw"){
     drawedit()
     game="off"
}   
    }
},2000)
}
/*finish normal mode */
/*start hard mode computer*/ 

function hardMode(cell){
var game="on"
  
  var cellscom=board.children
      if(cell.textContent==="" && turnai==="off" && game=="on"){
        cell.textContent="X";
        cell.style.pointerEvents="none";
        cell.classList.add("x");
        turnai="on";
        
    }

    if(checkwin()=="winner"){
        winedit()
        game="off"
        turnai="off"
    }
    else if(checkwin()==="draw"){
     drawedit()
     game="off"
     turnai="off"
}
else{
    thinking.style.opacity="1"
}
// computer try to find best move in first 2 moves
setTimeout(()=>{
    thinking.style.opacity="0"
 if(turnai=="on" && currentTurn==1){
    if(cellscom[4].textContent==""){
        makeAisign(cellscom,4)
    }
    else{
makeAisign(cellscom,8)
    }
    turnai="off"
    currentTurn+=1
 }
 else if(turnai=="on" && currentTurn==2){
    if((cellscom[0].textContent==cellscom[8].textContent && cellscom[8].textContent=="X") || 
       (cellscom[2].textContent ==cellscom[6].textContent && cellscom[6].textContent=="X")){
        makeAisign(cellscom,5)
        turnai="off"
       }
       else if((cellscom[1].textContent==cellscom[3].textContent && cellscom[3].textContent=="X")||
               (cellscom[1].textContent==cellscom[5].textContent && cellscom[5].textContent=="X") ||
               (cellscom[7].textContent==cellscom[3].textContent && cellscom[7].textContent=="X")||
               (cellscom[7].textContent==cellscom[5].textContent && cellscom[7].textContent=="X")){
              makeAisign(cellscom,6)
              turnai="off"
       }
       else if(cellscom[0].textContent==cellscom[4].textContent && cellscom[4].textContent =="X" ){
        makeAisign(cellscom,6)
        turnai="off"

       }
       currentTurn+=1
 }
 // computer try to win if he can or try to not lose 
if (game=="on" && turnai=="on"){
for(const i of ["O","X"]){
           let lineswin=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
           for(const linewin of lineswin){
            [a,b,c]=linewin
            if(cellscom[a].textContent==cellscom[b].textContent && cellscom[b].textContent==i && cellscom[c].textContent ==""){
               makeAisign(cellscom,c)
               turnai="off";
               break
            }
            else if(cellscom[a].textContent==cellscom[c].textContent && cellscom[c].textContent==i && cellscom[b].textContent==""){
               makeAisign(cellscom,b)
               turnai="off";
               break
            }
            else if(cellscom[b].textContent==cellscom[c].textContent && cellscom[c].textContent==i && cellscom[a].textContent==""){
cellscom[a].textContent=i
               makeAisign(cellscom,a)
               turnai="off"
               break
            }
            
            }
        if( turnai=="off"){
            break
        }  
        }
     if(turnai=="on" && game=="on"){
       Aimode(turnai,cellscom,game)
       turnai="off"

    }
    if(checkwin()=="loser"){
        loseedit(true)
        turnai="off"
    }
    if(checkwin()==="draw"){
     drawedit()
     game="off"
}   
    }

},3000)
}