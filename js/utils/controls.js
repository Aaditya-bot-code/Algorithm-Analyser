export function setButtonsDisabled(disabled, buttons) {
    buttons.forEach(button =>{
        button.disabled = disabled;
    });
    
}
