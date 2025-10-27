let counter_element = document.getElementById('counter');

function incrementCounter() {
    let counter_value = counter_element.textContent;
    let update_value = parseInt(counter_value) + 1;
    counter_element.textContent = update_value;
    if (update_value > 0) {
        counter_element.style.color = "green";
    } else if (update_value < 0) {
        counter_element.style.color = "red";
    } else {
        counter_element.style.color = "black";
    }
}

function decrementCounter() {
    let counter_value = counter_element.textContent;
    let update_value = parseInt(counter_value) - 1;
    counter_element.textContent = update_value;
    if (update_value > 0) {
        counter_element.style.color = "green";
    } else if (update_value < 0) {
        counter_element.style.color = "red";
    } else {
        counter_element.style.color = "black";
    }
}

function counterReset() {
    counter_element.textContent = 0;
    counter_element.style.color = "black";

}