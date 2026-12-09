const buttons = document.querySelectorAll("button"); //gets a reference to all the buttons in the connected page

function randomize_button_background_image(button){
    const size = 100 + Math.random() * 100; //random values between 100 and 200% (Math.random() returns values 0-1)
    const x = Math.random() * 100;
    const y = Math.random() * 100;

    button.style.backgroundSize = `${size}%`; //sets the size of the button background images
    button.style.backgroundPosition = `${x}% ${y}%`; //sets the position of the button background images
};

for (const button of buttons) { //runs the for loop to execute the randomizer function every time the page is refreshed (when the script executes)
    randomize_button_background_image(button);
}