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

button.addEventListener("click", function() {

    let name = document.getElementById("name").value;

    if (!validateName(name)){
        return ;
    }

    fetch(`https://api.agify.io?name=${encodeURIComponent(name)}`)
        .then(function(response) {

            if (!response.ok) {
                throw new Error("There is a problem in the Request");
            }

            return response.json();

        })
        .then(function({ name, age }) {

            alert(`Your name is: ${name}\nYour age is: ${age}`);

        })
        .catch(function(error) {
            alert(error);
        });
});