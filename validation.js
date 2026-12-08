function ValidateVacancyForm() {
    var flag1 = true, flag2 = true;

    if (document.forms["VacancyApplicationForm"]["fname"].value.trim() == "") {
        document.getElementById("fNameError").innerHTML =
            "Please enter your first name";
        flag1 = false;
    } else {
        document.getElementById("fNameError").innerHTML = "";
    }

    if (document.forms["VacancyApplicationForm"]["sname"].value.trim() == "") {
        document.getElementById("sNameError").innerHTML =
            "Please enter your last name";
        flag2 = false;
    } else {
        document.getElementById("sNameError").innerHTML = "";
    }
    var flag3 = true;

    if (!document.getElementById("ukResidentYes").checked &&
        !document.getElementById("ukResidentNo").checked) {
        document.getElementById("ukResidentError").innerHTML = "";
    }
    var flag4 = true;
    var telNo = document.forms["VacancyApplicationForm"]["telNo"].value.trim();

    if (telNo == "") {
        document.getElementById("telNoError").innerHTML =
            "Enter your telephone number";
        flag4 = false;
    } else if (!/^[0-9]+$/.test(telNo)) {
        document.getElementById("telNoError").innerHTML = "Numbers only";
        flag4 = false;
    } else if (telNo.length != 11 || telNo[0] != "0") {
        document.getElementById("telNoError".innerHTML =
            "Enter 11 digits starting with 0";
        flag4 = false;
    } else {
        document.getElementById("telNoError").innerHTML = "";
    }
    if (flag1 && flag2 && flag3 && flag4) {
        window.location.href = 
    }
    return false;
}