/* Screens */

const screens =
  document.querySelectorAll(".screen");

/* Dots */

const dots =
  document.querySelectorAll(".dot");

/* Buttons */

const next =
  document.getElementById("next");

const prev =
  document.getElementById("prev");

/* Current Index */

let current = 0;

/* Show Screen */

function showScreen(index){

  screens.forEach((screen) => {

    screen.classList.remove("active");

  });

  dots.forEach((dot) => {

    dot.classList.remove("active");

  });

  screens[index]
    .classList.add("active");

  dots[index]
    .classList.add("active");

}

/* Next Button */

next.addEventListener("click", () => {

  current++;

  if(current >= screens.length){

    current = 0;

  }

  showScreen(current);

});

/* Prev Button */

prev.addEventListener("click", () => {

  current--;

  if(current < 0){

    current = screens.length - 1;

  }

  showScreen(current);

});