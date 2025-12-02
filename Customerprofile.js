// After successful registration
const registrationData = {
    firstName: form.firstName.value.trim(),
    lastName: form.lastName.value.trim(),
    height: form.height.value.trim(),
    weight: form.weight.value.trim(),
    email: form.email.value.trim(),
    phone: form.phone.value.trim(),
    address: form.address.value.trim(),
    photoURL: profileFile ? await uploadTask.snapshot.ref.getDownloadURL() : null
};

// Save to localStorage
localStorage.setItem('registrationData', JSON.stringify(registrationData));

// Then redirect
window.location.href = 'Customerprofile.html';
const userData = JSON.parse(localStorage.getItem('userProfileData'));