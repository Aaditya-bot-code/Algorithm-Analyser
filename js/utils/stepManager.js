export function updateStepDescription(message, stepDescription){
    stepDescription.textContent = message;
}

export function showLegend(items, visualizationLegend){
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
