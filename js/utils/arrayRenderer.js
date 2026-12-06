// Render array bars and highlight positions
export function renderArray(
    values,
    arrayContainer,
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
