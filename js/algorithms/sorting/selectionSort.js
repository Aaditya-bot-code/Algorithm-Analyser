// Selection Sort

export async function selectionSort(
    value,
    renderArray,
    updateStepDescription,
    sleep
) {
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
