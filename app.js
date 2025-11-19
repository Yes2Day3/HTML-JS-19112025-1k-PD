const weightInput = document.getElementById("weight")
const heightInput = document.getElementById("height")
const bmiConvert = document.getElementById("bmi-convert")
const outputField = document.getElementById("output")
const historyList = document.getElementById("history")

bmiConvert.addEventListener("click", clickHold)
function clickHold(){
    let height = heightInput.value / 100
    let BMI = weightInput.value / (height * height)
    let BMIStatus
    if(BMI < 18.5){
        BMIStatus = "(underweight)"
    }
    else if(BMI < 24.99){
        BMIStatus = "(normal weight)"
    }
    else if(BMI < 29.99){
        BMIStatus = "(slightly overweight)"
    }
    else{
        BMIStatus = "(overweight)"
    }
    outputField.innerHTML = `Your BMI is: ${BMI} ${BMIStatus}.`

    const historyListItem = document.createElement("li")
    historyListItem.innerHTML = `Your BMI is: ${BMI} ${BMIStatus}. weight: ${weightInput.value} kg, height: ${heightInput.value} cm`
    historyList.appendChild(historyListItem)
}
