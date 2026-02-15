let homeScore = 12
let guestScore = 5
let homeEl = document.getElementById("homeScore-el")
let guestEl = document.getElementById("guestScore-el")
let resetEl = document.getElementById("reset-el")

homeEl.textContent = homeScore
guestEl.textContent = guestScore

function addOne(){
  homeScore += 1
  homeEl.innerText = homeScore
}

function addTwo(){
    homeScore += 2
  homeEl.innerText = homeScore
}

function addThree(){
    homeScore += 3
    homeEl.innerText = homeScore
}


function addOneG(){
    guestScore += 1
    guestEl.innerText = guestScore
}

function addTwoG(){
    guestScore += 2
    guestEl.innerText = guestScore
}

function addThreeG(){
    guestScore += 3
    guestEl.innerText = guestScore
}

function reset() {
    homeScore = 0
    guestScore = 0
    homeEl.innerText = homeScore
    guestEl.innerText = guestScore
}