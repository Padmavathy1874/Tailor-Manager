function getQueryVariable(variable) {
  const query = window.location.search.substring(1);
  const vars = query.split("&");
  for (let i=0;i<vars.length;i++) {
    const pair = vars[i].split("=");
    if(pair[0] === variable){return decodeURIComponent(pair[1]);}
  }
  return(false);
}

function goBack() {
  window.location.href = 'index.html';
}

const customerName = getQueryVariable('name');
document.getElementById('customerTitle').textContent = `History of ${customerName}`;

const customers = JSON.parse(localStorage.getItem('customers')) || [];
const cust = customers.find(c => c.name === customerName);

const tableBody = document.querySelector('#historyTable tbody');

if(cust) {
  cust.history.forEach(entry => {
    const tr = document.createElement('tr');
    const itemsStr = entry.items.map(i => `${i.name}×${i.qty}`).join(', ');
    tr.innerHTML = `
      <td>${entry.date}</td>
      <td>${itemsStr}</td>
      <td>₹${entry.total}</td>
      <td>₹${entry.paid}</td>
      <td>₹${entry.balance}</td>
      <td>${entry.status}</td>
    `;
    tableBody.appendChild(tr);
  });
}
