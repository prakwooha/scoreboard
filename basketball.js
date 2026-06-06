let homeCountEl = document.getElementById("home-count-el")
console.log(homeCountEl)

count =0

function plus1(){
    count += 1
    homeCountEl.textContent = count
}

function plus2(){
    count += 2
    homeCountEl.textContent = count
}

function plus3(){
    count +=3
    homeCountEl.textContent = count
}


let guestCountEl = document.getElementById("guest-count-el")
console.log(guestCountEl)
countG = 0

function plus1g(){
    countG += 1
    guestCountEl.textContent = countG
}

function plus2g(){
    countG +=2
    guestCountEl.textContent = countG

}

function plus3g(){
    countG +=3
    guestCountEl.textContent= countG
}