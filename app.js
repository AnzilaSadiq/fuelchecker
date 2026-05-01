function litrefuel() {
    let inp = document.getElementById("fuel").value.toLowerCase();
    let msg = document.getElementById("msg");

    if (inp === "") {
        msg.innerHTML = "Please enter fuel value";
        return;
    }

    let fuel = Number(inp);

    if (inp >= 0.25) {
        msg.innerHTML = "don't need to refuel";
    } else {
        msg.innerHTML = "Pleae refill!";
    }
}

litrefuel();