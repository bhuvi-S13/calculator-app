const display = document.getElementById("display");
function appendtodis(input){
    display.value += input;

}
function cleardis(){
    display.value = "";
}
function cals(){
    try{
    display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }


}

