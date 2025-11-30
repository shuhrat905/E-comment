// Barcha DOM elementlarini olish
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Sidebar menyu active holatini boshqarish
    const sidebarLinks = document.querySelectorAll('.sidebar-menu a');
    
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Barcha linklar active klassini olib tashlash
            sidebarLinks.forEach(l => {
                l.classList.remove('pro', 'adres-book', 'pre');
            });
            // Bosilgan linkka active klass qo'shish
            this.classList.add('pro');
        });
    });

    // 2. Form validation (tekshirish)
    const profileForm = document.querySelector('.profile-form');
    const inputs = profileForm.querySelectorAll('input');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateInput(this);
        });
    });

    function validateInput(input) {
        const value = input.value.trim();
        
        if (value === '') {
            input.style.borderColor = '#ff0000';
            return false;
        } else if (input.type === 'email' && !isValidEmail(value)) {
            input.style.borderColor = '#ff0000';
            showError(input, 'Iltimos, to\'g\'ri email kiriting');
            return false;
        } else {
            input.style.borderColor = '#00ff00';
            removeError(input);
            return true;
        }
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showError(input, message) {
        removeError(input);
        const error = document.createElement('span');
        error.className = 'error-message';
        error.style.color = '#ff0000';
        error.style.fontSize = '12px';
        error.textContent = message;
        input.parentElement.appendChild(error);
    }

    function removeError(input) {
        const error = input.parentElement.querySelector('.error-message');
        if (error) {
            error.remove();
        }
    }

    // 3. Password validation
    const passwordInputs = document.querySelectorAll('.pass-table input[type="password"]');
    const currentPassword = passwordInputs[0];
    const newPassword = passwordInputs[1];
    const confirmPassword = passwordInputs[2];

    confirmPassword.addEventListener('input', function() {
        if (this.value !== newPassword.value) {
            this.style.borderColor = '#ff0000';
            showError(this, 'Parollar mos kelmayapti');
        } else {
            this.style.borderColor = '#00ff00';
            removeError(this);
        }
    });

    // 4. Save Changes button
    const saveBtn = document.querySelector('.save-btn');
    
    saveBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Barcha inputlarni tekshirish
        let isValid = true;
        const allInputs = document.querySelectorAll('input');
        
        allInputs.forEach(input => {
            if (input.value.trim() === '') {
                validateInput(input);
                isValid = false;
            }
        });

        // Parollarni tekshirish
        if (newPassword.value && newPassword.value !== confirmPassword.value) {
            isValid = false;
            showError(confirmPassword, 'Parollar mos kelmayapti');
        }

        if (isValid) {
            // Ma'lumotlarni saqlash
            saveProfile();
        } else {
            showNotification('Iltimos, barcha maydonlarni to\'ldiring!', 'error');
        }
    });

    // 5. Cancel button
    const cancelBtn = document.querySelector('.cancel-btn');
    
    cancelBtn.addEventListener('click', function() {
        // Formani tozalash yoki orqaga qaytish
        if (confirm('Barcha o\'zgarishlarni bekor qilmoqchimisiz?')) {
            location.reload();
        }
    });

    // 6. Ma'lumotlarni saqlash funksiyasi
    function saveProfile() {
        const profileData = {
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            email: document.getElementById('email').value,
            address: document.getElementById('address').value
        };

        // LocalStorage ga saqlash
        localStorage.setItem('userProfile', JSON.stringify(profileData));
        
        // Parolni yangilash (agar kiritilgan bo'lsa)
        if (newPassword.value) {
            // Bu yerda serverga parol yuboriladi
            console.log('Parol yangilandi');
        }

        // Muvaffaqiyatli xabar
        showNotification('Ma\'lumotlar muvaffaqiyatli saqlandi!', 'success');
        
        // 2 soniyadan keyin sahifani yangilash
        setTimeout(() => {
            location.reload();
        }, 2000);
    }

    // 7. Notification ko'rsatish
    function showNotification(message, type) {
        // Notification elementini yaratish
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // CSS stillar
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.padding = '15px 25px';
        notification.style.borderRadius = '5px';
        notification.style.color = '#fff';
        notification.style.fontSize = '14px';
        notification.style.zIndex = '9999';
        notification.style.animation = 'slideIn 0.5s ease';
        
        if (type === 'success') {
            notification.style.backgroundColor = '#4caf50';
        } else {
            notification.style.backgroundColor = '#f44336';
        }
        
        document.body.appendChild(notification);
        
        // 3 soniyadan keyin o'chirish
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 3000);
    }

    // 8. Sahifa yuklanganda saqlangan ma'lumotlarni ko'rsatish
    function loadSavedProfile() {
        const savedProfile = localStorage.getItem('userProfile');
        
        if (savedProfile) {
            const data = JSON.parse(savedProfile);
            document.getElementById('first-name').value = data.firstName || '';
            document.getElementById('last-name').value = data.lastName || '';
            document.getElementById('email').value = data.email || '';
            document.getElementById('address').value = data.address || '';
        }
    }

    // Sahifa yuklanganda ma'lumotlarni yuklash
    loadSavedProfile();

    // 9. Password ko'rsatish/yashirish tugmasi
    passwordInputs.forEach(input => {
        const toggleBtn = document.createElement('span');
        toggleBtn.innerHTML = '👁️';
        toggleBtn.style.position = 'absolute';
        toggleBtn.style.right = '10px';
        toggleBtn.style.cursor = 'pointer';
        toggleBtn.style.userSelect = 'none';
        
        input.parentElement.style.position = 'relative';
        input.parentElement.appendChild(toggleBtn);
        
        toggleBtn.addEventListener('click', function() {
            if (input.type === 'password') {
                input.type = 'text';
                this.innerHTML = '🙈';
            } else {
                input.type = 'password';
                this.innerHTML = '👁️';
            }
        });
    });

    // 10. Real-time parol kuchi tekshiruvi
    newPassword.addEventListener('input', function() {
        const strength = checkPasswordStrength(this.value);
        showPasswordStrength(this, strength);
    });

    function checkPasswordStrength(password) {
        let strength = 0;
        
        if (password.length >= 8) strength++;
        if (password.match(/[a-z]+/)) strength++;
        if (password.match(/[A-Z]+/)) strength++;
        if (password.match(/[0-9]+/)) strength++;
        if (password.match(/[$@#&!]+/)) strength++;
        
        return strength;
    }

    function showPasswordStrength(input, strength) {
        removeError(input);
        
        const strengthBar = document.createElement('div');
        strengthBar.className = 'strength-bar';
        strengthBar.style.height = '5px';
        strengthBar.style.marginTop = '5px';
        strengthBar.style.borderRadius = '3px';
        strengthBar.style.transition = 'all 0.3s';
        
        let color = '';
        let width = '';
        let text = '';
        
        if (strength <= 2) {
            color = '#ff0000';
            width = '33%';
            text = 'Zaif parol';
        } else if (strength <= 3) {
            color = '#ffa500';
            width = '66%';
            text = 'O\'rtacha parol';
        } else {
            color = '#00ff00';
            width = '100%';
            text = 'Kuchli parol';
        }
        
        strengthBar.style.backgroundColor = color;
        strengthBar.style.width = width;
        
        const strengthText = document.createElement('span');
        strengthText.textContent = text;
        strengthText.style.fontSize = '12px';
        strengthText.style.color = color;
        strengthText.style.marginTop = '3px';
        strengthText.style.display = 'block';
        
        const existingBar = input.parentElement.querySelector('.strength-bar');
        if (existingBar) {
            existingBar.remove();
            input.parentElement.querySelector('span').remove();
        }
        
        input.parentElement.appendChild(strengthBar);
        input.parentElement.appendChild(strengthText);
    }
});

// CSS animation uchun
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);