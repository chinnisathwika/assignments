// ================= PRACTICE TASK 1 =================
// User Access Status Checker

let isUserLoggedIn = true;
let isProfileComplete = false;

let userStatus;

if (!isUserLoggedIn) {
    userStatus = "Please login";
}
else if (!isProfileComplete) {
    userStatus = "Complete your profile";
}
else {
    userStatus = "Welcome back!";
}

console.log("Result:", userStatus);



// ================= PRACTICE TASK 2 =================
// Course Cost Category

let courseFee = 1299;
let courseCategory;

if (courseFee < 500) {
    courseCategory = "Budget Course";
}
else if (courseFee >= 500 && courseFee <= 1000) {
    courseCategory = "Standard Course";
}
else {
    courseCategory = "Premium Course";
}

console.log("Course Type:", courseCategory);



// ================= PRACTICE TASK 3 =================
// Enrollment Status Validator

let hasPaid = true;
let hasCompletedBasics = false;

// Ternary operator
let enrollmentStatus = (hasPaid && hasCompletedBasics)
    ? "Enroll Now"
    : "Complete Requirements";

console.log("Enrollment Status:", enrollmentStatus);