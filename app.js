var Name = prompt("Enter your Name: ")
var num1 = +prompt("Enter your English Marks: ")
var num2 = +prompt("Enter your Urdu Marks: ")
var num3 = +prompt("Enter your Islamiat Marks: ")
var num4 = +prompt("Enter your Biology Marks: ")
var num5 = +prompt("Enter your Computer Marks: ")

var totalenglish = Number("100")
var totalurdu = Number("100")
var totalislamiat = Number("50")
var totalbiology = Number("100")
var totalcomputer = Number("100")

// document.writeln("English" + num1);
// document.writeln("Urdu" + num2);
// document.writeln("Islamiat" + num3);
// document.writeln("Biology" + num4);
// document.writeln("Computer" + num5);
var ObtainedMarks = num1 + num2 + num3 + num4 + num5
var TotalMarks = 450 

var percentage = (ObtainedMarks / TotalMarks * 100).toFixed(2)


document.write("<table border='1px'> <tr> <th colspan='4'> Name: " + Name + " </th> </tr> <tr> <th rowspan='2'> S.No.</th> <th rowspan='2'> Subjects </th> <th colspan='2' > Marks </th>  </tr><tr><th> Obtained Marks </th> <th> Total Marks </th></tr><tr align='center' > <th>1</th> <td>English</td> <td> " + num1 + " </td> <td> "+totalenglish+"</td> </tr> <tr align='center'> <th>2</th> <td>Urdu</td> <td> " + num2 + " </td> <td> "+totalurdu+" </td> </tr> <tr align='center'> <th>3</th> <td>Islamiat</td> <td> " + num3 + " </td> <td> "+totalislamiat+" </td> </tr> <tr align='center'> <th>4</th> <td>Biology</td> <td> " + num4 + " </td> <td> "+totalbiology+" </td> </tr> <tr align='center'> <th>5</th> <td>Computer</td> <td> " + num5 + " </td> <td> "+totalcomputer+" </td> </tr></table><br>")

// document.write("Percentage: "+ percentage)

var grade;

if (percentage>=80 && percentage <= 100 ){
    grade="A+"
} else if (percentage>=70 && percentage < 80 ){
    grade="A"
} else if (percentage>=60 && percentage < 70 ){
    grade="B"
} else if (percentage>=50 && percentage < 60 ){
    grade="C"
} else if (percentage>=40 && percentage < 50 ){
    grade="D"
} else if (percentage>=30 && percentage < 40 ){
    grade="E"
} else if (percentage < 30  && percentage >=0 ){
    grade="F"
}             

if (grade == undefined ){
    document.write("Invalid Percentage")
}else if (num3 > totalislamiat){
    document.write("Invalid Islamiat Marks ")
}else if (num1 == 0){
    document.write("<table style='border-collapse: collapse;'> <tr> <th>Grade:</th> <td style='border:1px solid black;'> F </td> &nbsp;&nbsp; <th> Percentage:</th> <td style='border:1px solid black'>"+percentage+"</td> </tr></table>") 
}else if (num2 == 0){
    document.write("<table style='border-collapse: collapse;'> <tr> <th>Grade:</th> <td style='border:1px solid black;'> F </td> &nbsp;&nbsp; <th> Percentage:</th> <td style='border:1px solid black;'>"+percentage+"</td> </tr></table>")
}else if (num3 == 0){
    document.write("<table style='border-collapse: collapse;'> <tr> <th>Grade:</th> <td style='border:1px solid black;'> F </td> &nbsp;&nbsp; <th> Percentage:</th> <td style='border:1px solid black;'>"+percentage+"</td> </tr></table>")
}else if (num4 == 0){
    document.write("<table style='border-collapse: collapse;'> <tr> <th>Grade:</th> <td style='border:1px solid black;'> F </td> &nbsp;&nbsp; <th> Percentage:</th> <td style='border:1px solid black;'>"+percentage+"</td> </tr></table>")
}else if (num5 == 0){
    document.write("<table style='border-collapse: collapse;'> <tr> <th>Grade:</th> <td style='border:1px solid black;'> F </td> &nbsp;&nbsp; <th> Percentage:</th> <td style='border:1px solid black;'>"+percentage+"</td> </tr></table>")
}
else{
    document.write("<table style='border-collapse: collapse;'> <tr> <th>Grade Total:</th> <td style='border:1px solid black;'> "+ObtainedMarks+"/"+TotalMarks+" </td> &nbsp;&nbsp; <th> Percentage:</th> <td style='border:1px solid black;'>"+percentage+"</td> &nbsp;&nbsp; <th>Grade:</th><td style='border:1px solid black;'>"+grade+"</td></tr></table>")
}   
