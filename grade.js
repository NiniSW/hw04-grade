// grade.js - grade for a score from 0 to 100
const score = 95; // ვამოწმებთ 95-ზე, რომ დავრწმუნდეთ A-ს იღებს და არა B-ს
let grade;

// (91 -> 81 -> 71 -> 61 -> 51)
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

// ternary ოპერატორით სტატუსის მინიჭება (გამსვლელი ქულაა 51)
const status = score >= 51 ? "passed" : "not passed";

console.log(`Score: ${score}`);
console.log(`Grade: ${grade} (${status})`);

// switch შეფასების grade მოკლე შეტყობინებისთვის
switch (grade) {
  case "A":
    console.log("Excellent work!");
    break;
  case "B":
    console.log("Very good job!");
    break;
  case "C":
    console.log("Good effort, keep going.");
    break;
  case "D":
    console.log("Satisfactory, you can do better.");
    break;
  case "E":
    console.log("Barely passed, study harder.");
    break;
  case "F":
    console.log("Failed. Better luck next time.");
    break;
  default:
    console.log("Invalid grade.");
    break;
}



