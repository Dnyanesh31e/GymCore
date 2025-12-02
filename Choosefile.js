document.addEventListener('DOMContentLoaded', function() {
    const picturesContainer = document.getElementById('picturesContainer');
    const addMoreBtn = document.getElementById('addMoreBtn');
    const uploadForm = document.getElementById('uploadForm');
    const maxUploads = 10; // Maximum number of uploads allowed
    
    // Create initial 3 upload containers
    createUploadContainers(3);
    
    // Add more photos button click handler
    addMoreBtn.addEventListener('click', function() {
        const currentContainers = document.querySelectorAll('.upload-container');
        if (currentContainers.length < maxUploads) {
            createUploadContainers(1);
            
            // Scroll to the new container
            const newContainer = picturesContainer.lastElementChild;
            newContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            alert(`Maximum ${maxUploads} photos allowed`);
        }
    });
    
    // Form submission handler
    uploadForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Here you would typically handle the form submission
        // For example, upload to Firebase Storage
        alert('Form submitted! In a real app, this would upload your photos.');
        
        // You would collect all the files and process them
        // const files = Array.from(document.querySelectorAll('.upload-input'))
        //     .filter(input => input.files.length > 0)
        //     .map(input => input.files[0]);
    });
    
    // Function to create upload containers
    function createUploadContainers(count) {
        for (let i = 0; i < count; i++) {
            const container = document.createElement('div');
            container.className = 'upload-container fade-in';
            
            container.innerHTML = `
                <label class="upload-label">
                    <div class="upload-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M10 1C9.73478 1 9.48043 1.10536 9.29289 1.29289L3.29289 7.29289C3.10536 7.48043 3 7.73478 3 8V20C3 21.6569 4.34315 23 6 23H7C7.55228 23 8 22.5523 8 22C8 21.4477 7.55228 21 7 21H6C5.44772 21 5 20.5523 5 20V9H10C10.5523 9 11 8.55228 11 8V3H18C18.5523 3 19 3.44772 19 4V9C19 9.55228 19.4477 10 20 10C20.5523 10 21 9.55228 21 9V4C21 2.34315 19.6569 1 18 1H10ZM9 7H6.41421L9 4.41421V7ZM14 15.5C14 14.1193 15.1193 13 16.5 13C17.8807 13 19 14.1193 19 15.5V16V17H20C21.1046 17 22 17.8954 22 19C22 20.1046 21.1046 21 20 21H13C11.8954 21 11 20.1046 11 19C11 17.8954 11.8954 17 13 17H14V16V15.5ZM16.5 11C14.142 11 12.2076 12.8136 12.0156 15.122C10.2825 15.5606 9 17.1305 9 19C9 21.2091 10.7909 23 13 23H20C22.2091 23 24 21.2091 24 19C24 17.1305 22.7175 15.5606 20.9844 15.122C20.7924 12.8136 18.858 11 16.5 11Z"></path>
                        </svg>
                    </div>
                    <div class="upload-text">
                        <span>Click to upload image</span>
                    </div>
                    <input type="file" class="upload-input" accept="image/*">
                </label>
                <img class="image-preview">
                <button class="remove-btn" title="Remove this image">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            picturesContainer.appendChild(container);
            
            // Set up event listeners for the new container
            setupUploadContainer(container);
        }
        
        // Hide "Add More" button if we've reached max uploads
        const currentContainers = document.querySelectorAll('.upload-container');
        if (currentContainers.length >= maxUploads) {
            addMoreBtn.style.display = 'none';
        }
    }
    
    // Function to set up event listeners for an upload container
    function setupUploadContainer(container) {
        const uploadInput = container.querySelector('.upload-input');
        const imagePreview = container.querySelector('.image-preview');
        const removeBtn = container.querySelector('.remove-btn');
        const uploadLabel = container.querySelector('.upload-label');
        
        // File input change handler
        uploadInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Validate file type
                if (!file.type.match('image.*')) {
                    alert('Please select an image file (JPEG, PNG, etc.)');
                    return;
                }
                
                // Create preview
                const reader = new FileReader();
                reader.onload = function(event) {
                    imagePreview.src = event.target.result;
                    imagePreview.style.display = 'block';
                    uploadLabel.style.display = 'none';
                    container.classList.add('has-image');
                };
                reader.readAsDataURL(file);
            }
        });
        
        // Remove button click handler
        removeBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent triggering the file input
            uploadInput.value = '';
            imagePreview.src = '';
            imagePreview.style.display = 'none';
            uploadLabel.style.display = 'flex';
            container.classList.remove('has-image');
        });
        
        // Click animation
        container.addEventListener('click', function() {
            if (!container.classList.contains('has-image')) {
                container.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    container.style.transform = '';
                }, 200);
            }
        });
    }
});