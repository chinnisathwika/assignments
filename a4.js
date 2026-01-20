// ================= TASK 1 =================
// Cart Overview System

const cartItems = [
  { itemId: 101, itemName: "Laptop", cost: 60000, quantity: 1, inStock: true },
  { itemId: 102, itemName: "Mouse", cost: 800, quantity: 2, inStock: true },
  { itemId: 103, itemName: "Keyboard", cost: 1500, quantity: 1, inStock: false },
  { itemId: 104, itemName: "Monitor", cost: 12000, quantity: 1, inStock: true }
];

// filter() available items
const inStockItems = cartItems.filter(i => i.inStock);
console.log(inStockItems);

// map() → { name, totalCost }
const costBreakdown = cartItems.map(i => ({
  name: i.itemName,
  totalCost: i.cost * i.quantity
}));
console.log(costBreakdown);

// reduce() → total cart value
const totalCartValue = cartItems.reduce(
  (total, i) => total + i.cost * i.quantity,
  0
);
console.log(totalCartValue);

// find() Mouse
const mouseProduct = cartItems.find(i => i.itemName === "Mouse");
console.log(mouseProduct);

// findIndex() Keyboard
const keyboardIndex = cartItems.findIndex(i => i.itemName === "Keyboard");
console.log(keyboardIndex);



// ================= TASK 2 =================
// Student Results Monitor

const learners = [
  { rollNo: 1, studentName: "Ravi", score: 78 },
  { rollNo: 2, studentName: "Anjali", score: 92 },
  { rollNo: 3, studentName: "Kiran", score: 35 },
  { rollNo: 4, studentName: "Sneha", score: 88 },
  { rollNo: 5, studentName: "Arjun", score: 40 }
];

// filter() students who passed
const successfulLearners = learners.filter(l => l.score >= 40);
console.log(successfulLearners);

// map() assign grades
const learnersWithGrades = learners.map(l => {
  const grade =
    l.score >= 90 ? "A" :
    l.score >= 75 ? "B" :
    l.score >= 60 ? "C" : "D";
  return { ...l, grade };
});
console.log(learnersWithGrades);

// reduce() calculate average score
const averageScore =
  learners.reduce((sum, l) => sum + l.score, 0) /
  learners.length;
console.log(averageScore);

// find() score 92
const topScorer = learners.find(l => l.score === 92);
console.log(topScorer);

// findIndex() Kiran
const kiranIndex = learners.findIndex(l => l.studentName === "Kiran");
console.log(kiranIndex);



// ================= TASK 3 =================
// Payroll Management System

const employees = [
  { empId: 201, empName: "Amit", pay: 45000, department: "IT" },
  { empId: 202, empName: "Neha", pay: 60000, department: "HR" },
  { empId: 203, empName: "Rahul", pay: 75000, department: "IT" },
  { empId: 204, empName: "Pooja", pay: 30000, department: "Sales" }
];

// filter() IT department
const itEmployees = employees.filter(emp => emp.department === "IT");
console.log(itEmployees);

// map() add net pay
const salaryDetails = employees.map(emp => ({
  ...emp,
  netPay: emp.pay * 1.1
}));
console.log(salaryDetails);

// reduce() total salary payout
const salaryTotal = employees.reduce((sum, emp) => sum + emp.pay, 0);
console.log(salaryTotal);

// find() salary 30000
const lowestPaidEmployee = employees.find(emp => emp.pay === 30000);
console.log(lowestPaidEmployee);

// findIndex() Neha
const nehaIndex = employees.findIndex(emp => emp.empName === "Neha");
console.log(nehaIndex);



// ================= TASK 4 =================
// Movie Library Manager

const films = [
  { filmId: 1, movieTitle: "Inception", category: "Sci-Fi", score: 8.8 },
  { filmId: 2, movieTitle: "Joker", category: "Drama", score: 8.4 },
  { filmId: 3, movieTitle: "Avengers", category: "Action", score: 8.0 },
  { filmId: 4, movieTitle: "Interstellar", category: "Sci-Fi", score: 8.6 }
];

// filter() Sci-Fi category
const sciFiFilms = films.filter(f => f.category === "Sci-Fi");
console.log(sciFiFilms);

// map() title with rating
const filmTags = films.map(
  f => `${f.movieTitle} (${f.score})`
);
console.log(filmTags);

// reduce() average score
const meanRating =
  films.reduce((total, f) => total + f.score, 0) /
  films.length;
console.log(meanRating);

// find() Joker
const jokerFilm = films.find(f => f.movieTitle === "Joker");
console.log(jokerFilm);

// findIndex() Avengers
const avengersIndex = films.findIndex(f => f.movieTitle === "Avengers");
console.log(avengersIndex);



// ================= TASK 5 =================
// Banking Transaction Tracker

const transactions = [
  { txnId: 1, type: "credit", value: 5000 },
  { txnId: 2, type: "debit", value: 2000 },
  { txnId: 3, type: "credit", value: 10000 },
  { txnId: 4, type: "debit", value: 3000 }
];

// filter() credit transactions
const creditTxns = transactions.filter(txn => txn.type === "credit");
console.log(creditTxns);

// map() extract values
const txnValues = transactions.map(txn => txn.value);
console.log(txnValues);

// reduce() compute balance
const finalBalance = transactions.reduce((bal, txn) =>
  txn.type === "credit" ? bal + txn.value : bal - txn.value
, 0);
console.log(finalBalance);

// find() first debit transaction
const firstDebit = transactions.find(txn => txn.type === "debit");
console.log(firstDebit);

// findIndex() value 10000
const txnPos = transactions.findIndex(txn => txn.value === 10000);
console.log(txnPos);