function calc() {
    let s1 = Number(document.getElementById("s1").value);
    let s2 = Number(document.getElementById("s2").value);
    let s3 = Number(document.getElementById("s3").value);
    let s4 = Number(document.getElementById("s4").value);
    let s5 = Number(document.getElementById("s5").value);
    let total = s1 + s2 + s3 + s4 + s5;
    let avg = total / 5;
    let status = (s1 >= 50 && s2 >= 50 && s3 >= 50 && s4 >= 50 && s5 >= 50) ? "PASS" : "FAIL";
    let grade = "RA";
    if (status == "PASS") {
        if (avg >= 90) grade = "O";
        else if (avg >= 80) grade = "A+";
        else if (avg >= 70) grade = "A";
        else if (avg >= 60) grade = "B+";
        else grade = "B";
    }
    document.getElementById("tot").innerHTML = total;
    document.getElementById("avg").innerHTML = avg;
    document.getElementById("grd").innerHTML = grade;
    document.getElementById("sts").innerHTML = status;
}
