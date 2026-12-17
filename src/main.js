import './style.css'

const jsondb = 'http://localhost:3000/games'

async function betotes() {
  const res = await fetch(jsondb)
  const data = await res.json(res)

  data.forEach(Cards)
}

function Cards(games){
  const mainPlace = document.getElementById('app')
  
  const mainCardDiv = document.createElement('div')
  mainCardDiv.className = 'card'
  mainCardDiv.style = "width: 18rem;"

  const cardDivBody = document.createElement('div')
  cardDivBody.className = 'card-body'

  const cardTitle = document.createElement('h5')
  cardTitle.className = 'card-title'
  cardTitle.textContent = games.name

  const cardRating = document.createElement('h6')
  cardRating.className = 'card-subtitle mb-2 text-body-secondary'
  Math.round(Math.round(games.rating))
  if(Math.round(Math.round(games.rating))== 1){
    cardRating.textContent = '⭐'
  } else if(Math.round(Math.round(games.rating) == 2)){
    cardRating.textContent = '⭐⭐'
  } else if(Math.round(Math.round(games.rating) == 3)){
    cardRating.textContent = '⭐⭐⭐'
  } else if(Math.round(Math.round(games.rating) == 4)){
    cardRating.textContent = '⭐⭐⭐⭐'
  } else if(Math.round(Math.round(games.rating) == 5)){
    cardRating.textContent = '⭐⭐⭐⭐⭐'
  }
  if(games.rating >= '4.8'){
    mainCardDiv.style.background = "#90ee90"
  }else if (games.rating < '4'){
    mainCardDiv.style.background = "#E6E680 "
  }
  //link
  mainCardDiv.appendChild(cardDivBody)
  mainCardDiv.appendChild(cardTitle)
  mainCardDiv.appendChild(cardRating)
  mainPlace.appendChild(mainCardDiv)
}

betotes()