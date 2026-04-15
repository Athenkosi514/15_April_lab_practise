const student= {

    name: "Inoccent",
    age : 22,
    course: "Business Information Technology",
    subject: ["DSW","BAY"]
};


function showstudent(){


    console.log("Name: " + student.name),
    console.log("Age: " + student.age),
    console.log("Course: " + student.course),
    console.log("subjec: " + student.subject.join(","))
    console.log("")
}




// add subjects

function addsubjects(subject ){
    student.subject.push(subject),
    console.log(subject + " Added")
}




// add check age
function checkAge(){

    if(student.age < 18){
        console.log("You are under Age!");
    } 
    else {
        console.log("Adult!!");
    };
       
}
showstudent();
checkAge();
addsubjects("IFS",);
addsubjects("CMN");
showstudent();

