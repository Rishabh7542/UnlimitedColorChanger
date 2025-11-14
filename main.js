// generate a random number

const randomColor = function(){
    const hex="0123456789ABCDEF"
    let color='#'

    for(let i=0;i<6;i++){
        const randomIndex = Math.floor((Math.random()*16)) // gives value from 0 to 16
        color+= hex[randomIndex]        
    }

    return color
}

let intervalId;

const changeBGColor = function(){
    const body = document.querySelector("body")
    body.style.backgroundColor=randomColor()
}

const startChangingColor = function(){
    if(intervalId==null){
        intervalId = setInterval(changeBGColor,1000)  
    }
}

const stopChangingColor = function(){
    clearInterval(intervalId)
    intervalId = null
}

document.querySelector("#start").addEventListener('click', startChangingColor)
document.querySelector("#stop").addEventListener('click', stopChangingColor)

// console.log(setInterval(randomColor,1000));



