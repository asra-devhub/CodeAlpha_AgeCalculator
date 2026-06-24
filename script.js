function calculateAge(){

    let birthDate = document.getElementById("birthDate").value;


    if(birthDate === ""){
        document.getElementById("result").innerHTML =
        "Please select your date of birth";
        return;
    }


    let birth = new Date(birthDate);
    let today = new Date();


    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();


    if(days < 0){

        months--;

        let previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        days += previousMonth.getDate();

    }


    if(months < 0){

        years--;
        months += 12;

    }


    document.getElementById("result").innerHTML =
    `
    Your Age is:<br>
    ${years} Years,
    ${months} Months,
    ${days} Days
    `;

}