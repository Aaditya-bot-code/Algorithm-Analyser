// Bubble Sort

export async function bubbleSort(value, renderArray, updateStepDescription, sleep) {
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
