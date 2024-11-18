<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="firstjava script.js">
        // var rollno = 67;
        // console.log(rollno);


    </script>
</head>
<body>
    <h1>This is first java script program</h1>
    <script>
         var rollno = 67;
        console.log(rollno);
        // document.write(rollno);
        document.write("<h1>arthemetic operators</h1>");

        var num1 = 5;
        var num2 = 10;
        var add=num1+num2;
        var sub=num1-num2
        var modulus=num1%num2
        var pow=num1*num2
        var div=num1/num2
        var exp=num1**num2
        
        document.write("the sum of two numbers is: "+ add+"<br>");
        document.write("The diiference of two numbers is:"+ sub +"<br>");
        document.write("The modulus of numbers is:"+ modulus + "<br>");
        document.write("The pow of numbers is:"+ pow+ "<br>");
        document.write("The div of numbers is:"+ div + "<br>");
        document.write("the exp of number is:"+  exp +"<br>");
        document.write(num1++ +"<br>");
        document.write(num1+"<br>");
        document.write(num1++ +"<br>");
        document.write(num1+"<br>");
        document.write (num2-- +"<br>");
        document.write(num2 +"<br>");
        document.write(--num2 +"<br>");
        // document.write(num2 +"<br>");
       
        document.write("<h1>comparison  operators</h1>");
        var a = 4;
        var b = "4";
        document.write((a==b )+ "<br>");
        document.write((a!=b) + "<br>");
        document.write((a===b) + "<br>");
        document.write((a!==b) + "<br>");


        document.write("<h1>logical operator</h1>");
        var c = 5;
        var d = '6';
        document.write((c>d && c<d)+ "<br>");
        document.write((c>d || c<d)+ "<br>");
        
        document.write("<h1>Ternary operators</h1");
        var age=6;
        var res=(age>=18)?"adult":"Minor";
        document.write(res+"<br>");
        var marks=89;
        var mn=(marks>=80)?"pass":"fails";
        document.write(mn);
        if(marks>90){
            document.write("Grade A");
        }
        else if(marks<90 && marks>=80){
            document.write("Grade B");
        }
        else{
            document.write("not qualified")
        }




    </script>

    
</body>
</html>























document.write("<h1>if elseif statment</h1>");
var marks=60;
if marks(marks>=90){
    document.write("Grade a");
}
else if (marks<90 && marks>=80){
    document.writ("Grade b");
}
else {
    document.write("Not qualified);
}