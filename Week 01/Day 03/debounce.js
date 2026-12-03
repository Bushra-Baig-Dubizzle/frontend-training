function debounce(callback) {

    let timer;

    return function() {
        clearTimeout(timer);
console.log("debounce called......");
        timer = setTimeout(callback, 100);

    };
}

function searchCars() {
    console.log("Searching cars...");
}

let debounceSearch = debounce(searchCars);

debounceSearch(); //this is gone
debounceSearch();// same goes for this onne gets cancelled
debounceSearch();