const toggleBtn = document.getElementById('toggle-btn');
const personalDetails = document.getElementById('personal-details');

toggleBtn.addEventListener('click', function ()  {
  personalDetails.classList.toggle('hidden');

  if (personalDetails.classList.contains('hidden')) {
    toggleBtn.textContent = 'Show Personal Details';
  } else {
    toggleBtn.textContent = 'Hide Personal Details';
  }
});