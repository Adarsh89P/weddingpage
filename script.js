// NAVIGATION
function openEditor() {
  window.location.href = "editor.html";
}


// RUN ONLY ON EDITOR PAGE
document.addEventListener("DOMContentLoaded", () => {
    
    // Check if we are on the editor page before running
    if (document.getElementById("groom")) {
        
        const inputs = document.querySelectorAll("input, textarea");

        // Listen for typing on any input
        inputs.forEach(input => {
            input.addEventListener("input", updatePreview);
        });

  function updatePreview() {
            // 1. Update Names
            const groom = document.getElementById("groom").value || "Groom";
            const bride = document.getElementById("bride").value || "Bride";
            
            if (document.getElementById("previewGroom")) document.getElementById("previewGroom").textContent = groom;
            if (document.getElementById("previewBride")) document.getElementById("previewBride").textContent = bride;

            // 2. Update Date
            const date = document.getElementById("date").value;
            if (document.getElementById("previewDate")) document.getElementById("previewDate").textContent = date;

            // 3. Update Parents
            const gParents = document.getElementById("groomParents")?.value || "";
            const bParents = document.getElementById("brideParents")?.value || "";
            const previewParents = document.getElementById("previewParents");
            
            if (previewParents) {
                if (gParents && bParents) {
                    previewParents.textContent = gParents + " & " + bParents;
                } else {
                    // If only one is filled out, just show that one
                    previewParents.textContent = gParents || bParents; 
                }
            }

            // 4. Update Venue & Address (Matching the exact HTML IDs)
            const venue = document.getElementById("weddingVenue")?.value || "";
            if (document.getElementById("previewVenue")) document.getElementById("previewVenue").textContent = venue;

            const address = document.getElementById("weddingAddress")?.value || "";
            if (document.getElementById("previewAddress")) document.getElementById("previewAddress").textContent = address;
        }

        // --- IMAGE PREVIEW ---
        const photoInput = document.getElementById("photos");
        if (photoInput) {
            photoInput.addEventListener("change", function () {
                let gallery = document.getElementById("gallery");
                if (!gallery) return;
                
                gallery.innerHTML = "";
                let files = this.files;

                for (let i = 0; i < files.length; i++) {
                    let img = document.createElement("img");
                    img.src = URL.createObjectURL(files[i]);
                    // Add some quick styling so they look nice on the card
                    img.style.maxWidth = "100px";
                    img.style.margin = "10px";
                    img.style.borderRadius = "4px";
                    gallery.appendChild(img);
                }
            });
        }
      }
});
// --- QR CODE GENERATOR ---
function generateQR() {
    let urlInput = document.getElementById("photoUrl").value;
    let qrContainer = document.getElementById("qrcode-container");

    if (!urlInput) {
        alert("Please enter a Photo Sharing URL first.");
        return;
    }

    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: urlInput,
        width: 80,
        height: 80,
        colorDark : "#2c3a32", // Matches your dark green theme
        colorLight : "#ffffff"
    });
}

// --- DOWNLOAD IMAGE ---
function downloadImage() {
    const cardElement = document.getElementById("card");
    if (!cardElement) return;

    // Temporarily hide the shadow so it doesn't mess up the downloaded PNG border
    const originalShadow = cardElement.style.boxShadow;
    cardElement.style.boxShadow = "none";

    html2canvas(cardElement, { scale: 2 }).then(canvas => {
        let link = document.createElement("a");
        link.download = "luxuria-invitation.png";
        link.href = canvas.toDataURL("image/png");
        link.click();
        
        // Restore the shadow
        cardElement.style.boxShadow = originalShadow;
    });
}

// --- NAVIGATION ---
function openEditor() {
    window.location.href = "editor.html";
}
const rightThemeContainer = document.getElementById('right-theme-container');
        const cardElement = document.getElementById('card');

        // Check if the right sidebar exists on this page
        if (rightThemeContainer && cardElement) {
            
            // Loop through the MASTER TEMPLATES array
            TEMPLATES.forEach(template => {
                
                // Create the large thumbnail button
                const btn = document.createElement('button');
                btn.className = 'design-thumb';
                
                // Show the name of the theme inside the box
                btn.innerHTML = `<span>${template.name}</span>`;
                
                // Apply the visual styles from your array
                btn.style.backgroundColor = template.thumbBg;
                btn.style.borderRadius = template.borderRadius;
                // We use border Bottom to hint at the color without overriding the active gold ring
                btn.style.borderBottom = `5px solid ${template.thumbBorder}`;

                // When user clicks the thumbnail in the right sidebar
                btn.addEventListener('click', () => {
                    // Remove 'active' status from all thumbnails
                    document.querySelectorAll('.design-thumb').forEach(b => b.classList.remove('active'));
                    
                    // Add 'active' status to the clicked one
                    btn.classList.add('active');

                    // Apply the theme class to the main center card
                    cardElement.className = 'invitation-card';
                    cardElement.classList.add(template.id);
                });

                // Inject it into the right sidebar
                rightThemeContainer.appendChild(btn);
            });

            // Set the default theme on load
            const urlParams = new URLSearchParams(window.location.search);
            const initialTheme = urlParams.get('theme') || 'theme-classic-gold';
            
            cardElement.classList.add(initialTheme);
            
            // Try to set the initial active thumbnail (optional polish)
            const firstActive = rightThemeContainer.querySelector(`[style*="${TEMPLATES.find(t => t.id === initialTheme)?.thumbBg}"]`);
            if (firstActive) firstActive.classList.add('active');
        }
// Attach navigation to all template cards on the home page
document.querySelectorAll(".template-card").forEach(card => {
    card.addEventListener("click", () => {
        window.location.href = "editor.html";
    });
});