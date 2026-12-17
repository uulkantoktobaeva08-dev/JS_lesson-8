// Function - declaration, expression. arrow 
greetUser("David","Florida")
 function greetUser(name, title){
    console.log("Hello" ,name);
    console.log("Welcome to", title);
    console.log("I'm very happy to see you!");
    console.log('----------------------------');
    
 }
 greetUser("Alisa", "Instagram")
 greetUser("john","Tiktok")
 greetUser("Mary","New York")
   //function - => 
const doHomwork=(assignmentNumber, title, hours)=>{
    console.log(`I did ${assignmentNumber} assignment`);
    console.log(`That was ${title} and I spent ${hours} hours`);
    console.log("----------------------------");
} 
doHomwork("2nd", "Reading", 4)
doHomwork("3rd", "Physics", 5)