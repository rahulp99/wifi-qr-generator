# Wi-Fi QR Code Generator

A meaningful, client-side web application that allows users to generate secure QR codes for sharing Wi-Fi credentials instantly. No more typing long, complicated passwords!

![Project Banner](https://via.placeholder.com/800x400?text=Wi-Fi+QR+Generator+Preview)

## 🚀 Features

- ** Instant Generation**: Create Wi-Fi QR codes in milliseconds.
- **🔒 Secure & Private**: 100% client-side processing. Your Wi-Fi credentials **never** leave your browser.
- **🎨 Premium UI**: Modern, glassmorphism-inspired design with dark mode aesthetics.
- **📱 Mobile Responsive**: Works perfectly on desktop and mobile devices.
- **📥 Download Support**: Save the generated QR code as an image to print or share.
- **⚙️ Flexible Security**: Supports WPA/WPA2/WPA3, WEP, and Open networks.

## 🛠️ Tech Stack

- **HTML5**: Semantic structure.
- **CSS3**: Custom properties, Flexbox, Glassmorphism effects.
- **JavaScript (ES6+)**: Logic for string formatting and DOM manipulation.
- **Library**: [qrcode.js](https://davidshimjs.github.io/qrcodejs/) for QR rendering.
- **Font**: [Outfit](https://fonts.google.com/specimen/Outfit) from Google Fonts.

## 🏁 How to Run

Since this is a static web application, you don't need to install any complex backend dependencies.

### Option 1: Live Preview (Local)
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/wifi-qr-generator.git
   ```
2. Navigate to the project folder:
   ```bash
   cd wifi-qr-generator
   ```
3. Open `index.html` in your web browser.

### Option 2: Serve Locally (Optional)
If you prefer running it on a local server (e.g., to test on mobile via local network):

Using Python:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## 📖 Usage Guide

1. **Enter SSID**: Type the name of your Wi-Fi network.
2. **Select Security**: Choose your network's security type (Standard WPA is most common).
   - If you select "Open", the password field will be disabled.
3. **Enter Password**: Type your Wi-Fi password.
4. **Generate**: Click the "Generate QR Code" button.
5. **Scan**: Use your phone's camera or a QR scanner app to connect instantly.
6. **Download**: Click "Download QR Image" to save the code for later use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/yourusername/wifi-qr-generator/issues).

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

Made with ❤️ by Rahul
