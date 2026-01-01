// Set initial font size
let fontSize = 16;

// Function to increase font size
function increaseFont() {
    fontSize += 2; // increase by 2px
    document.getElementById("text").style.fontSize = fontSize + "px";
}

// Function to decrease font size
function decreaseFont() {
    if (fontSize > 8) { // prevent text from becoming too small
        fontSize -= 2; // decrease by 2px
        document.getElementById("text").style.fontSize = fontSize + "px";
    }
}