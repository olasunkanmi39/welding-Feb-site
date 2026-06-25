


 // 1. FIXED: Job Estimator Math logic added
        function calculateEstimate() {
            const basePrice = parseFloat(document.getElementById('projectType').value);
            const scaleMultiplier = parseFloat(document.getElementById('materialScale').value);
            const finalEstimate = basePrice * scaleMultiplier;
            
            document.getElementById('costOutput').textContent = '$' + finalEstimate.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
        }

        // 2. FIXED: Interactive modal functionality for CAC popup
        const modal = document.getElementById('cacModal');
        document.getElementById('viewCacBtn').addEventListener('click', () => modal.style.display = 'block');
        document.getElementById('closeCacBtn').addEventListener('click', () => modal.style.display = 'none');
        window.addEventListener('click', (e) => { if(e.target === modal) modal.style.display = 'none'; });

        // 3. Contact Form Submission logic to Google Apps Script Web App
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            sendToGoogleAppsScript(formData);
        });
        
        function sendToGoogleAppsScript(formData) {
            const scriptURL = 'https://script.google.com/macros/s/AKfycbyAFuyiq-EnKpyPJjuaIcp_aNjJ4leAWPX3wX_SnvwjR-0o7Fq57nFXE18KGfTAdx4/exec';
            
            fetch(scriptURL, {
                method: 'POST',
                mode: 'no-cors', 
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })
            .then(response => {
                document.getElementById('contactForm').reset();
                showStatus('Thank you! Your message has been sent. We will get back to you soon.', 'success');
            })
            .catch(error => {
                console.error('Error:', error);
                showStatus('Failed to send message. Please try again.', 'error');
            });
        }
             
        function showStatus(message, type) {
            const statusDiv = document.getElementById('status');
            statusDiv.textContent = message;
            if (type === 'success') {
                statusDiv.style.backgroundColor = '#d4edda';
                statusDiv.style.color = '#155724';
            } else {
                statusDiv.style.backgroundColor = '#f8d7da';
                statusDiv.style.color = '#721c24';
            }
            statusDiv.style.display = 'block';
            setTimeout(() => { statusDiv.style.display = 'none'; }, 6000);
        }


document.addEventListener("DOMContentLoaded", () => {
            const menuToggle = document.querySelector(".menu-toggle");
            const navMenu = document.querySelector(".nav-menu");
            
            if (menuToggle && navMenu) {
                const toggleIcon = menuToggle.querySelector("i");

                menuToggle.addEventListener("click", (event) => {
                    navMenu.classList.toggle("open");
                    
                    // Force the dropdown layout to change visually
                    if (navMenu.classList.contains("open")) {
                        navMenu.style.display = "flex";
                        if (toggleIcon) toggleIcon.className = "fa-solid fa-xmark";
                    } else {
                        navMenu.style.display = "none";
                        if (toggleIcon) toggleIcon.className = "fa-solid fa-bars";
                    }
                    event.stopPropagation();
                });

                // Auto close menu if clicking anywhere else on screen
                document.addEventListener("click", (event) => {
                    if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
                        navMenu.classList.remove("open");
                        navMenu.style.display = "none";
                        if (toggleIcon) toggleIcon.className = "fa-solid fa-bars";
                    }
                });
            } else {
                console.error("JavaScript Error: Could not find .menu-toggle or .nav-menu elements in the HTML.");
            }
        });