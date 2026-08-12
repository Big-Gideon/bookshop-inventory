document.addEventListener('DOMContentLoaded', () => {
  loadCategories();

  document.getElementById('categoryForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    await saveCategory();
  });
});

async function loadCategories() {
  try {
    const categories = await fetchAPI('/categories');
    const tbody = document.getElementById('categoriesTableBody');
    tbody.innerHTML = '';

    if (categories.length === 0) {
      tbody.innerHTML = '<tr><td colspan="3" class="text-center">No categories found.</td></tr>';
      return;
    }

    categories.forEach(c => {
      tbody.innerHTML += `
        <tr>
          <td>${c.name}</td>
          <td>${c.description || '-'}</td>
          <td>
            <button class="btn btn-sm btn-outline-warning me-2" onclick='editCategory(${JSON.stringify(c).replace(/'/g, "&#39;")})'><i class="fas fa-edit"></i></button>
            <button class="btn btn-sm btn-outline-danger" onclick="deleteCategory(${c.id})"><i class="fas fa-trash"></i></button>
          </td>
        </tr>
      `;
    });
  } catch (error) {
    document.getElementById('categoriesTableBody').innerHTML = '<tr><td colspan="3" class="text-center text-danger">Failed to load categories.</td></tr>';
  }
}

function openCategoryModal() {
  document.getElementById('categoryForm').reset();
  document.getElementById('categoryId').value = '';
  document.getElementById('modalTitle').textContent = 'Add Category';
}

function editCategory(category) {
  document.getElementById('modalTitle').textContent = 'Edit Category';
  document.getElementById('categoryId').value = category.id;
  document.getElementById('categoryName').value = category.name;
  document.getElementById('categoryDesc').value = category.description || '';
  
  new bootstrap.Modal(document.getElementById('categoryModal')).show();
}

async function saveCategory() {
  const id = document.getElementById('categoryId').value;
  const payload = {
    name: document.getElementById('categoryName').value,
    description: document.getElementById('categoryDesc').value
  };

  try {
    const method = id ? 'PUT' : 'POST';
    const endpoint = id ? `/categories/${id}` : '/categories';
    
    await fetchAPI(endpoint, {
      method,
      body: JSON.stringify(payload)
    });

    bootstrap.Modal.getInstance(document.getElementById('categoryModal')).hide();
    loadCategories();
  } catch (error) {
    alert('Failed to save category: ' + error.message);
  }
}

async function deleteCategory(id) {
  if (confirm('Are you sure you want to delete this category?')) {
    try {
      await fetchAPI(`/categories/${id}`, { method: 'DELETE' });
      loadCategories();
    } catch (error) {
      alert('Failed to delete category: ' + error.message);
    }
  }
}
