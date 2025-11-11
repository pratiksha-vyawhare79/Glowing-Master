document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const responseDiv = document.getElementById('response');

    form.addEventListener('submit', function(event) {
        event.preventDefault();

        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Create mailto link
        const mailtoLink = `mailto:mmore9536@gmail.com?subject=Message%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`;

        // Open mail client or fallback to direct mail
        if (navigator && navigator.msLaunchUri) {
            navigator.msLaunchUri(mailtoLink);
        } else if (navigator && navigator.userAgent.match(/(iPad|iPhone|iPod)/i)) {
            window.location.href = `mailto:mmore9536@gmail.com?subject=Message%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`;
        } else {
            const win = window.open(mailtoLink, '_blank');
            if (win) {
                // Focus on the new window
                win.focus();
            } else {
                // If popups are blocked, fallback to direct mail
                window.location.href = `mailto:mmore9536@gmail.com?subject=Message%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message)}`;
            }
        }

        // Display response
        responseDiv.innerText = 'Message sent successfully!';
        setTimeout(function() {
            responseDiv.innerText = '';
        }, 5000);
    });
});


