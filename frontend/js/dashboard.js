document.addEventListener('DOMContentLoaded', () => {
  // Set current date
  const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('currentDate').textContent = new Date().toLocaleDateString('en-US', dateOptions);

  loadDashboardData();
});

async function loadDashboardData() {
  try {
    // Fetch stats in parallel
    const [products, categories, suppliers, stock] = await Promise.all([
      fetchAPI('/products'),
      fetchAPI('/categories'),
      fetchAPI('/suppliers'),
      fetchAPI('/inventory')
    ]);

    // Update stats UI
    document.getElementById('statProducts').textContent = products.length;
    document.getElementById('statCategories').textContent = categories.length;
    document.getElementById('statSuppliers').textContent = suppliers.length;

    // Calculate low stock (threshold < 10)
    const lowStockItems = stock.filter(item => item.quantity < 10);
    document.getElementById('statLowStock').textContent = lowStockItems.length;

    // Populate Overview Table (Top 5 recent/low stock)
    const tbody = document.getElementById('dashboardStockTable');
    tbody.innerHTML = '';
    
    // Sort stock by quantity ascending
    const sortedStock = stock.sort((a, b) => a.quantity - b.quantity).slice(0, 5);

    if (sortedStock.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">No inventory data available.</td></tr>';
      return;
    }

    sortedStock.forEach(item => {
      const statusBadge = item.quantity === 0 
        ? '<span class="badge bg-danger">Out of Stock</span>'
        : item.quantity < 10 
          ? '<span class="badge bg-warning text-dark">Low Stock</span>'
          : '<span class="badge bg-success">In Stock</span>';

      tbody.innerHTML += `
        <tr>
          <td>${item.product_name}</td>
          <td>${item.sku}</td>
          <td>${item.quantity}</td>
          <td>${statusBadge}</td>
        </tr>
      `;
    });

  } catch (error) {
    console.error('Failed to load dashboard data:', error);
    document.getElementById('dashboardStockTable').innerHTML = 
      '<tr><td colspan="4" class="text-center text-danger">Failed to load data.</td></tr>';
  }
}
