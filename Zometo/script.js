

/* Image slider */


// Mouse wheel
let image_container = document.querySelector(".img-container")

image_container.addEventListener("wheel", (evt)=>{
    evt.preventDefault();
    image_container.scrollLeft += evt.deltaY;
    image_container.computedStyleMap.scrollBehavior = "auto"
})

// Forward button

let forward_btn = document.querySelector(".forward")

forward_btn.addEventListener("click", ()=>{
    image_container.computedStyleMap.scrollBehavior = "smooth";
    image_container.scrollLeft += 200;
})

//Backword button

let backword_btn = document.querySelector(".backword")

backword_btn.addEventListener("click", ()=>{
    image_container.computedStyleMap.scrollBehavior = "smooth";
    image_container.scrollLeft -= 200;
})

/* Hamburger menu*/

let hemburger_menu = document.querySelector(".hemburer-menu")
let off_screen_menu = document.querySelector(".off-screan-menu")
let off_screen_menu_ul = document.querySelector(".off-screan-menu ul")
console.log(off_screen_menu_ul)

  hemburger_menu.addEventListener("click", ()=>{
        if(off_screen_menu.style.right == "-450px" && off_screen_menu_ul.style.display == "none"){
             off_screen_menu.style.right = "0"
             off_screen_menu_ul.style.display = "flex"
        }
        else{
            off_screen_menu.style.right = "-450px"
            off_screen_menu_ul.style.display = "none"
        }
       
    })

    /* logo scroll opacity less */

    let logo = document.querySelector(".nav .logo")
    let isScrolling; // timer variable

window.addEventListener('scroll', () => {
  // While scrolling → opacity 0.8
  logo.style.opacity = '0.6';

  // Clear the previous timer each time the user scrolls again
  clearTimeout(isScrolling);

  // When scrolling stops for 150ms → opacity back to 1
  isScrolling = setTimeout(() => {
    logo.style.opacity = '1';
  }, 150);
});