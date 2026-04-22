let output = document.getElementById("output");
let buttons = document.querySelectorAll("button");
//console.log(buttons);
let string=" ";
let arr = Array.from(buttons);

arr.forEach(button=>{
  button.addEventListener("click",(e)=>{
    if(e.target.innerHTML=="="){
      string=eval(string);
      output.value=string;
    }
    else if(e.target.innerHTML=="AC"){
      string=" ";
      output.value= string;
    }
    else if(e.target.innerHTML=="DEL"){
      string=string.slice(0,-1);
      output.value=string;
    }
    else{
      string+=e.target.innerHTML;
      output.value=string;
    }
  });
});



/*let output = document.getElementById("output");
let buttons = document.querySelectorAll("button");
let string = "";
let arr = Array.from(buttons);

arr.forEach(button => { // Renamed parameter to 'button' for clarity
  button.addEventListener("click", (e) => {
    
    // Use button.innerHTML directly since we are already in the loop
    let btnValue = button.innerHTML;

    if (btnValue == "=") {
      try {
        string = eval(string);
        output.value = string;
      } catch {
        output.value = "Error"; // Adds a safety check for invalid math
        string = "";
      }
    } 
    else if (btnValue == "AC") {
      string = "";
      output.value = string;
    } 
    else if (btnValue == "DEL") {
      string = string.toString().slice(0, -1);
      output.value = string;
    } 
    else {
      string += btnValue;
      output.value = string;
    }
  });
});*/