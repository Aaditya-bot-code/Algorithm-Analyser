import { bubbleSort as bubbleSortModule } from "../algorithms/sorting/bubbleSort.js";
import { selectionSort as selectionSortModule } from "../algorithms/sorting/selectionSort.js";
import { insertionSort as insertionSortModule } from "../algorithms/sorting/insertionSort.js";
import { sleep } from "../utils/animation.js";
import { renderArray as renderArrayModule } from "../utils/arrayRenderer.js";
import { updateStepDescription as updateStepModule } from "../utils/stepManager.js";
import { showLegend as showLegendModule } from "../utils/stepManager.js";
import { setButtonsDisabled as setButtonsDisabledModule } from "../utils/controls.js";

console.log("Sorting Visualizer is connected!");

const arrayContainer = document.getElementById("array-container");
const keyDisplay = document.getElementById("key-display");

const visualizationLegend = document.getElementById("visualization-legend");
const stepDescription = document.getElementById("strp-decscription");

let array = [50, 100, 150, 80, 120];
let isSorted = false;

const generateButton = document.getElementById("generate-array");
const bubbleSortButton = document.getElementById("bubble-sort");
const selectionSortButton = document.getElementById("selection-sort");
const insertionSortButton = document.getElementById("insertion-sort");


function renderArray(
    values,
    highlightedIndices = [],
    minIndex = -1,
    sortedCount = 0,
    initialIndex = -1,
    highlightColor = "#f97316",
    holeIndex = -1
) {
    renderArrayModule(
        values,
        arrayContainer,
        highlightedIndices,
        minIndex,
        sortedCount,
        initialIndex,
        highlightColor,
        holeIndex
    );
}
renderArray(array);

function showLegend(items) {
    showLegendModule(items, visualizationLegend);
}

function updateStepDescription(message) {
    updateStepModule(message, stepDescription);
}

// Generate a new random array
generateButton.addEventListener("click", function() {
    isSorted = false;
    array = [];

    for (let i = 0; i < 5; i++) {
        const value = Math.floor(Math.random() * 200) + 20;
        array.push(value);
    }

    renderArray(array);
});

// Disable and enable all buttons during sorting
function setButtonsDisabled(disabled) {
    setButtonsDisabledModule(disabled, [
        generateButton,
        bubbleSortButton,
        selectionSortButton,
        insertionSortButton
    ]);
}

// Bubble Sort button
bubbleSortButton.addEventListener("click", async function() {
    if(isSorted) return;
    setButtonsDisabled(true);
    showLegend([
        { label : "Orange: Comparing elements", color: "#f97316"},
        { label : "Green: Sorted elements", color: "green"},
        { label : "Blue: Unsorted elements", color: "#38bdf8"},
    ]);

    const sortedArray = await bubbleSortModule(array, renderArray, updateStepDescription, sleep);

    renderArray(sortedArray, [], -1, sortedArray.length);
    isSorted = true;

    setButtonsDisabled(false);
});

// Selection Sort button
selectionSortButton.addEventListener("click", async function() {
    if(isSorted) return;
    setButtonsDisabled(true);

    showLegend([
        {label: "Yellow: Current minimum", color: "#eab308"},
        {label: "Blue: Current comparison", color: "#3b82f6"},
        {label: "Green: Sorted elements", color: "green"},
        {label: "Green border: Current position", color: "green"}
    ]);

    const sortedArray = await selectionSortModule(array,
        renderArray,
        updateStepDescription,
        sleep
    );

    renderArray(sortedArray, [], -1, sortedArray.length);
    isSorted = true;

    setButtonsDisabled(false);
});

//Insertion Sort button
insertionSortButton.addEventListener("click", async function(){
    if(isSorted) return;
    setButtonsDisabled(true);

    showLegend([
        {label: "Yellow: Key being inserted", color: "#eab308"},
        {label: "Orange: Element being compared", color: "#f97316"},
        {label: "Blue: Element shifted right", color: "#3b82f6"},
        {label: "Dashed outline: Empty position", color: "#eab308"},
        {label: "Green: Sorted portion", color: "green"}
    ]);

    const sortedArray = await insertionSortModule(array,
        renderArray,
        updateStepDescription,
        sleep,
        keyDisplay
    );

    renderArray(sortedArray, [], -1, sortedArray.length);
    isSorted = true;

    setButtonsDisabled(false);
});