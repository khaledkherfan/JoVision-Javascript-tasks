button = document.getElementById("button");

function getResponse(){
    fetch("https://api.ipify.org/")
    .then(function(response){
        if (!response.ok){
            throw new Error("There is a problem in the Request");
        }
        return response.text();
    }).then(function(data){
        button.innerText = data;
    }).catch(function(error){
        button.innerText = "Error" + error;
    });
}

button.addEventListener("click", getResponse);