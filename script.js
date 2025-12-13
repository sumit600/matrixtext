let h3 = document.querySelector("h3")

let text = h3.innerText

let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

let iteration = 0
setInterval(function(){
   let str = text.split("").map(function(char,index){
    if (index< iteration){
        return char
    }
        return characters.split("")[Math.floor(Math.random()*52)]
    }).join("")
    h3.innerText = str

    iteration+= 0.2
    
    
    
},70)




