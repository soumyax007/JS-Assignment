// Q6: Contest Score Judge
// score = 3a + b - 2c, apply rules, then PASS/FAIL.

var a = parseInt(prompt("Enter correct answers (a):"));
var b = parseInt(prompt("Enter partial answers (b):"));
var c = parseInt(prompt("Enter wrong answers (c):"));

var score = 3 * a + b - 2 * c;

if (score < 0) {
  score = 0;
}

if (a + b + c > 50) {
  score -= 10;
}

// score can go negative again after subtracting 10, keep as is per problem spec
var status = score >= 60 ? "PASS" : "FAIL";

alert(score + ", " + status);
