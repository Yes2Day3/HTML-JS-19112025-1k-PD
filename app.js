const weightInput = document.getElementById("weight")
const heightInput = document.getElementById("height")
const bmiConvert = document.getElementById("bmi-convert")
const outputField = document.getElementById("output")

bmiConvert.addEventListener("click", clickHold)
function clickHold(){
    let BMI = weightInput.value / (heightInput.value * heightInput.value)
    let BMIStatus
    if(BMI < 18.5){
        BMIStatus = "(underweight)"
    }
    if(BMI < 24.99){
        BMIStatus = "(normal weight)"
    }
    if(BMI < 29.99){
        BMIStatus = "(slightly overweight)"
    }
    else{
        BMIStatus = "(overweight)"
    }
    outputField.innerHTML = `Your BMI is: ${BMI} ${BMIStatus}`
}
