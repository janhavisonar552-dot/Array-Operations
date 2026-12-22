// Default Dummy Array
const defaultArray = [4, 8, 2, 11, 6, 7, 10];

// Function to find maximum number
function findMaximum(arr) {
    return Math.max(...arr);
}

// Arrow function to calculate sum
const calculateSum = (arr) => {
    return arr.reduce((total, num) => total + num, 0);
};

// Anonymous function to count odd numbers
const countOdd = function(arr) {
    return arr.filter(num => num % 2 !== 0).length;
};

// Function to display array
function displayArray(arr) {
    const display = document.getElementById("arrayDisplay");

    display.innerHTML = "";

    arr.forEach(num => {
        const item = document.createElement("span");

        item.className = "array-item";
        item.textContent = num;

        display.appendChild(item);
    });
}

// Main calculation function
function performCalculation() {

    const input = document.getElementById("arrayInput").value.trim();

    const error = document.getElementById("error");

    if (input === "") {
        error.textContent = "Please enter some numbers!";
        return;
    }

    const values = input.split(",").map(value => value.trim());

    if (values.some(value => value === "")) {
        error.textContent = "Please enter valid comma-separated numbers!";
        return;
    }

    const numbers = values.map(Number);

    if (numbers.some(num => !Number.isFinite(num))) {
        error.textContent = "Invalid input! Enter numbers only.";
        return;
    }

    error.textContent = "";

    // Calling all functions
    const maximum = findMaximum(numbers);

    const sum = calculateSum(numbers);

    const oddCount = countOdd(numbers);

    // Display array
    displayArray(numbers);

    // Display results
    document.getElementById("maximum").textContent = maximum;

    document.getElementById("sum").textContent = sum;

    document.getElementById("odd").textContent = oddCount;

    // Display results in console
    console.log("Array:", numbers);

    console.log("Maximum Number:", maximum);

    console.log("Sum of Elements:", sum);

    console.log("Count of Odd Numbers:", oddCount);
}

// Calculate button
document.getElementById("calculateBtn")
    .addEventListener("click", performCalculation);

// Reset button
document.getElementById("resetBtn")
    .addEventListener("click", function() {

        document.getElementById("arrayInput").value =
            defaultArray.join(", ");

        performCalculation();
    });

// Initial calculation
performCalculation();