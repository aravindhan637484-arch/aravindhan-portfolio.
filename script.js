const buttons = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');
const search = document.getElementById('searchInput');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    cards.forEach(card => {
      card.style.display = (filter === 'all' || card.classList.contains(filter)) ? 'block' : 'none';
    });
  });
});

search.addEventListener('input', e => {
  const value = e.target.value.toLowerCase();
  cards.forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(value) ? 'block' : 'none';
  });
});