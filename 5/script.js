function bill() {
    let q1 = Number(document.getElementById("q1").value);
    let p1 = Number(document.getElementById("p1").value);
    let q2 = Number(document.getElementById("q2").value);
    let p2 = Number(document.getElementById("p2").value);
    let q3 = Number(document.getElementById("q3").value);
    let p3 = Number(document.getElementById("p3").value);
    let sub = (q1*p1) + (q2*p2) + (q3*p3);
    let disc = sub > 2000 ? sub * 0.10 : 0;
    let pay = sub - disc;
    document.getElementById("sub").innerHTML = sub;
    document.getElementById("disc").innerHTML = disc;
    document.getElementById("pay").innerHTML = pay;
}
