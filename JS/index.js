//for search-bar 
const searchBar = document.querySelector(".search-bar");
const searchIcon = document.querySelector(".search-icon");
const searchText = document.querySelector(".search-bar .input p");
searchIcon.onclick = function() {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Search for restaurant and food";
    input.className = "search-input"; 
    searchText.replaceWith(input);
    input.focus(); 
}

// arrow buttons 
let arrows = document.querySelectorAll(".arrow");
let itemContainer = document.querySelector(".each-allitems");
arrows[0].onclick = function () {
    itemContainer.scrollLeft -= 200;
};
arrows[1].onclick = function () {
    itemContainer.scrollLeft += 200;
};

// for Restaurant page 
const cards = document.querySelectorAll(".items-price-loc");
cards.forEach(card => {
    card.addEventListener("click", () => {
        alert("Restaurant page coming soon");
    });
});
