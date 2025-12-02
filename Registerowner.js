document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const submitBtn = document.getElementById('submitBtn');
    const profileUpload = document.getElementById('profileUpload');
    const profilePreview = document.getElementById('profilePreview');
    const successMessage = document.getElementById('successMessage');
    
    let profileFile = null;
    
    // Handle profile photo upload with preview
    profileUpload.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (file) {
        // Validate file type
        if (!file.type.match('image.*')) {
          alert('Please select an image file (JPEG, PNG, etc.)');
          return;
        }
        
        // Validate file size (max 2MB)
        if (file.size > 2 * 1024 * 1024) {
          alert('Image size should be less than 2MB');
          return;
        }
        
        profileFile = file;
        const reader = new FileReader();
        
        reader.onloadstart = function() {
          profilePreview.classList.add('loading');
        };
        
        reader.onload = function(event) {
          profilePreview.src = event.target.result;
          profilePreview.classList.remove('loading');
          
          // Add slight animation when image loads
          profilePreview.parentElement.style.transform = 'scale(1.05)';
          setTimeout(() => {
            profilePreview.parentElement.style.transform = 'scale(1)';
          }, 300);
        };
        
        reader.onerror = function() {
          alert('Error reading file');
          profilePreview.classList.remove('loading');
        };
        
        reader.readAsDataURL(file);
      }
    });
    
    // Form submission with validation
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      // Validate all fields
      const inputs = form.querySelectorAll('input[required]');
      let isValid = true;
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          input.style.borderColor = '#ff4444';
          isValid = false;
        }
      });
      
      if (!isValid) {
        alert('Please fill in all required fields');
        return;
      }
      
      // Show loading state
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;
      
      try {
        // Get form values
        const formData = {
          gymName: form.gymName.value.trim(),
          firstName: form.firstName.value.trim(),
          lastName: form.lastName.value.trim(),
          email: form.email.value.trim(),
          phone: form.phone.value.trim(),
          address: form.address.value.trim(),
          createdAt: new Date().toISOString()
        };
        
        // Create user with email and password
        const password = form.password.value;
        const userCredential = await auth.createUserWithEmailAndPassword(formData.email, password);
        const user = userCredential.user;
        
        // Upload profile photo if exists
        if (profileFile) {
          const storageRef = storage.ref(`gym_owners/${user.uid}/profile.jpg`);
          const uploadTask = storageRef.put(profileFile);
          
          // Show upload progress
          uploadTask.on('state_changed',
            (snapshot) => {
              const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              console.log('Upload is ' + progress + '% done');
            },
            (error) => {
              console.error('Upload error:', error);
            },
            async () => {
              // Get download URL after upload completes
              formData.photoURL = await uploadTask.snapshot.ref.getDownloadURL();
            }
          );
          
          // Wait for upload to complete
          await uploadTask;
        }
        
        // Save user data to Firestore
        await db.collection('gym_owners').doc(user.uid).set(formData);
        
        // Show success animation
        successMessage.style.display = 'flex';
        form.style.opacity = '0.7';
        form.style.pointerEvents = 'none';
        
        // Add slight bounce animation to success message
        successMessage.style.animation = 'fadeIn 0.5s ease, bounce 0.5s 0.5s ease';
        
        // Redirect after delay
        setTimeout(() => {
          window.location.href = 'dashboard.html?new_user=true';
        }, 2000);
        
      } catch (error) {
        console.error('Registration error:', error);
        
        // Show error with animation
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${error.message}`;
        form.appendChild(errorElement);
        
        setTimeout(() => {
          errorElement.style.opacity = '1';
          errorElement.style.transform = 'translateY(0)';
        }, 10);
        
        setTimeout(() => {
          errorElement.style.opacity = '0';
          errorElement.style.transform = 'translateY(-10px)';
          setTimeout(() => errorElement.remove(), 300);
        }, 5000);
        
      } finally {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
      }
    });
    
    // Add input validation styling
    form.querySelectorAll('input').forEach(input => {
      input.addEventListener('input', function() {
        if (this.value.trim()) {
          this.style.borderColor = '';
        }
      });
    });
    
    // Back button animation
    const backArrow = document.querySelector('#arr img');
    backArrow.addEventListener('mouseenter', () => {
      backArrow.style.transform = 'translateX(-5px)';
    });
    
    backArrow.addEventListener('mouseleave', () => {
      backArrow.style.transform = 'translateX(0)';
    });
  });

  const registrationData = JSON.parse(localStorage.getItem('registrationData'));