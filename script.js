const filterButtons = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.post')];
const search = document.getElementById('search');
const empty = document.getElementById('empty');
let activeFilter = 'all';

function updatePosts(){
  const term = search.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const categories = card.dataset.category.split(' ');
    const matchesCategory = activeFilter === 'all' || categories.includes(activeFilter);
    const matchesText = card.innerText.toLowerCase().includes(term);
    const show = matchesCategory && matchesText;
    card.hidden = !show;
    if(show) visible++;
  });
  empty.style.display = visible ? 'none' : 'block';
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  updatePosts();
}));
search.addEventListener('input', updatePosts);
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('#navLinks a').forEach(link => link.addEventListener('click', () => {
  document.getElementById('navLinks').classList.remove('open');
}));