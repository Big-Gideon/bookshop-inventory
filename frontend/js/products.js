let allProducts = [];

document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  loadSelectOptions();

  // Search Filter
  document.getElementById('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allProducts.filter(p => 
      p.name.toLowerCase().includes(term) || 
      (p.sku && p.sku.toLowerCase().includes(term)) ||
      (p.category_name && p.category_name.toLowerCase().includes(term))
    );
    renderProductsTable(filtered);
  });

  // Form Submit
  document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await saveProduct();
  });
});

async function loadProducts() {
  try {
    const products = await fetchAPI('/products');
    allProducts = products;
    renderProductsTable(products);
  } catch (error) {
    document.getElementById('productsTableBody').innerHTML = '<tr><td colspan="6" class="text-center text-danger">Failed to load products.</td></tr>';
  }
}

async function loadSelectOptions() {
  try {
    const [categories, suppliers] = await Promise.all([
      fetchAPI('/categories'),
      fetchAPI('/suppliers')
    ]);

    const catSelect = document.getElementById('productCategory');
    categories.forEach(c => {
      catSelect.add(new Option(c.name, c.id));
    });

    const supSelect = document.getElementById('productSupplier');
    suppliers.forEach(s => {
      supSelect.add(new Option(s.name, s.id));
    });
  } catch (error) {
    console.error('Failed to load options', error);
  }
}

function renderProductsTable(products) {
  const tbody = document.getElementById('productsTableBody');
  tbody.innerHTML = '';

  if (products.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">No products found.</td></tr>';
    return;
  }

  products.forEach(p => {
    tbody.innerHTML += `
      <tr>
        <td>${p.sku || '-'}</td>
        <td>${p.name}</td>
        <td>${p.category_name || '-'}</td>
        <td>${p.supplier_name || '-'}</td>
        <td>$${parseFloat(p.price).toFixed(2)}</td>
        <td>
          <button class="btn btn-sm btn-outline-warning me-2" onclick='editProduct(${JSON.stringify(p).replace(/'/g, "&#39;")})'><i class="fas fa-edit"></i></button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i></button>
        </td>
      </tr>
    `;
  });
}

function openProductModal() {
  document.getElementById('productForm').reset();
  document.getElementById('productId').value = '';
  document.getElementById('modalTitle').textContent = 'Add Product';
}

function editProduct(product) {
  document.getElementById('modalTitle').textContent = 'Edit Product';
  document.getElementById('productId').value = product.id;
  document.getElementById('productName').value = product.name;
  document.getElementById('productSku').value = product.sku || '';
  document.getElementById('productCategory').value = product.category_id || '';
  document.getElementById('productSupplier').value = product.supplier_id || '';
  document.getElementById('productPrice').value = product.price;
  document.getElementById('productDesc').value = product.description || '';
  
  new bootstrap.Modal(document.getElementById('productModal')).show();
}

async function saveProduct() {
  const id = document.getElementById('productId').value;
  const payload = {
    name: document.getElementById('productName').value,
    sku: document.getElementById('productSku').value,
    category_id: document.getElementById('productCategory').value || null,
    supplier_id: document.getElementById('productSupplier').value || null,
    price: document.getElementById('productPrice').value,
    description: document.getElementById('productDesc').value
  };

  try {
    const method = id ? 'PUT' : 'POST';
    const endpoint = id ? `/products/${id}` : '/products';
    
    await fetchAPI(endpoint, {
      method,
      body: JSON.stringify(payload)
    });

    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    loadProducts(); // Reload table
  } catch (error) {
    alert('Failed to save product: ' + error.message);
  }
}

async function deleteProduct(id) {
  if (confirm('Are you sure you want to delete this product?')) {
    try {
      await fetchAPI(`/products/${id}`, { method: 'DELETE' });
      loadProducts();
    } catch (error) {
      alert('Failed to delete product: ' + error.message);
    }
  }
}
