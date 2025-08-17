document.addEventListener('DOMContentLoaded', function() {
    const productName = document.getElementById('productName');
    const productPrice = document.getElementById('productPrice');
    const productDescription = document.getElementById('productDescription');
    const addProduct = document.getElementById('addProduct');
    const productsList = document.getElementById('productsList');
    const editModal = document.getElementById('editModal');
    const editName = document.getElementById('editName');
    const editPrice = document.getElementById('editPrice');
    const editDescription = document.getElementById('editDescription');
    const saveEdit = document.getElementById('saveEdit');
    const cancelEdit = document.getElementById('cancelEdit');
    
    let products = [
        { id: 1, name: 'لابتوب ديل', price: 15000, description: 'لابتوب قوي للعمل والألعاب مع معالج سريع وذاكرة كبيرة' },
        { id: 2, name: 'هاتف سامسونج', price: 8000, description: 'هاتف ذكي بكاميرا عالية الجودة وبطارية تدوم طويل' },
        { id: 3, name: 'سماعات بلوتوث', price: 500, description: 'سماعات لاسلكية بجودة صوت ممتازة ومقاومة للماء' }
    ];
    let currentEditId = null;
    
    function createProductCard(product) {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.dataset.productId = product.id;
        
        const productNameEl = document.createElement('div');
        productNameEl.className = 'product-name';
        productNameEl.textContent = product.name;
        
        const productPriceEl = document.createElement('div');
        productPriceEl.className = 'product-price';
        productPriceEl.textContent = `${product.price} جنيه`;
        
        const productDescEl = document.createElement('div');
        productDescEl.className = 'product-description';
        productDescEl.textContent = product.description;
        
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'product-actions';
        
        const editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.textContent = 'تعديل';
        editBtn.onclick = function() {
            openEditModal.call(this, product);
        };
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'حذف';
        deleteBtn.onclick = function() {
            deleteProduct.call(this, product.id);
        };
        
        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(deleteBtn);
        
        productCard.appendChild(productNameEl);
        productCard.appendChild(productPriceEl);
        productCard.appendChild(productDescEl);
        productCard.appendChild(actionsDiv);
        
        return productCard;
    }
    
    function displayProducts() {
        productsList.innerHTML = '';
        
        if (products.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.textContent = 'مفيش منتجات متاحة دلوقتي';
            productsList.appendChild(emptyState);
            return;
        }
        
        products.forEach(product => {
            const productCard = createProductCard(product);
            productsList.appendChild(productCard);
        });
    }
    
    function addNewProduct() {
        const name = productName.value.trim();
        const price = parseFloat(productPrice.value);
        const description = productDescription.value.trim();
        
        if (name === '') {
            alert('لازم تكتب اسم المنتج');
            return;
        }
        
        if (isNaN(price) || price <= 0) {
            alert('لازم تكتب سعر صحيح');
            return;
        }
        
        if (description === '') {
            alert('لازم تكتب وصف المنتج');
            return;
        }
        
        const newProduct = {
            id: Date.now(),
            name: name,
            price: price,
            description: description
        };
        
        products.push(newProduct);
        displayProducts();
        
        productName.value = '';
        productPrice.value = '';
        productDescription.value = '';
        
        alert(`تم إضافة منتج "${name}" بنجاح`);
    }
    
    function openEditModal(product) {
        currentEditId = product.id;
        editName.value = product.name;
        editPrice.value = product.price;
        editDescription.value = product.description;
        editModal.classList.add('show');
    }
    
    function closeEditModal() {
        currentEditId = null;
        editName.value = '';
        editPrice.value = '';
        editDescription.value = '';
        editModal.classList.remove('show');
    }
    
    function saveProductEdit() {
        if (!currentEditId) return;
        
        const name = editName.value.trim();
        const price = parseFloat(editPrice.value);
        const description = editDescription.value.trim();
        
        if (name === '') {
            alert('لازم تكتب اسم المنتج');
            return;
        }
        
        if (isNaN(price) || price <= 0) {
            alert('لازم تكتب سعر صحيح');
            return;
        }
        
        if (description === '') {
            alert('لازم تكتب وصف المنتج');
            return;
        }
        
        const productIndex = products.findIndex(p => p.id === currentEditId);
        if (productIndex !== -1) {
            products[productIndex].name = name;
            products[productIndex].price = price;
            products[productIndex].description = description;
            
            displayProducts();
            closeEditModal();
            alert('تم تعديل المنتج بنجاح');
        }
    }
    
    function deleteProduct(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        if (confirm(`متأكد إنك عايز تحذف منتج "${product.name}"؟`)) {
            products = products.filter(p => p.id !== productId);
            displayProducts();
            alert(`تم حذف منتج "${product.name}" بنجاح`);
        }
    }
    
    addProduct.addEventListener('click', addNewProduct);
    saveEdit.addEventListener('click', saveProductEdit);
    cancelEdit.addEventListener('click', closeEditModal);
    
    editModal.addEventListener('click', function(event) {
        if (event.target === editModal) {
            closeEditModal();
        }
    });
    
    productDescription.addEventListener('keypress', function(event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            addNewProduct();
        }
    });
    
    displayProducts();
});