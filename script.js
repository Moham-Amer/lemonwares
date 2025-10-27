const toggleSwitch = document.getElementById('toggleSwitch');
const label = document.querySelector('label[for="toggleSwitch"]');

toggleSwitch.addEventListener('change', () => {
  label.textContent = toggleSwitch.checked ? 'ON' : 'OFF';
});

var triggerEl = document.querySelector('#myTab a[href="#profile"]');
bootstrap.Tab.getInstance(triggerEl).show();