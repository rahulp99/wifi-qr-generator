document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('wifi-form');
    const securitySelect = document.getElementById('security');
    const passwordGroup = document.getElementById('password-group');
    const passwordInput = document.getElementById('password');
    const qrResult = document.getElementById('qr-result');
    const qrcodeContainer = document.getElementById('qrcode');
    const downloadBtn = document.getElementById('download-btn');

    let qrcode = new QRCode(qrcodeContainer, {
        width: 200,
        height: 200,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });

    // Handle security type change
    securitySelect.addEventListener('change', () => {
        const securityType = securitySelect.value;
        if (securityType === 'nopass') {
            passwordGroup.style.display = 'none';
            passwordInput.removeAttribute('required');
            passwordInput.value = '';
        } else {
            passwordGroup.style.display = 'flex';
            passwordInput.setAttribute('required', '');
        }
    });

    // Validates form
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const ssid = document.getElementById('ssid').value.trim();
        const security = securitySelect.value;
        const password = passwordInput.value.trim();
        const hidden = document.getElementById('hidden').checked;

        if (!ssid) {
            alert('Please enter a Network Name (SSID)');
            return;
        }

        if (security !== 'nopass' && !password) {
            alert('Password is required for secured networks');
            return;
        }

        generateQRCode(ssid, security, password, hidden);
    });

    function generateQRCode(ssid, security, password, hidden) {
        // Construct the Wi-Fi string string based on standard format:
        // WIFI:T:WPA;S:Mynetwork;P:mypass;H:false;;
        
        let wifiString = `WIFI:T:${security};S:${escapeSpecialChars(ssid)};`;
        
        if (security !== 'nopass') {
            wifiString += `P:${escapeSpecialChars(password)};`;
        }
        
        wifiString += `H:${hidden};;`;

        console.log('Generating QR for:', wifiString);

        // Clear previous QR code if any (qrcode.js append method needs this or use makeCode)
        // qrcode.js makeCode updates the existing one.
        qrcode.makeCode(wifiString);

        // Show result section
        qrResult.classList.remove('hidden');
        
        // Scroll to result
        qrResult.scrollIntoView({ behavior: 'smooth' });
    }

    // Escape special characters ; : \ , " which might break the schema
    // Although the standard is loose, escaping backslash and semicolon is good practice
    // For simple WIFI strings, often just plain text works, but some readers are picky.
    // The most critical ones to escape for the WIFI: format are semicolon and colon if they appear in text.
    // However, the ZXing standard implies simply escaping with backslash.
    function escapeSpecialChars(str) {
        return str.replace(/([\\;,:])/g, '\\$1');
    }

    // Download QR Code
    downloadBtn.addEventListener('click', () => {
        // Find the image created by qrcode.js
        const img = qrcodeContainer.querySelector('img');
        
        if (img && img.src) {
            const link = document.createElement('a');
            link.href = img.src;
            link.download = 'wifi-qr-code.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            // Fallback for canvas if img not ready (some browsers/versions of lib)
            const canvas = qrcodeContainer.querySelector('canvas');
            if (canvas) {
                const link = document.createElement('a');
                link.href = canvas.toDataURL("image/png");
                link.download = 'wifi-qr-code.png';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        }
    });
});
