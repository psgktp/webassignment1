function showStu() {
    let name = document.getElementById("stuName").value;
    if (name) {
        document.getElementById("stuResult").innerHTML = "Admission status for " + name + ": Pending Verification.";
    } else {
        document.getElementById("stuResult").innerHTML = "Please enter a student name.";
    }
}
