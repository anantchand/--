// डॉक्यूमेंट लोड होने के बाद फंक्शन चलाएं
document.addEventListener('DOMContentLoaded', function() {
    // संपर्क बटन पर क्लिक करने पर ईमेल खुलेगा
    const contactButtons = document.querySelectorAll('.contact-btn');

    contactButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            console.log('संपर्क बटन क्लिक किया गया');
        });
    });

    // पेज लोड होने पर लॉग करें
    console.log('इंटरनेट बाज़ार वेबसाइट सफलतापूर्वक लोड हुई');
});
