let allStock = [];

document.addEventListener('DOMContentLoaded', () => {
  loadStock();

  // Search Filter
  document.getElementById('searchInput').addEventListener('input', applyFilters);
  document.getElementById('filterStatus').addEventListener('change', applyFilters);

  // Form Submit
  document.getElementById('stockForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await updateStock();
  });
});

async function loadStock() {
  try {
    const stock = await fetchAPI('/inventory');
    allStock = stock;
    renderStockTable(stock);
  } catch (error) {
    document.getElementById('stockTableBody').innerHTML = '<tr><td colspan="6" class="text-center text-danger">Failed to load stock.</td></tr>';
  }
}

function applyFilters() {
  const term = document.getElementById('searchInput').value.toLowerCase();
  const status = document.getElementById('filterStatus').value;

  const filtered = allStock.filter(s => {
    const matchesSearch = s.product_name.toLowerCase().includes(term) || (s.sku && s.sku.toLowerCase().includes(term));
    let matchesStatus = true;
    
    if (status === 'low') matchesStatus = s.quantity > 0 && s.quantity < 10;
    if (status === 'out') matchesStatus = s.quantity === 0;

    return matchesSearch && matchesStatus;
  });

  renderStockTable(filtered);
}

function renderStockTable(stockList) {
  const tbody = document.getElementById('stockTableBody');
  tbody.innerHTML = '';

  if (stockList.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">No inventory found.</td></tr>';
    return;
  }

  stockList.forEach(s => {
    const statusBadge = s.quantity === 0 
      ? '<span class="badge bg-danger">Out of Stock</span>'
      : s.quantity < 10 
        ? '<span class="badge bg-warning text-dark">Low Stock</span>'
        : '<span class="badge bg-success">In Stock</span>';
    
    const lastUpdate = new Date(s.last_updated).toLocaleString();

    tbody.innerHTML += `
      <tr>
        <td>${s.sku || '-'}</td>
        <td>${s.product_name}</td>
        <td class="fw-bold fs-5">${s.quantity}</td>
        <td>${statusBadge}</td>
        <td class="text-muted small">${lastUpdate}</td>
        <td>
          <button class="btn btn-sm btn-primary" onclick="openStockModal(${s.product_id}, '${s.product_name.replace(/'/g, "\\'")}', ${s.quantity})">
            Update Stock
          </button>
        </td>
      </tr>
    `;
  });
}

function openStockModal(productId, productName, currentQty) {
  document.getElementById('stockProductId').value = productId;
  document.getElementById('stockProductNameLabel').textContent = `Product: ${productName}`;
  document.getElementById('stockQuantity').value = currentQty;
  
  new bootstrap.Modal(document.getElementById('stockModal')).show();
}

async function updateStock() {
  const productId = document.getElementById('stockProductId').value;
  const quantity = document.getElementById('stockQuantity').value;

  try {
    await fetchAPI(`/inventory/${productId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity: parseInt(quantity, 10) })
    });

    bootstrap.Modal.getInstance(document.getElementById('stockModal')).hide();
    loadStock();
  } catch (error) {
    alert('Failed to update stock: ' + error.message);
  }
}
