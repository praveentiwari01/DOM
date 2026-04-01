var btn = document.querySelector("#button");
var h3 = document.querySelector("h3");
var check = 0;

btn.addEventListener("click", function () {
    setTimeout(function(){
        if (check == 0) {
        h3.innerHTML = " Friends";
        h3.style.color = "Green";
        btn.innerHTML = "Remove friend";
        check = 1;
    } else {
        h3.innerHTML = "Stranger";
        h3.style.color = "Red";
        btn.innerHTML = "Add friend";
        check = 0;
    }
    },3000)
});
