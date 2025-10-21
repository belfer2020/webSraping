let data = [];
let sortDirection = 1;

async function loadData() {
  const response = await fetch('zastepstwa.json');
  data = await response.json();
  renderTable(data);
}

function renderTable(rows) {
  const tbody = document.querySelector('#zastepstwaTable tbody');
  tbody.innerHTML = '';

  rows.forEach(row => {
    const tr = document.createElement('tr');
    for (const key of ['lekcja', 'nauczyciel', 'oddział', 'przedmiot', 'sala', 'zastępca', 'uwagi']) {
      const td = document.createElement('td');
      td.textContent = row[key];
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  });
}

function sortBy(key) {
  data.sort((a, b) => {
    const valA = a[key].toLowerCase();
    const valB = b[key].toLowerCase();
    return valA.localeCompare(valB) * sortDirection;
  });
  sortDirection *= -1;
  renderTable(data);
}

document.querySelectorAll('th').forEach(th => {
  th.addEventListener('click', () => sortBy(th.dataset.key));
});

loadData();
