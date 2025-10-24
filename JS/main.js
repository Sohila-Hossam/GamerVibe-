const category = document.querySelectorAll(".nav-link");
const row = document.getElementById("row");
const details = document.getElementById("details");

async function gamesByCatagory(category = "shooter") {
    const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'f6b82cc5f4mshe9ef7f8de526619p17fff5jsnc2097efb0063',
            'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
        }
    };
    try {
        const response = await fetch(url, options);
        const result = await response.json();
        console.log(result);
        displayCards(result);
    } catch (error) {
        console.error(error);
    }
}
category.forEach(function (category) {
    category.addEventListener("click", function () {
        gamesByCatagory((category.innerHTML).toLowerCase());
        document.querySelector(".active").classList.remove("active");
        category.classList.add("active");
    })
})

gamesByCatagory()

function displayCards(res) {
    let box = "";
    for (let i = 0; i < res.length; i++){
        box+=`<div class="col-lg-3">
                    <div class="card" style="width: 18rem;" onclick="displaydetails(${res[i].id})">
                        <img src=${res[i].thumbnail} class="card-img-top" alt="...">
                        <div class="card-body">
                            <h5 class="card-title">${res[i].title}</h5>
                            <p class="card-text">${res[i].short_description}</p>
                        </div>
                    </div>
                </div>`
    }
    row.innerHTML = box;
}

async function ReturnDetailsFromSpecificGame(id) {
    const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'f6b82cc5f4mshe9ef7f8de526619p17fff5jsnc2097efb0063',
            'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();
        console.log(result);
        details.innerHTML =`<div class="container alert alert-dismissible fade show" role="alert">
                    <div class="d-flex justify-content-between text-center">
                        <div class="d-flex align-items-center w-50 px-3 ">
                            <img src="${result.thumbnail}" alt="">
                        </div>
                        <div class="w-50">
                            <h2><i>${result.title}</i></h2>
                            <p>${result.description}</p>
                        </div>
                    </div>
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>`
        
    } catch (error) {
        console.error(error);
    }
}
// ReturnDetailsFromSpecificGame();


function displaydetails(obj) {
    ReturnDetailsFromSpecificGame(obj);
}

