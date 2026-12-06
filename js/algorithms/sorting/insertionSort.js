//Insertion Sort

export async function insertionSort(
    value,
    renderArray,
    updateStepDescription,
    sleep,
    keyDisplay
) {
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
