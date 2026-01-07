// func

function changeBackgroundColor() {
  const r = Math.floor(Math.random() * 256)
  const g = Math.floor(Math.random() * 256)
  const b = Math.floor(Math.random() * 256)
  document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
}

function resetBackgroundColor() {
  document.body.style.backgroundColor = ''
}

function displayKeyPress(event) {
  const keyDisplay = document.getElementById('keyPressDisplay')
  if (keyDisplay) keyDisplay.textContent = 'Key pressed: ' + event.key.toUpperCase()
}

function displayUserInput() {
  const inputField = document.getElementById('userInput')
  const inputDisplay = document.getElementById('inputDisplay')
  if (inputField && inputDisplay) {
    inputDisplay.textContent = 'You typed: ' + inputField.value
  }
}

//SETUP EVENTS
function setupEventListeners() {
  const colorBtn = document.getElementById('colorBtn')
  const resetBtn = document.getElementById('resetBtn')
  const inputField = document.getElementById('userInput')

  if (colorBtn) colorBtn.addEventListener('click', changeBackgroundColor)
  if (resetBtn) resetBtn.addEventListener('dblclick', resetBackgroundColor)
  if (inputField) inputField.addEventListener('input', displayUserInput)

  const keyDisplay = document.getElementById('keyPressDisplay')
  if (keyDisplay) document.addEventListener('keydown', displayKeyPress)
}

//AUTO ATTACH-
document.addEventListener('DOMContentLoaded', setupEventListeners)

//EXPORT 
module.exports = {
  changeBackgroundColor,
  resetBackgroundColor,
  displayKeyPress,
  displayUserInput,
  setupEventListeners
}
