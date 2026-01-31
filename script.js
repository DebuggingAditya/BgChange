const randomColor = function(){
    const hex = "0123456789ABCDEF";
    let color ="#";
    for(let i = 0;i<6;i++)
    {
        color = color + hex[Math.floor(Math.random()*16)];
    }
    return color;
}
let intervalId;
function BgChangeColor(){
        document.body.style.backgroundColor = randomColor();
    }
const startColor = function(){
    if(!intervalId){
         intervalId = setInterval(BgChangeColor,2000);
    }
   
    
};

const stopColor = function(){
    clearInterval(intervalId);
    intervalId = null;
};


document.querySelector('#start').addEventListener('click',startColor);

document.querySelector('#stop').addEventListener('click',stopColor);