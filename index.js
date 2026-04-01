const input=document.getElementById("input");
function ageCalculator(){
   const age=input.value;
   const today=new Date();
     let year=new Date(age);
   if(age==""){
    alert("enter the age")
   }
   else if(year.getFullYear()>today.getFullYear()){
      alert("Invalid date");
   }
   else{
     let currentYear=today.getFullYear()-year.getFullYear();;
     let currentDate=today.getDate()-year.getDate();;
     let currentMonth=today.getMonth()-year.getMonth();;
     const display=document.getElementById('age');
     display.classList.add('display');
     display.innerHTML=`
     <h3>You are ${currentYear} years ${currentMonth} month ${currentDate} days old</h3>
     `
   }
}