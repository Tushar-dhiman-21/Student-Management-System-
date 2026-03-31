let students=[];
let totalMarks=0;

function addStudent(){

    let name=document.getElementById("name").value;
    let age=document.getElementById("age").value;
    let marks=document.getElementById("marks").value.trim();
    let student={
     sname:name,    
     sage:age,
     smarks:marks
    }
    student.smarks=student.smarks.split(",").map(Number);
if(student.sname==""||student.sage==""||student.smarks==""){
alert("Please enter valid Student details!")


}
else{
students.push(student);

}
alert("Student joined successfully!");
document.getElementById("name").value="";
document.getElementById("age").value="";
document.getElementById("marks").value="";
console.log(students);
}


function displayStudents(){
let output = document.getElementById("output");
            output.textContent= "";

            if(students.length==0){
                output.textContent="No students added yet";
                return;
            }

            for(let i=0;i<students.length;i++){
                let ul=document.createElement("ul");
                let li= document.createElement("li");

                let arrMarks = students[i].smarks;
                let total = 0;

                for(let j=0;j< arrMarks.length; j++){
                    total=total+arrMarks[j];
                }
                totalMarks=total;
                let avg=(total/arrMarks.length).toFixed(2);
                let grade;

                if(avg>= 75&&avg<=100){
                    grade="A";
                } else if(avg>=60&&avg<75){
                    grade="B";
                } else if(avg>=50&&avg<60){
                    grade="C";
                } else {
                    grade="D";
                }

                li.textContent =(i+1)+". Name: "+students[i].sname+", Age: "+students[i].sage +", Total Marks: "+total+", Average: "+avg+", Grade: "+grade;
                ul.appendChild(li);
                output.appendChild(ul);
            }

}



function calculateAverage(){

            let allTotal = 0;
            for(let i=0;i<students.length;i++){
                let marksarr=students[i].smarks;
                
                let total=0;

                for(let j=0;j<marksarr.length;j++){
                    total=total+marksarr[j];
                }
                allTotal=allTotal+total;
            }

            let allAvg=(allTotal/students.length).toFixed(2);
            alert("Overall Students Average Marks = "+allAvg);

}