const convertBtn = document.getElementById('convertButton');
const inputField = document.getElementById('inputValue');

const feetResult = document.getElementById('feetResult')
const metersResult = document.getElementById('metersResult')
const volumeGallons = document.getElementById('volumeGallons')
const volumeliters = document.getElementById('volumeliters')
const massPounds = document.getElementById('massPounds')
const massKilos = document.getElementById("massKilos")

const conversionfeet = 3.281
const conversionmeters = 0.3048
const conversiongallons = 0.264
const conversionliters = 3.785
const conversionpounds = 2.204
const conversionkilograms = 0.453


convertBtn.addEventListener("click", function() {
    const inputValue = parseFloat(inputField.value);

    const feetToMeters = (inputValue / conversionfeet).toFixed(3);
    const metersToFeet = (inputValue * conversionfeet).toFixed(3);
    const gallonsToLiters = (inputValue / conversiongallons).toFixed(3);
    const litersToGallons = (inputValue * conversiongallons).toFixed(3);
    const poundsToKilograms = (inputValue / conversionpounds).toFixed(3);
    const kilogramsToPounds = (inputValue * conversionpounds).toFixed(3);

    metersResult.textContent = `${inputValue} meters = ${metersToFeet}`
    volumeliters.textContent = `${inputValue} liters = ${litersToGallons}`
    massKilos.textContent = `${inputValue} kilos = ${kilogramsToPounds}`
    feetResult.textContent = `${inputValue} feet = ${feetToMeters}`
    volumeGallons.textContent =  `${inputValue} gallons = ${gallonsToLiters}`
    massPounds.textContent =  `${inputValue} pounds = ${poundsToKilograms}`
}) 
