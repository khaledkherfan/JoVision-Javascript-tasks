let button = document.getElementById("submit");

function validateName(name) {
    name = name.trim();
    if (name === "") {
        alert("Name is required!");
        return false;
    }
    if (!/^[a-zA-Z ]+$/.test(name)) {
        alert("Name must contain only letters and spaces!");
        return false;
    }
    return true;
}

function validateAge(age) {
    age = age.trim();
    if (age === "") {
        alert("Age is required!");
        return false;
    }
    if (!/^\d+$/.test(age)) {
        alert("Age must contain numbers only!");
        return false;
    }
    age = Number(age);
    if (age < 1 || age > 120) {
        alert("Age must be between 1 and 120!");
        return false;
    }
    return true;
}

button.addEventListener("click", function() {

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;

    if (!validateName(name) || !validateAge(age)) {
        return;
    }

    let person = {
        pName: name.trim(),
        pAge: Number(age),
        timestamp: new Date().toLocaleString()
    };

    const { pName, pAge, timestamp } = person;

    alert(`Your name is: ${pName}
Your age is: ${pAge}
Timestamp: ${timestamp}`);
});
