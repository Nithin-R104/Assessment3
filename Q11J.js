function calculate() {
    let p = parseFloat(document.getElementById("p").value);
    let r = parseFloat(document.getElementById("r").value);
    let t = parseFloat(document.getElementById("t").value);

    let si = (p*r*t)/100;

    document.getElementById("result").innerHTML = "Simple Interest = " + si;
}