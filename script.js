// CASH APP - Client-side functionality

document.addEventListener('DOMContentLoaded', function() {
    // Navigation
    const navLinks = document.querySelectorAll('nav ul li a');
    const sections = document.querySelectorAll('main section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get target section from href
            const targetId = this.getAttribute('href').substring(1);
            
            // Hide all sections
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show target section
            document.getElementById(targetId).classList.add('active');
            
            // Update active state in navigation
            navLinks.forEach(link => {
                link.parentElement.classList.remove('active');
            });
            this.parentElement.classList.add('active');
        });
    });

    // Send Money Form
    const sendForm = document.getElementById('sendForm');
    sendForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const recipient = document.getElementById('recipient').value;
        const amount = document.getElementById('amount').value;
        const note = document.getElementById('note').value;
        
        // In a real app, this would send data to a server
        alert(`Sending $${amount} to ${recipient}${note ? '\nNote: ' + note : ''}\n\nThis is a demo - no real transaction occurred.`);
        
        // Reset form
        sendForm.reset();
    });

    // Profile Form
    const profileForm = document.getElementById('profileForm');
    const cashtagDisplay = document.getElementById('cashtag');
    const cashtagInput = document.getElementById('cashtagInput');
    
    // Load profile data from localStorage if available
    if (localStorage.getItem('cashAppProfile')) {
        const profile = JSON.parse(localStorage.getItem('cashAppProfile'));
        document.getElementById('fullName').value = profile.fullName || '';
        document.getElementById('email').value = profile.email || '';
        document.getElementById('phone').value = profile.phone || '';
        cashtagInput.value = profile.cashtag || '';
        cashtagDisplay.textContent = '@' + (profile.cashtag || 'username');
    }
    
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const profileData = {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            cashtag: cashtagInput.value
        };
        
        // Save to localStorage
        localStorage.setItem('cashAppProfile', JSON.stringify(profileData));
        
        // Update display
        cashtagDisplay.textContent = '@' + cashtagInput.value;
        
        alert('Profile updated successfully!');
    });

    // Balance Section
    const balanceAmount = document.querySelector('.balance-amount');
    const refreshButton = document.getElementById('refreshBalance');
    
    // Load balance from localStorage or set default
    let balance = localStorage.getItem('cashAppBalance') ? parseFloat(localStorage.getItem('cashAppBalance')) : 0;
    
    function updateBalanceDisplay() {
        balanceAmount.textContent = '$' + balance.toFixed(2);
    }
    
    // Initial display
    updateBalanceDisplay();
    
    refreshButton.addEventListener('click', function() {
        // In a real app, this would fetch from a server
        // For demo, we'll just update the display (balance doesn't change)
        updateBalanceDisplay();
        
        // Show feedback
        const originalText = refreshButton.textContent;
        refreshButton.textContent = 'Refreshed!';
        setTimeout(() => {
            refreshButton.textContent = originalText;
        }, 2000);
    });

    // Initialize with Send section active
    document.getElementById('send').classList.add('active');
    document.querySelector('nav ul li:first-child').classList.add('active');
});