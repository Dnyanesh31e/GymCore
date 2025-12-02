// Facilities.js
document.addEventListener('DOMContentLoaded', function() {
    const facilitiesForm = document.getElementById('facilitiesForm');
    const facilitiesGrid = document.querySelector('.facilities-grid');
    
    // Facilities data
    const facilities = [
        { id: 'meditation', name: 'Meditation / Relaxation Area' },
        { id: 'yoga', name: 'Yoga Space', checked: true },
        { id: 'cardio', name: 'Cardio Machines' },
        { id: 'treadmills', name: 'Treadmills' },
        { id: 'strength-machines', name: 'Strength Training Machines' },
        { id: 'locker', name: 'Locker Room' },
        { id: 'battle-ropes', name: 'Battle Ropes' },
        { id: 'pull-up', name: 'Pull up Bar' },
        { id: 'zumba', name: 'Zumba' },
        { id: 'strength', name: 'Strength Area' }
    ];
    
    // Render facilities
    facilities.forEach(facility => {
        const facilityItem = document.createElement('div');
        facilityItem.className = 'facility-item';
        
        facilityItem.innerHTML = `
            <input type="checkbox" 
                   id="${facility.id}" 
                   class="facility-checkbox" 
                   name="facilities" 
                   value="${facility.id}"
                   ${facility.checked ? 'checked' : ''}>
            <label for="${facility.id}" class="facility-label">
                ${facility.name}
            </label>
        `;
        
        facilitiesGrid.appendChild(facilityItem);
    });
    
    // Form submission
    facilitiesForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const selectedFacilities = Array.from(document.querySelectorAll('.facility-checkbox:checked'))
            .map(checkbox => checkbox.value);
        
        // Here you would typically handle the form submission
        console.log('Selected facilities:', selectedFacilities);
        
        // Show success feedback
        const submitBtn = document.querySelector('.form-btn');
        submitBtn.innerHTML = '<i class="fas fa-check"></i> <span>Selection Saved</span>';
        submitBtn.style.backgroundColor = '#4CAF50';
        
        // Reset button after delay
        setTimeout(() => {
            submitBtn.innerHTML = '<span>Submit Selection</span> <i class="fas fa-arrow-right"></i>';
            submitBtn.style.backgroundColor = '#000';
        }, 2000);
    });
    
    // Add ripple effect to facility buttons
    facilitiesGrid.addEventListener('click', function(e) {
        if (e.target.classList.contains('facility-label')) {
            const label = e.target;
            const ripple = document.createElement('span');
            ripple.className = 'ripple-effect';
            
            // Position the ripple
            const rect = label.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size/2;
            const y = e.clientY - rect.top - size/2;
            
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            label.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        }
    });
});