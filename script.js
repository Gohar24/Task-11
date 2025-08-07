
const toggle = document.getElementById('pricingToggle');
  const priceTexts = document.querySelectorAll('.price-card p');

  const monthlyPrices = ["0$/Month", "5$/Month", "10$/Month", "15$/Month"];
  const yearlyPrices = ["0$/Year", "50$/Year", "100$/Year", "150$/Year"];

  toggle.addEventListener('change', () => {
    priceTexts.forEach((price, index) => {
      price.textContent = toggle.checked ? yearlyPrices[index] : monthlyPrices[index];
    });
  });

