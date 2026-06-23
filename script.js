var age = 12;
alert(age);

var visitNumber = 14;
alert("you have visited this site " + visitNumber + " times");

var birthyear =2014;
document.write("my birth year is " + birthyear + "<br>");
document.write("Data type of my declared variable is " + typeof(birthyear) + "<br><br>");

var visitorName = prompt("Enter your name");
var productTitle = prompt("Enter product title");
var quantity = prompt("Enter quantity");
document.write(visitorName + " ordered " + quantity + " " + productTitle + "(s) on XYZ Clothing store");
var firstName, lastName, age;
// var a = myVar;
// var b = _user123;
// var c = $price;
// var d = camelCaseName;
// var e = total_amount;

// var f =1stName; (Cannot start with a number)
// var g = my-variable; (Hyphens are not allowed)
// var h = var; (Cannot use JS reserved keywords)
// var i = user name; (Spaces are not allowed)
// var j = alert!; (Special characters except $ and _ are not allowed)

document.write("<h1>Rules for naming JS variables</h1><br>");

document.write("Variable names can only contain letters, numbers, $ and _. For example : $my_1stVariable<br>");
document.write("Variable must begin with a letter, $ or _. For example : $name, _name or name<br>");
document.write("Variable names are case sensitive<br>");
document.write("Variable names should not be JS keywords<br>");
var num1 = 3;
var num2 = 5;

var sum = num1 + num2;
var diff = num1 - num2;
var prod = num1 * num2;
var div = num1 / num2;
var mod = num1 % num2;

document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>");
document.write("Subtraction of " + num1 + " and " + num2 + " is " + diff + "<br>");
document.write("Multiplication of " + num1 + " and " + num2 + " is " + prod + "<br>");
document.write("Division of " + num1 + " and " + num2 + " is " + div + "<br>");
document.write("Modulus of " + num1 + " and " + num2 + " is " + mod + "<br><br>");

var myVar;
document.write("Value after variable declaration is: " + myVar + "<br>");

myVar = 5;
document.write("Initial value: " + myVar + "<br>");

myVar++;
document.write("Value after increment is: " + myVar + "<br>");

myVar = myVar + 7;
document.write("Value after addition is: " + myVar + "<br>");

myVar--;
document.write("Value after decrement is: " + myVar + "<br>");

var remainder = myVar % 3;
document.write("The remainder is : " + remainder + "<br><br>");

var ticketPrice = 600;
var totalTickets = 5;
var totalCost = ticketPrice * totalTickets;

document.write("Total cost to buy " + totalTickets + " tickets to a movie is " + totalCost + "PKR<br><br>");

var tableNum = 4;
document.write("Table of " + tableNum + "<br>");
for (var i = 1; i <= 10; i++) {
    document.write(tableNum + "x" + i + "=" + (tableNum * i) + "<br>");
}
document.write("<br>");

var celsius = 25;
var fahrenheitFromC = (celsius * 9 / 5) + 32;
document.write(celsius + "<sup>o</sup>C is " + fahrenheitFromC + "<sup>o</sup>F<br>");

var fahrenheit = 70;
var celsiusFromF = (fahrenheit - 32) * 5 / 9;
document.write(fahrenheit + "<sup>o</sup>F is " + celsiusFromF + "<sup>o</sup>C<br><br>");

document.write("<h1>Shopping Cart</h1>");
var priceItem1 = 650;
var priceItem2 = 100;
var qtyItem1 = 3;
var qtyItem2 = 7;
var shippingCharges = 100;

var totalCartCost = (priceItem1 * qtyItem1) + (priceItem2 * qtyItem2) + shippingCharges;

document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + qtyItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + qtyItem2 + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + totalCartCost + "<br><br>");

document.write("<h1>Marks Sheet</h1>");
var totalMarks = 980;
var marksObtained = 804;
var percentage = (marksObtained / totalMarks) * 100;

document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%<br><br>");

document.write("<h1>Currency in PKR</h1>");
var totalPKR = (10 * 104.80) + (25 * 28);
document.write("Total Currency in PKR: " + totalPKR + "<br><br>");

var initialNum = 10;
var finalResult = ((initialNum + 5) * 10) / 2;

document.write("<h1>Age Calculator</h1>");
var currentYear = 2026;
var birthYear = 2014;
var calculatedAge = currentYear - birthYear;

document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYear + "<br>");
document.write("Your Age is: " + calculatedAge + "<br><br>");

document.write("<h1>The Geometrizer</h1>");
var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area + "<br><br>");

document.write("<h1>The Lifetime Supply Calculator</h1>");
var favSnack = "chocolate chip";
var currentAge = 12;
var maxAge = 65;
var amountPerDay = 3;

var totalSnacksRequired = (maxAge - currentAge) * 365 * amountPerDay;

document.write("Favourite Snack: " + favSnack + "<br>");
document.write("Current age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + amountPerDay + "<br>");
document.write("You will need " + totalSnacksRequired + " " + favSnack + " to last you until the ripe old age of " + maxAge);
var a = 10;
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write(".................................................<br><br>");

document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br><hr>");

var varA = 2, varB = 1;

var result = --varA - --varB + ++varB + varB--;

document.write("a is ??<br>"); 
document.write("b is ??<br>");
document.write("result is ??<br><br>");

// Actual outputs for assignment completion:
document.write("<b>Actual Values after execution:</b><br>");
document.write("a = " + varA + "<br>");
document.write("b = " + varB + "<br>");
document.write("result = " + result + "<br><br><hr>");

var userName = prompt("Please enter your name:");
if (userName !== null && userName !== "") {
    alert("Hello " + userName + "! Welcome to our website.");
} else {
    alert("Hello User! Welcome to our website.");
}


var tableInput = prompt("Enter a number to display its multiplication table:", 5);

var numTable = parseInt(tableInput) || 5;

document.write("<h3>Multiplication Table of " + numTable + "</h3>");
for (var i = 1; i <= 10; i++) {
    document.write(numTable + " x " + i + " = " + (numTable * i) + "<br>");
}
document.write("<br><hr>");

var sub1 = prompt("Enter first subject name:", "English");
var sub2 = prompt("Enter second subject name:", "Math");
var sub3 = prompt("Enter third subject name:", "Urdu");

var totalMarksEach = 100;

var marks1 = parseInt(prompt("Enter obtained marks for " + sub1 + ":", 54)) || 0;
var marks2 = parseInt(prompt("Enter obtained marks for " + sub2 + ":", 69)) || 0;
var marks3 = parseInt(prompt("Enter obtained marks for " + sub3 + ":", 48)) || 0;

var per1 = (marks1 / totalMarksEach) * 100;
var per2 = (marks2 / totalMarksEach) * 100;
var per3 = (marks3 / totalMarksEach) * 100;

var totalAllSubjects = totalMarksEach * 3;
var totalObtainedAll = marks1 + marks2 + marks3;
var totalPercentageAll = (totalObtainedAll / totalAllSubjects) * 100;

document.write("<table border='0' cellpadding='5' cellspacing='0'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");

document.write("<tr><td>" + sub1 + "</td><td>" + totalMarksEach + "</td><td>" + marks1 + "</td><td>" + per1 + "%</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>" + totalMarksEach + "</td><td>" + marks2 + "</td><td>" + per2 + "%</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>" + totalMarksEach + "</td><td>" + marks3 + "</td><td>" + per3 + "%</td></tr>");

document.write("<tr><td></td><td><b>" + totalAllSubjects + "</b></td><td><b>" + totalObtainedAll + "</b></td><td><b>" + totalPercentageAll.toFixed(0) + "%</b></td></tr>");
document.write("</table>");
