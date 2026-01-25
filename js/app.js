// import DATA from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Load data into UI
    document.getElementById('org-name').textContent = DATA.orgName;
    document.getElementById('status-badge').textContent = DATA.statusBadge;
    document.getElementById('headline').textContent = DATA.headline;
    document.getElementById('message').textContent = DATA.message;
    document.getElementById('whatsapp-line').textContent = DATA.whatsappMessage;
    document.getElementById('footer').textContent = DATA.footer;

    // Membership Button
    const membershipBtn = document.getElementById('membership-btn');
    if (membershipBtn && DATA.membershipUrl) {
        membershipBtn.href = DATA.membershipUrl;
    }

    // Load Logo
    const logoImg = document.getElementById('logo');
    if (DATA.logoPath) {
        logoImg.src = DATA.logoPath;
    } else {
        const logoContainer = document.querySelector('.logo-container');
        if (logoContainer) logoContainer.style.display = 'none';
    }

    // Set Social Links
    document.getElementById('fb-link').href = DATA.socialLinks.facebook;
    document.getElementById('ig-link').href = DATA.socialLinks.instagram;
    document.getElementById('wa-link').href = DATA.socialLinks.whatsapp;

    // 2. Handle Form Submission (Web3Forms)
    const form = document.getElementById('form');
    const submitBtn = form?.querySelector('button[type="submit"]');

    if (form && submitBtn) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            formData.append("access_key", DATA.web3FormsKey);

            const originalText = submitBtn.textContent;

            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;

            try {
                const response = await fetch(DATA.formAction, {
                    method: "POST",
                    body: formData
                });

                const resultData = await response.json();

                if (response.ok) {
                    showToast("Success! Your message has been sent.", "success");
                    form.reset();
                } else {
                    showToast("Error: " + (resultData.message || "Submission failed"), "error");
                }

            } catch (error) {
                console.error("Form error:", error);
                showToast("Something went wrong. Please try again.", "error");
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // 3. Toast Message System
    function showToast(message, type) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.className = `toast ${type}`;

        setTimeout(() => {
            toast.classList.add('hidden');
        }, 5000);

        // Remove hidden class to show
        toast.classList.remove('hidden');
    }
});
