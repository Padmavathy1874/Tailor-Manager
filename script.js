let items = [];
let currentTotal = 0;

// Load customers from localStorage
let customers = JSON.parse(localStorage.getItem('customers')) || [];

function addItem() {
  const itemName = document.getElementById('itemInput').value.trim();
  const qty = parseInt(document.getElementById('itemQty').value);
  const price = parseFloat(document.getElementById('itemPrice').value);
  if (!itemName || qty <= 0 || price < 0) { alert("Enter valid item."); return; }

  items.push({ name: itemName, qty, price });
  updateItemsList();
  clearItemInputs();
}

function updateItemsList() {
  const itemsList = document.getElementById('itemsList');
  itemsList.innerHTML = '';
  currentTotal = 0;

  items.forEach((item, index) => {
    const li = document.createElement('li');
    const itemTotal = item.qty * item.price;
    li.textContent = `${item.name} × ${item.qty} = ₹${itemTotal}`;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.onclick = () => { items.splice(index, 1); updateItemsList(); };
    li.appendChild(removeBtn);

    itemsList.appendChild(li);
    currentTotal += itemTotal;
  });

  document.getElementById('currentTotal').textContent = currentTotal;
  document.getElementById('amount').value = currentTotal;
}

function clearItemInputs() {
  document.getElementById('itemInput').value = '';
  document.getElementById('itemQty').value = '';
  document.getElementById('itemPrice').value = '';
}

function addCustomer() {
  const name = document.getElementById('customerName').value.trim();
  if (!name) { alert("Customer name required."); return; }
  const phone = document.getElementById('phone').value.trim() || '-';
  const deliveryDate = document.getElementById('deliveryDate').value;
  const status = document.getElementById('status').value;
  const total = currentTotal;
  const paid = parseFloat(document.getElementById('paid').value) || 0;
  const balance = total - paid;
  const date = new Date().toLocaleDateString();

  const customer = { name, phone, total, paid, balance, items: [...items], status, date };

  // Save to localStorage
  let existing = customers.find(c => c.name === name);
  if (!existing) {
    customers.push({ name, phone, history: [customer] });
  } else {
    existing.history.push(customer);
  }
  localStorage.setItem('customers', JSON.stringify(customers));

  renderTable();
  resetForm();
}

function renderTable() {
  const tableBody = document.querySelector('#customerTable tbody');
  tableBody.innerHTML = '';

  customers.forEach(cust => {
    const latest = cust.history[cust.history.length - 1];
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><a href="customer.html?name=${encodeURIComponent(cust.name)}">${cust.name}</a></td>
      <td>${cust.phone}</td>
      <td>₹${latest.total}</td>
      <td>₹${latest.paid}</td>
      <td>₹${latest.balance}</td>
      <td><button onclick="removeCustomer('${cust.name}')">Remove</button></td>
    `;
    tableBody.appendChild(tr);
  });
}

function resetForm() {
  document.getElementById('customerName').value = '';
  document.getElementById('phone').value = '';
  document.getElementById('deliveryDate').value = '';
  document.getElementById('status').value = 'Pending';
  document.getElementById('paid').value = '';
  items = [];
  updateItemsList();
}

function removeCustomer(name) {
  customers = customers.filter(c => c.name !== name);
  localStorage.setItem('customers', JSON.stringify(customers));
  renderTable();
}

function searchCustomer() {
  const query = document.getElementById('searchCustomer').value.toLowerCase();
  const tableBody = document.querySelector('#customerTable tbody');
  Array.from(tableBody.rows).forEach(row => {
    const name = row.cells[0].textContent.toLowerCase();
    row.style.display = name.includes(query) ? '' : 'none';
  });
}

// Initial render
renderTable();
