
    function Mostrar(){
        
         var cel = parseFloat(document.querySelector('.celsius').value)
         document.querySelector('.fahrenheit').value = ((cel*1.8) + 32).toFixed(2);
         document.querySelector('.kelvin').value = (cel + 273.15).toFixed(2);
        
         
            }

     function Mostrar2(){
       
        var fah = parseFloat(document.querySelector('.fahrenheit').value)
         document.querySelector('.kelvin').value = (fah + 273.15).toFixed(2);
         document.querySelector('.celsius').value = (fah - 273.15).toFixed(2);
                
                   }         


     function Mostrar3(){
       
        var kel = parseFloat(document.querySelector('.kelvin').value)
         document.querySelector('.fahrenheit').value = ((kel*1.8) + 32).toFixed(2);
         document.querySelector('.celsius').value = (kel - 273.15).toFixed(2);
                    
                       }
       function Mostrar4(){            
      document.querySelector('.celsius').value = ""
      document.querySelector('.fahrenheit').value = ""
      document.querySelector('.kelvin').value = ""
      
       }


                       

   

