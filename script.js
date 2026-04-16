const barsContainer = document.querySelector(".bars-container");
const generateBtn = document.getElementById("generate");
const sortBtn = document.getElementById("sort");

generateBtn.addEventListener("click", generateBars);
sortBtn.addEventListener("click", startSort);

// Generate random bars
function generateBars() {
    barsContainer.innerHTML = "";

    let values = []; // store array

    for (let i = 0; i < 20; i++) {
        const bar = document.createElement("div");
        bar.classList.add("bar");

        const height = Math.floor(Math.random() * 300) + 20; // FIRST
        values.push(height); 

        bar.style.height = height + "px";
        bar.innerText = height;

        barsContainer.appendChild(bar);
    }

    const arrayDisplay = document.getElementById("arrayDisplay");
    arrayDisplay.innerText = "Array: " + values.join(", ");
}

function startSort() {
    console.log("startSort running"); // debug

    const algo = document.getElementById("algorithm").value;
    const title = document.getElementById("algoTitle");

    console.log("Selected:", algo); // debug

    if (algo === "bubble") {
        title.innerText = "Bubble Sort";
        bubbleSort();
    } else if (algo === "selection") {
        title.innerText = "Selection Sort";
        selectionSort();
    }
}

// Convert DOM → array
function getHeights() {
    const bars = document.querySelectorAll(".bar");
    return Array.from(bars).map(bar => parseInt(bar.style.height));
}

// Update DOM from array
function updateBars(heights) {
    const bars = document.querySelectorAll(".bar");
    bars.forEach((bar, index) => {
        bar.style.height = heights[index] + "px";
        bar.innerText = heights[index]; 
    });
}

// Delay function
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Bubble Sort with delay
async function bubbleSort() {
    let comparisons = 0;
    let swaps = 0;
    let heights = getHeights();
    const bars = document.querySelectorAll(".bar");

    for (let i = 0; i < heights.length; i++) {
        for (let j = 0; j < heights.length - i - 1; j++) {

            bars[j].style.backgroundColor = "turquoise";
            bars[j + 1].style.backgroundColor = "turquoise";
            comparisons++;
            await sleep(100);

            if (heights[j] > heights[j + 1]) {
                let temp = heights[j];
                heights[j] = heights[j + 1];
                heights[j + 1] = temp;
                swaps++;
                updateBars(heights);
            }
            bars[j].style.backgroundColor = "teal";
            bars[j + 1].style.backgroundColor = "teal";
        }
        bars[heights.length - i - 1].style.backgroundColor = "green";
    }
    document.getElementById("stats").innerText =
    `Comparisons: ${comparisons} | Swaps: ${swaps}`;

    console.log("sending data...");
    fetch("http://localhost/sorting_visualizer/process.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "data=" + encodeURIComponent(
            `Bubble Sort | Comparisons: ${comparisons} | Swaps: ${swaps}`
        )
    })
    .then(res => res.text())
    .then(data => {
        console.log("Server:", data);
    
        const historyDiv = document.getElementById("history");
        console.log("History div:", historyDiv);
        historyDiv.innerHTML = "<h3>Previous Runs</h3>" + data.replace(/\n/g, "<br>");
    })
    .catch(err => console.error(err));
}

async function selectionSort() {
    let comparisons = 0;
    let swaps = 0;

    let heights = getHeights();
    const bars = document.querySelectorAll(".bar");

    for (let i = 0; i < heights.length; i++) {
        let minIndex = i;

        for (let j = i + 1; j < heights.length; j++) {
            bars[j].style.backgroundColor = "#5DADE2";
            bars[minIndex].style.backgroundColor = "#5DADE2";

            comparisons++;

            await sleep(100);

            if (heights[j] < heights[minIndex]) {
                minIndex = j;
            }

            bars[j].style.backgroundColor = "teal";
            bars[minIndex].style.backgroundColor = "teal";
        }

        if (minIndex !== i) {
            let temp = heights[i];
            heights[i] = heights[minIndex];
            heights[minIndex] = temp;

            swaps++;

            bars[i].style.height = heights[i] + "px";
            bars[i].innerText = heights[i];

            bars[minIndex].style.height = heights[minIndex] + "px";
            bars[minIndex].innerText = heights[minIndex];
        }

        bars[i].style.backgroundColor = "green";
    }

    document.getElementById("stats").innerText =
        `Comparisons: ${comparisons} | Swaps: ${swaps}`;

    fetch("http://localhost/sorting_visualizer/process.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "data=" + encodeURIComponent(
            `Selection Sort | Comparisons: ${comparisons} | Swaps: ${swaps}`
        )
    })
    .then(res => res.text())
    .then(data => {
        console.log("Server:", data);

        document.getElementById("history").innerHTML =
            "<h3>Previous Runs</h3>" + data.replace(/\n/g, "<br>");
    })
    .catch(err => console.error(err));
}