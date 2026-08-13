let mode = ''
const functionalOfTime = document.querySelector('.time')
const fullBtn = document.querySelector('.btn1')
const dateBtn = document.querySelector('.btn2')
const timeBtn = document.querySelector('.btn3')

function bindTheButtonsWithMode (name) {
    return function () {
    mode = name
    update()
    }
}

fullBtn.onclick = bindTheButtonsWithMode('btn1')
dateBtn.onclick = bindTheButtonsWithMode('btn2')
timeBtn.onclick = bindTheButtonsWithMode('btn3')
const update = () => {functionalOfTime.textContent = debugFormat(mode)}

setInterval (() => {update()}, 1000)

function debugFormat (modeElement) {
    const timeElement = new Date()
    switch (modeElement) {
        case 'btn1': 
        return timeElement.toLocaleDateString() + '  ' + timeElement.toLocaleTimeString()
        case 'btn2': 
        return timeElement.toLocaleDateString()
        case 'btn3': 
        return timeElement.toLocaleTimeString()
        default: 
        return '12:12:12'
    }
}

