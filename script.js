const searchBox = document.getElementById('searchBox');
const foodList = document.getElementById('foodList');
const foods = foodList.getElementsByTagName('li');

searchBox.addEventListener('keyup', function() {
  const query = searchBox.value.toLowerCase();

  for (let i = 0; i < foods.length; i++) {
    const food = foods[i].innerText.toLowerCase();
    if (food.includes(query)) {
      foods[i].style.display = '';
    } else {
      foods[i].style.display = 'none';
    }
  }
});
