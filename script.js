
const input = document.querySelector("input");
const digits = document.querySelector(".digits");
const button = document.querySelector("button")
button.addEventListener("click", function(){
    digits.innerHTML="";
    for(let i=1;i<=Number(input.value);i++){
    const numbers = document.createElement("h1");
    numbers.style.height="60px";
    numbers.style.width = "60px";
    numbers.style.textAlign="center";
    let isPrime = true;
    if(i<=1){
        isPrime = false;
    }else{
        for(let j=2;j<i;j++){
            if(i % j === 0){
                isPrime=false;
            }
        }
    }
    if(isPrime){
        numbers.textContent=i;
        numbers.style.backgroundColor="red";
    }else if(i % 2 == 0){
        numbers.textContent = i;
        numbers.style.backgroundColor="green";

    }else{
        numbers.textContent = i;
        numbers.style.backgroundColor="yellow";

    }
    digits.appendChild(numbers)

    }
});

