const button = document.getElementById("button");

function summation(){
    let arr = [];
    for (let i = 0; i <= 100; i++){
        arr[i] = i
    }

    let sum = 0;
    
    for (let i = 0 ; i < arr.length ; i++){
        if (arr[i] %2 == 0){
            sum += arr[i];
        }
    }
    console.log(sum)
}

button.addEventListener("click", summation);