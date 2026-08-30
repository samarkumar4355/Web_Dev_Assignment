const display = document.getElementById("display");      // Input box ko select kiya

const buttons = document.querySelectorAll("button");     // Sabhi buttons ko select kiya

buttons.forEach(function(button) {                       // Har button par loop

    button.addEventListener("click", function() {        // Button par click event

        if (button.innerText == "C") {

            display.value = "";                          // Display clear

        }else if (button.innerText == "DEL") {

          display.value = display.value.slice(0, -1);

        }else if (button.innerText == "=") {

            // Calculation

             try {
                display.value = eval(display.value);
            } catch {
                display.value = "Error";
            }
        
        } else {

            display.value = display.value + button.innerText; // Display me value add

        }

    });

});