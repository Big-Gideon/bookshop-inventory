document.addEventListener('DOMContentLoaded', () => {
  loadSuppliers();

  document.getElementById('supplierForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await saveSupplier();
  });
});

async function loadSuppliers() {
  try {
    const suppliers = await fetchAPI('/suppliers');
    const tbody = document.getElementById('suppliersTableBody');
    tbody.innerHTML = '';

    if (suppliers.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center">No suppliers found.</td></tr>';
      return;
    }

    suppliers.forEach(s => {
      tbody.innerHTML += `
        <tr>
          <td>${s.name}</td>
          <td>${s.contact_name || '-'}</td>
          <td>${s.email || '-'}</td>
          <td>${s.phone || '-'}</td>
          <td>
            <button class="btn btn-sm btn-outline-warning me-2" onclick='editSupplier(${JSON.stringify(s).replace(/'/g, "&#39;")})'><i class="fas fa-edit"></i></button>
            <button class="btn btn-sm btn-outline-danger" onclick="deleteSupplier(${s.id})"><i class="fas fa-trash"></i></button>
          </td>
        </tr>
      `;
    });
  } catch (error) {
    document.getElementById('suppliersTableBody').innerHTML = '<tr><td colspan="5" class="text-center text-danger">Failed to load suppliers.</td></tr>';
  }
}

function openSupplierModal() {
  document.getElementById('supplierForm').reset();
  document.getElementById('supplierId').value = '';
  document.getElementById('modalTitle').textContent = 'Add Supplier';
}

function editSupplier(supplier) {
  document.getElementById('modalTitle').textContent = 'Edit Supplier';
  document.getElementById('supplierId').value = supplier.id;
  document.getElementById('supplierName').value = supplier.name;
  document.getElementById('supplierContact').value = supplier.contact_name || '';
  document.getElementById('supplierEmail').value = supplier.email || '';
  document.getElementById('supplierPhone').value = supplier.phone || '';
  document.getElementById('supplierAddress').value = supplier.address || '';
  
  new bootstrap.Modal(document.getElementById('supplierModal')).show();
}

async function saveSupplier() {
  const id = document.getElementById('supplierId').value;
  const payload = {
    name: document.getElementById('supplierName').value,
    contact_name: document.getElementById('supplierContact').value,
    email: document.getElementById('supplierEmail').value,
    phone: document.getElementById('supplierPhone').value,
    address: document.getElementById('supplierAddress').value
  };

  try {
    const method = id ? 'PUT' : 'POST';
    const endpoint = id ? `/suppliers/${id}` : '/suppliers';
    
    await fetchAPI(endpoint, {
      method,
      body: JSON.stringify(payload)
    });

    bootstrap.Modal.getInstance(document.getElementById('supplierModal')).hide();
    loadSuppliers();
  } catch (error) {
    alert('Failed to save supplier: ' + error.message);
  }
}

async function deleteSupplier(id) {
  if (confirm('Are you sure you want to delete this supplier?')) {
    try {
      await fetchAPI(`/suppliers/${id}`, { method: 'DELETE' });
      loadSuppliers();
    } catch (error) {
      alert('Failed to delete supplier: ' + error.message);
    }
  }
}
