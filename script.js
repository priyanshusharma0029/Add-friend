const add = document.querySelector("#add");
const remove = document.querySelector("#remove");
const h4 = document.querySelector("h4");


add.addEventListener("click", function(){

    h4.innerText = "Friends";
    add.innerText = "Accepted";
    add.style.backgroundColor = "rgb(145, 112, 112)" ;
    remove.innerText = "Remove";   
});

remove.addEventListener("click", function(){
    remove.innerText = "Removed";
    h4.innerText = "Stranger";
    add.innerText = "Add friend";
    add.style.backgroundColor = "rgb(225, 54, 54)";
})
