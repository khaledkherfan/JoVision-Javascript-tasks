button1 = document.getElementById("button1");

button2 = document.getElementById("button2");

button3 = document.getElementById("button3");

button4 = document.getElementById("button4");

button5 = document.getElementById("button5");

function divideByThree(){
    let arr = []
    for(let i = 1 ; i <= 100; i++){
        arr[arr.length] = i
    }
    let result = arr.filter(function(number) {
        return number % 3 === 0
    });
    console.log(result)
}
button1.addEventListener("click", divideByThree);

function addNumbers(){
    let arr1 = [];
    for(let i = 0 ; i <= 100; i++){
        arr1[i] = i;
    }
    let arr2 = []
    for(let i = 100 ; i <= 150; i++){
        arr2[arr2.length] = i;
    }
    let result = arr1.concat(arr2);
    console.log(result);
}
button2.addEventListener("click", addNumbers);

function addThree(){
    let arr = [];
    for(let i = 0 ; i <= 100; i++){
        arr[arr.length] = i;
    }
    let result = arr.map(function(number){
        return number + 3
    });
    console.log(result);
}
button3.addEventListener("click", addThree);

function printSpecificNumbers(){
    let arr = [];
    for(let i = 0 ; i <= 100; i++){
        arr[arr.length] = i;
    }
    let result = arr.slice(20, 41);
    console.log(result);
}
button4.addEventListener("click", printSpecificNumbers);

function shuffleArray(array) { 
    for (let i = array.length - 1; i > 0; i--) { 
        let j = Math.floor(Math.random() * (i + 1)); 
        [array[i], array[j]] = [array[j], array[i]]; 
    } 
}
function shuffleAndSort(){
    let arr = [];
    for(let i = 0 ; i <= 100; i++){
        arr[arr.length] = i;
    }
    shuffleArray(arr);
    console.log("Shuffled Arrary :\n" + arr);
    
    arr.sort(function(a, b) {
        return a - b;
    });
    arr.reverse();
    console.log("Reversed Arrary :\n" + arr);
}

button5.addEventListener("click", shuffleAndSort);