function debounce(callback) {
    let timer;

    return function () {
        clearTimeout(timer);

        timer = setTimeout(callback, 500);
    };
}

function search() {
    console.log("Searching...");
}

const debounceSearch = debounce(search);

debounceSearch();
debounceSearch();
debounceSearch();
debounceSearch();
debounceSearch();
debounceSearch();
debounceSearch();