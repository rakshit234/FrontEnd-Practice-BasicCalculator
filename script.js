const btnEl = document.querySelectorAll("button");
const inputFieldEl = document.getElementById("result");
console.log(btnEl);

function clearResult(){
    inputFieldEl.value = 0;
}

function calculateResult(){
    inputFieldEl.value = eval(inputFieldEl.value);
}

function appendValue(buttonValue){
    if(buttonValue==='x') buttonValue = '*';
    if(inputFieldEl.value==='0') inputFieldEl.value='';
    inputFieldEl.value += buttonValue;
}

for (let i = 0; i < btnEl.length; i++) {
    btnEl[i].addEventListener("click",()=>{
        const buttonValue = btnEl[i].textContent;
        if(buttonValue==="C"){
            clearResult();
        }else if(buttonValue==="="){
            calculateResult();
        }else{
            appendValue(buttonValue);
        }
    });
};