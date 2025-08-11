// .....................................Creating An Array of Objects......................................................
const studentmanagement = [
    { name: 'mohsin', rollno: 1 },
    { name: 'movahid', rollno: 2 },
    { name: 'zahid', rollno: 3 },
    { name: 'zainab', rollno: 4 },
    { name: 'haseeb fayaz', rollno: 5 }

];
// .......................................Searching Student using Find method............................................
let res1 = document.getElementById('result1');
function findstudent() {
    let res1 = document.getElementById('result1');
    let user1 = document.getElementById('inp1').value.toLowerCase();

    var result = studentmanagement.find(function (student) {
        return student.name === `${user1}`
    });
    if (user1.trim() === "") {
        res1.innerText = 'Enter valid data';
    }
    else if (result)
        res1.innerText = 'Student Found Sucessfully';
    else
        res1.innerText = 'Student Not Found ';
}
//....................................Add student using push method in array of objects...................................

function adduser() {
    // let res1 = document.getElementById('result1');
    let newname = document.getElementById('inp2').value;
    let newrollno = +document.getElementById('inp3').value;
    if (newname.trim() === '') {
        alert('Enter valid data first');
    }
    else {
        studentmanagement.push({ name: newname, rollno: newrollno })
        // console.log(`new Student added sucessfully name:  ${newname} rollno:${newrollno}`);
        res1.innerText = `Student added sucessfully name:  ${newname} rollno:${newrollno}`;
    }
    for (let i = 0; i < studentmanagement.length; i++) {
        let res = document.getElementById('result');
        res.innerText += (`student  ${[i + 1]} : Name is: ${studentmanagement[i].name} Rollno:${studentmanagement[i].rollno}\n`);

    }
}
// ...............................delete student using find and filter method...............................................
let delres = document.getElementById('delres');
let res3 = document.getElementById('new');
function deleteuser() {

    let user2 = +document.getElementById('inp4').value;

    let delstudent = studentmanagement.find(function (std) {
        return std.rollno === user2;
    });


    if (delstudent) {

        let del = studentmanagement.filter(function (std1) {
            return std1.rollno !== user2;
        });
        // let arr2=[...del]
        res3.innerText='List of Students After Deletion:\n Student Name:  '
        if (del) {
            delres.innerText = `Rollno: ${user2} student has been deleted sucessfully `;
            for (var k = 0; k < del.length; k++) {
                res3.innerText += `${del[k].name.toUpperCase()} and RollNo:  ${del[k].rollno}\n`;
            }
        }
    }
    else {
        res1.innerText = 'No student with this rollno ';
    }

}




// ........................................Display Total Students.........................................................
function display(){
    let display=document.getElementById('display');
     display.innerText='List of Students:\n Student Name:'
      for (var l = 0; l < studentmanagement.length; l++) {
                display.innerText += `${studentmanagement[l].name.toUpperCase()} and RollNo:  ${studentmanagement[l].rollno}\n`;
            }
}
