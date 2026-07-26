const screen = document.getElementById("screen");

function dis(idx) {
    if (idx == "c"){
        screen.textContent = "";
    }
    else if (idx == "ce"){
        screen.textContent = screen.textContent.slice(0, -1);
    }
    else{
        if(idx != "="){
            screen.textContent = screen.textContent + idx;
            console.log("dupa " + typeof(idx));
        }
    }

}
