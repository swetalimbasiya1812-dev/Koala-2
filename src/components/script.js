document.getElementById('dropdown-button').addEventListener('click', function() {
  // Toggle the dropdown menu visibility
  document.getElementById('dropdown-menu').classList.toggle('hidden');

  // Toggle the arrow icons visibility
  document.getElementById('arrow-down').classList.toggle('hidden');
  document.getElementById('arrow-up').classList.toggle('hidden');
});
