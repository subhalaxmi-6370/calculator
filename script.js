const display = document.getElementById("display");
const btns = document.querySelectorAll(".btn");

const lastResult = document.getElementById("lastResult");

let lastCalcuatedValue = JSON.parse(localStorage.getItem("lastCalcuatedValue"));
console.log(lastCalcuatedValue);

if(lastCalcuatedValue){
    console.log("Hello")
    lastResult.innerText= `Last result: ${lastCalcuatedValue}`;
}

btns.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        let btnVal = btn.getAttribute("data-value");
        console.log(btnVal);
        if(btnVal=="C"){
            clearDisplay()
        }else if(btnVal=="="){
            calculate()
        }else{
            appendDisplay(btnVal);
        }
    })
})


function clearDisplay(){
    display.value = ""
}

function appendDisplay(btnVal){
    display.value += btnVal
}

function calculate(){
    try {
        let result = eval(display.value);
        console.log(result)
        display.value = result
        lastResult.innerText = `Last result: ${result}`
        localStorage.setItem("lastCalcuatedValue",JSON.stringify(result));
    } catch (error) {
        display.value = "Error:invalid input"
    }
}
