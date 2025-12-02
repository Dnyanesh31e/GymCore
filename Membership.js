document.addEventListener('DOMContentLoaded', function() {
    const membershipForm = document.getElementById('membershipForm');
    const plansGrid = document.querySelector('.plans-grid');
    
    // Membership plans data (in INR)
    const membershipPlans = [
        {
            id: 'monthly',
            name: 'Monthly Plan',
            price: 999,
            duration: '1 month',
            features: [
                'Unlimited gym access',
                'Cardio & strength training',
                'Locker facility',
                '1 free personal training session'
            ],
            popular: false
        },
        {
            id: 'six-months',
            name: '6 Months Plan',
            price: 4999,
            duration: '6 months',
            features: [
                'All monthly benefits',
                'Save ₹995 compared to monthly',
                '2 free personal training sessions',
                'Free body composition analysis'
            ],
            popular: true
        },
        {
            id: 'yearly',
            name: 'Annual Plan',
            price: 8999,
            duration: '12 months',
            features: [
                'All 6-month benefits',
                'Save ₹2,989 compared to monthly',
                '4 free personal training sessions',
                'Free gym merchandise',
                '24/7 access'
            ],
            popular: true
        }
    ];
    
    // Render membership plans
    membershipPlans.forEach(plan => {
        const planCard = document.createElement('div');
        planCard.className = `plan-card ${plan.popular ? 'popular' : ''}`;
        planCard.dataset.planId = plan.id;
        
        planCard.innerHTML = `
            <div class="plan-name">${plan.name}</div>
            <div class="plan-price">
                <span class="rupee-symbol">₹</span>${plan.price.toLocaleString('en-IN')}
                <span> / ${plan.duration}</span>
            </div>
            <ul class="plan-features">
                ${plan.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
            <input type="radio" name="membershipPlan" id="${plan.id}" value="${plan.id}" 
                   style="display: none;" ${plan.popular ? 'checked' : ''}>
        `;
        
        plansGrid.appendChild(planCard);
    });
    
    // Plan selection handler
    plansGrid.addEventListener('click', function(e) {
        const planCard = e.target.closest('.plan-card');
        if (planCard) {
            // Remove selected class from all cards
            document.querySelectorAll('.plan-card').forEach(card => {
                card.classList.remove('selected');
            });
            
            // Add selected class to clicked card
            planCard.classList.add('selected');
            
            // Update the radio button
            const radioBtn = planCard.querySelector('input[type="radio"]');
            radioBtn.checked = true;
            
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.className = 'ripple-effect';
            planCard.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
        }
    });
    
    // Form submission
    membershipForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            plan: document.querySelector('input[name="membershipPlan"]:checked').value,
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            startDate: document.getElementById('startDate').value,
            paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value
        };
        
        // Here you would typically send this data to your backend/Firebase
        console.log('Form submitted:', formData);
        
        // Show success feedback
        const submitBtn = document.querySelector('.form-btn');
        submitBtn.innerHTML = '<i class="fas fa-check"></i> <span>Membership Confirmed</span>';
        submitBtn.style.backgroundColor = '#4CAF50';
        submitBtn.disabled = true;
        
        // In a real app, you would redirect to payment gateway or confirmation page
        setTimeout(() => {
            alert(`Thank you for choosing ${getPlanName(formData.plan)}! Your membership will be activated on ${formData.startDate}`);
            // Reset form
            membershipForm.reset();
            submitBtn.innerHTML = '<span>Complete Membership</span> <i class="fas fa-arrow-right"></i>';
            submitBtn.style.backgroundColor = '#000';
            submitBtn.disabled = false;
        }, 1500);
    });
    
    // Helper function to get plan name
    function getPlanName(planId) {
        const plan = membershipPlans.find(p => p.id === planId);
        return plan ? plan.name : '';
    }
    
    // Set minimum date for start date (today)
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('startDate').min = today;
});