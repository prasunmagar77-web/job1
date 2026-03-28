const para = document.getElementById("para");

function handleclick(e) {
    if (para.innerText === "0") {
        para.innerText = e;
        return;
    }
    else {
        para.append(e);
    }
}

function handleclear(e) {
    para.innerText = "0"
}

function handleCalculate() {
    para.innerText = eval(para.innerText);
}
