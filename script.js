let display = document.getElementById("display");

function appendValue(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
}

function calculate(){

try{

if(display.value=="") return;

display.value = eval(display.value);

}

catch{

display.value="Error";

setTimeout(()=>{
display.value="";
},1000);

}

}

document.addEventListener("keydown",function(e){

if((e.key>='0' && e.key<='9') ||
['+','-','*','/','.','%'].includes(e.key))
{
appendValue(e.key);
}

else if(e.key==="Enter"){

e.preventDefault();

calculate();

}

else if(e.key==="Backspace"){

deleteLast();

}

else if(e.key==="Escape"){

clearDisplay();

}

});