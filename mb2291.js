const btn = document.getElementById("vibe");  
const mainSection = document.getElementById("spinner");  
const points = document.getElementById("points");   
const hint = document.getElementById("hints"); 
const gone = document.getElementById("congratsBox"); 
const playAgain = document.getElementById("playAgain");
const guessSlot = document.querySelector("ul"); 




let random = Math.ceil(Math.random()*100); 
let fit = Math.ceil(Math.random()*10);  
let cry = Math.ceil(Math.random()*1000); 
let state = {  
    wrongAnswer: 0

}   
let hunState = { 
    notAnswer: 0
}
let tenState = { 
    failedAnswer: 0
}
let enable = document.getElementById("optional");  







btn.addEventListener("click", () => { 
    const select = document.querySelector(".wrap");   
    const made = document.querySelector(".shape2")
    select.classList.add("hidden");  
    made.classList.remove("hidden")    
    
    

 
const numOption = document.querySelector('input[name="option"]:checked').value;    
 document.getElementById("quote").innerHTML = getNum(numOption)
 


  

  

});    




mainSection.addEventListener("click", function(){   
    
    

    const numOption = document.querySelector('input[name="option"]:checked').value;  
    const input = document.getElementById("fname").value;    
    
    if(isNaN(input) || input === ''){ 
        hint.innerHTML ="Please enter a valid number" 
        return;
    }
   
    
     
       document.innerHTML = getNum(numOption, input)   
       

      

   
});  

playAgain.addEventListener("click", resetGame)  



enable.addEventListener("change", () => { 
    btn.disabled = false;
})


  

function getNum(op, input) {   


    
    if(op == "100"){     
        points.textContent = "7";
        if(input >= 1 && input <= 100){  

        if(input == random){ 
            hint.textContent = "Correct. Well done!"  
            points.textContent = 7 - tenState.failedAnswer
            checkmate() 
            guessRecord(input)

 
        } if(input < random){   
            tenState.failedAnswer++ 
            points.textContent = 7 - tenState.failedAnswer
            hint.textContent = "Too low. Try again!"  
            checklogic() 
            guessRecord(input)
            
        }
         if(input > random){   
            tenState.failedAnswer++
            points.textContent = 7 - tenState.failedAnswer
            hint.textContent = "Too high. Try again!" 
            checklogic()   
            guessRecord(input)
           
        }  

    } else if(input < 1 || input > 100) { 
        hint.textContent = "Enter number between 1 and 100" 
        points.textContent = 7 - tenState.failedAnswer
    }
    
        
        return "Enter number between 1 and 100"; 
    }  
   
    if(op == "10"){     
        points.textContent = "3";  
        
        
        if(input >= 1 && input <= 10){ 
          

          
        if(input == fit){   
            hint.textContent = "Correct. Well done!"  
            points.textContent =  3 - state.wrongAnswer  
             checkmate() 
             guessRecord(input)
            
            
            
        } if(input < fit){  
            state.wrongAnswer++  
            points.textContent = 3 - state.wrongAnswer    
            hint.textContent = "Too low. Try again!"  
            checklogic() 
            guessRecord(input)
            

            
        }
         if(input > fit){  
            state.wrongAnswer++  
            points.textContent = 3 - state.wrongAnswer   
            hint.textContent = "Too high. Try again!" 
            checklogic() 
            guessRecord(input)
            
            

        }     
     
    
    } else if(input < 1 || input > 10){ 
        hint.textContent = "Enter number between 1 and 10"  
        points.textContent = 3 - state.wrongAnswer
        
    }
    
    
       return "Enter number between 1 and 10";
    } 
    
   

if(op == "1000"){     
    points.textContent = "10";
    
    if(input >= 1 && input <= 1000){  

    
    if(input == cry){ 
        hint.textContent = "Correct. Well done!"  
        points.textContent =  10 - hunState.notAnswer
        checkmate() 
        guessRecord(input) 
        
            
    } if(input < cry){ 
        hunState.notAnswer++
       points.textContent = 10 - hunState.notAnswer
       hint.textContent = "Too low. Try again!" 
       checklogic() 
       guessRecord(input)
    }
     if(input > cry){  
        hunState.notAnswer++
        points.textContent = 10 - hunState.notAnswer
      hint.textContent = "Too high. Try again!"  
      checklogic() 
      guessRecord(input)

    }  
   
       
}  
  else if(input < 1 || input > 1000) { 
    hint.textContent = "Enter number between 1 and 1000" 
    points.textContent = 10 - hunState.notAnswer
}

   return "Enter number between 1 and 1000"
   
    }    
      
   

}

   
  

function checklogic(){  
    if(state.wrongAnswer == 3) {    
       gone.textContent = "No more guesses left." 
       document.body.classList.add("overlay-open") 
       
       
    } 

    if(hunState.notAnswer == 10){  
        gone.textContent = "No more guesses left." 
       document.body.classList.add("overlay-open")
        
    } 
     
    if(tenState.failedAnswer == 7){  
        gone.textContent = "No more guesses left." 
       document.body.classList.add("overlay-open")
        
    } 
} 

   function checkmate(){ 
    
        gone.textContent = "Congratulations!"  
        document.body.classList.add("overlay-open") 
    

    }





function resetGame(){  
    document.body.classList.remove("overlay-open") 
    window.location.reload()
    

    
    } 

 
    function guessRecord(){    
        const spell = document.createElement("li");  
        const input = document.getElementById("fname").value; 
        spell.innerHTML = input 
        guessSlot.appendChild(spell);
           
        


    }  



    
 
   

   


