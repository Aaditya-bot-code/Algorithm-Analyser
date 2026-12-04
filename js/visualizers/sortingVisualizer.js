
console.log("Sorting Visualizer is connected!");

const arrayContainer = document.getElementById("array-container");
const keyDisplay = document.getElementById("key-display");

const visualizationLegend = document.getElementById("visualization-legend");
const stepDescription = document.getElementById("strp-decscription");

let array = [50, 100, 150, 80, 120];

const generateButton = document.getElementById("generate-array");
const bubbleSortButton = document.getElementById("bubble-sort");
const selectionSortButton = document.getElementById("selection-sort");
const insertionSortButton = document.getElementById("insertion-sort");

// Render array bars and highlight positions
function renderArray(
    values,
    highlightedIndices = [],
    minIndex = -1,
    sortedCount = 0,
    initialIndex = -1,
    highlightColor = "#f97316",
    holeIndex = -1
) {
    arrayContainer.innerHTML = "";

    values.forEach(function(value, index) {
        const bar = document.createElement("div");

        bar.style.height = (index === holeIndex ? 30 : value) + "px";
        bar.style.width = "30px";
        if (index === holeIndex) {
            bar.style.backgroundColor = "transparent";
            bar.style.border = "3px dashed #eab308";
        }
        else if (index < sortedCount) {
            bar.style.backgroundColor = "green";
        }
        else if (index === minIndex) {
            bar.style.backgroundColor = "#eab308";
        }
        else if (highlightedIndices.includes(index)) {
            bar.style.backgroundColor = highlightColor;
        }
        else {
            bar.style.backgroundColor = "#38bdf8";
        }
        if(index !== holeIndex){
        bar.style.border = index === initialIndex
            ? "3px solid green"
            : "3px solid transparent";
        }
        bar.style.boxSizing = "border-box";
        bar.textContent = index === holeIndex ? "" : value;
        bar.style.color = "black";
        bar.style.textAlign = "center";
        bar.style.borderRadius = "5px 5px 0 0";
        bar.style.fontSize = "12px";
        bar.style.fontWeight = "bold";

        arrayContainer.appendChild(bar);
    });
}

renderArray(array);

// Delay helper
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function showLegend(items){
    visualizationLegend.innerHTML = "";
    items.forEach(function(item){
        const legendItem = document.createElement("span");

        legendItem.textContent = item.label;
        legendItem.style.color = item.color;
        legendItem.style.fontWeight = "bold";
        legendItem.style.marginRight = "20px";

        visualizationLegend.appendChild(legendItem);
    })
}

function updateStepDescription(message){
    stepDescription.textContent = message;
}

// Generate a new random array
generateButton.addEventListener("click", function() {
    array = [];

    for (let i = 0; i < 5; i++) {
        const value = Math.floor(Math.random() * 200) + 20;
        array.push(value);
    }

    renderArray(array);
});

// Disable and enable all buttons during sorting
function setButtonsDisabled(disabled) {
    generateButton.disabled = disabled;
    bubbleSortButton.disabled = disabled;
    selectionSortButton.disabled = disabled;
    insertionSortButton.disabled = disabled;
}

// Bubble Sort

async function bubbleSort(value) {
    const n = value.length;

    for (let i = 0; i < n; i++) {

        for (let j = 0; j < n - i - 1; j++) {

            // Step 1: Explain the comparison
            updateStepDescription(
                `Comparing ${value[j]} and ${value[j + 1]}`
            );

            // Step 2: Highlight elements being compared
            renderArray(value, [j, j + 1]);
            await sleep(1000);

            // Step 3: Check if swapping is required
            if (value[j] > value[j + 1]) {

                updateStepDescription(
                    `${value[j]} is greater than ${value[j + 1]}. Swapping them.`
                );

                // Give time to read the message
                await sleep(1000);

                // Step 4: Perform the swap
                let temp = value[j];
                value[j] = value[j + 1];
                value[j + 1] = temp;

                // Step 5: Display the swapped elements
                renderArray(value, [j, j + 1]);
                await sleep(1000);

            } else {

                updateStepDescription(
                    `${value[j]} is not greater than ${value[j + 1]}. No swap needed.`
                );

                await sleep(1000);
            }
        }

        // Step 6: Complete the current pass
        updateStepDescription(
            `Pass ${i + 1} completed. ${value[n - i - 1]} is now in its correct sorted position.`
        );

        renderArray(value, [], -1, n - i);
        await sleep(1200);
    }

    // Step 7: Sorting completed
    updateStepDescription("Bubble Sort completed! The array is now sorted.");

    return value;
}

// Bubble Sort button
bubbleSortButton.addEventListener("click", async function() {
    setButtonsDisabled(true);
    showLegend([
        { label : "Orange: Comparing elements", color: "#f97316"},
        { label : "Green: Sorted elements", color: "green"},
        { label : "Blue: Unsorted elements", color: "#38bdf8"},
    ]);

    const sortedArray = await bubbleSort(array);

    renderArray(sortedArray, [], -1, sortedArray.length);

    setButtonsDisabled(false);
});

// Selection Sort

async function selectionSort(value) {
    const n = value.length;

    for (let i = 0; i < n - 1; i++) {

        let minIndex = i;

        // Step 1: Assume the first unsorted element is minimum
        updateStepDescription(
            `Pass ${i + 1}: Assuming ${value[minIndex]} is the minimum element.`
        );

        renderArray(value, [], minIndex, i, i, "#3b82f6");
        await sleep(1500);

        // Step 2: Find the actual minimum element
        for (let j = i + 1; j < n; j++) {

            updateStepDescription(
                `Comparing ${value[j]} with current minimum ${value[minIndex]}.`
            );

            renderArray(value, [j], minIndex, i, i, "#3b82f6");
            await sleep(1500);

            if (value[j] < value[minIndex]) {

                updateStepDescription(
                    `Found a smaller element: ${value[j]}. Updating the minimum.`
                );

                await sleep(1500);

                minIndex = j;

                // Highlight the newly discovered minimum
                renderArray(value, [j], minIndex, i, i, "#3b82f6");
                await sleep(1800);
            }
        }

        // Step 3: Minimum element has been found
        updateStepDescription(
            `Minimum found: ${value[minIndex]}. Placing it at position ${i + 1}.`
        );

        renderArray(value, [], minIndex, i, i, "#3b82f6");
        await sleep(1800);

        // Step 4: Explain the swap before performing it
        updateStepDescription(
            `Swapping ${value[minIndex]} with ${value[i]}.`
        );

        await sleep(1500);

        // Perform swap
        let temp = value[minIndex];
        value[minIndex] = value[i];
        value[i] = temp;

        // Display updated array
        renderArray(value, [i, minIndex], -1, i, i, "#3b82f6");
        await sleep(1500);

        updateStepDescription(
            `${value[i]} is now in its correct sorted position.`
        );

        await sleep(1000);

        // Step 5: Mark the sorted portion
        renderArray(value, [], -1, i + 1);

        updateStepDescription(
            `Pass ${i + 1} completed. ${value[i]} is now part of the sorted portion.`
        );

        await sleep(1800);
    }

    // Mark the final remaining element as sorted
    renderArray(value, [], -1, n);

    updateStepDescription(
        "Selection Sort completed! The array is now sorted."
    );

    return value;
}

// Selection Sort button
selectionSortButton.addEventListener("click", async function() {
    setButtonsDisabled(true);

    showLegend([
        {label: "Yellow: Current minimum", color: "#eab308"},
        {label: "Blue: Current comparison", color: "#3b82f6"},
        {label: "Green: Sorted elements", color: "green"},
        {label: "Green border: Current position", color: "green"}
    ]);

    const sortedArray = await selectionSort(array);

    renderArray(sortedArray, [], -1, sortedArray.length);

    setButtonsDisabled(false);
});
//Insertion Sort

async function insertionSort(value) {
    const n = value.length;

    for (let i = 1; i < n; i++) {

        let key = value[i];
        let j = i - 1;

        // Step 1: Pick the key
        keyDisplay.textContent = "Key: " + key;

        updateStepDescription(
            `Picking ${key} as the key. We will find its correct position in the sorted portion.`
        );

        renderArray(value, [], -1, i, -1, "#f97316", i);
        await sleep(1500);

        // Step 2: Compare the key with elements on its left
        while (j >= 0 && value[j] > key) {

            updateStepDescription(
                `Comparing ${value[j]} with key ${key}. Since ${value[j]} is greater, it must move one position right.`
            );

            renderArray(value, [j], -1, i, -1, "#f97316", j + 1);
            await sleep(1500);

            // Step 3: Explain the shifting operation
            updateStepDescription(
                `Shifting ${value[j]} from position ${j + 1} to position ${j + 2}.`
            );

            await sleep(1000);

            value[j + 1] = value[j];

            renderArray(value, [j + 1], -1, i, -1, "#3b82f6", j);
            await sleep(1500);

            j--;
        }

        // Step 4: Explain why shifting stops
        if (j >= 0 && value[j] <= key) {

            updateStepDescription(
                `${value[j]} is smaller than or equal to ${key}. No more shifting is required.`
            );

            await sleep(1500);

        } else if (j < 0) {

            updateStepDescription(
                `Reached the beginning of the array. ${key} will be inserted at the first position.`
            );

            await sleep(1500);
        }

        // Step 5: Find the correct position for the key
        updateStepDescription(
            `Correct position found for key ${key}. Inserting it at position ${j + 2}.`
        );

        await sleep(1500);

        // Step 6: Insert the key
        value[j + 1] = key;

        keyDisplay.textContent = "Inserted: " + key;

        renderArray(value, [], -1, i + 1);
        await sleep(1500);

        // Step 7: Complete the current pass
        updateStepDescription(
            `Pass ${i} completed. The sorted portion now contains ${i + 1} elements.`
        );

        await sleep(1800);
    }

    // Step 8: Sorting completed
    keyDisplay.textContent = "Sorting Complete!";

    updateStepDescription(
        "Insertion Sort completed! All elements are now sorted."
    );

    renderArray(value, [], -1, n);

    return value;
}
//Insertion Sort button
insertionSortButton.addEventListener("click", async function(){
    setButtonsDisabled(true);

    showLegend([
        {label: "Yellow: Key being inserted", color: "#eab308"},
        {label: "Orange: Element being compared", color: "#f97316"},
        {label: "Blue: Element shifted right", color: "#3b82f6"},
        {label: "Dashed outline: Empty position", color: "#eab308"},
        {label: "Green: Sorted portion", color: "green"}
    ]);

    const sortedArray = await insertionSort(array);

    renderArray(sortedArray, [], -1, sortedArray.length);

    setButtonsDisabled(false);
});