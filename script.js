document.addEventListener('DOMContentLoaded', () => {
    const moonCoinImage = document.getElementById('moonCoinImage');
    const launchButton = document.getElementById('launchButton');

    // Add a class for the initial glow animation to the coin
    moonCoinImage.classList.add('glowing');

    // Example of a simple interaction:
    // When the "Prepare for Moonshot!" button is clicked,
    // you could temporarily change its text or disable it.
    launchButton.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default link behavior for now
        
        // In a real scenario, you'd navigate or show a popup
        console.log("Moonshot button clicked! Redirecting to launch info...");
        
        // For demonstration, let's change the text temporarily
        const originalText = launchButton.textContent;
        launchButton.textContent = "Loading Launch Info...";
        launchButton.disabled = true; // Disable to prevent multiple clicks
        
        setTimeout(() => {
            // Revert or redirect after a delay
            launchButton.textContent = originalText;
            launchButton.disabled = false;
            
            // **IMPORTANT:** Replace '#' with your actual launch information page or a popup function
            alert("Launch details coming soon! Follow our social media for updates!");
            // window.location.href = "YOUR_LAUNCH_INFO_PAGE.html"; 
        }, 2000);
    });

    // You could add more interactive elements here, e.g.,
    // a small particle effect on hover over the coin or a countdown timer.
});
