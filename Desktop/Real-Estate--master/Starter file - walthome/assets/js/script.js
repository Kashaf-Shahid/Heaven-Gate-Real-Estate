document.addEventListener('DOMContentLoaded', () => {

    /* --- DOM ELEMENT SELECTIONS --- */
    const header = document.querySelector('.header');
    const navToggleBtn = document.querySelector('.nav-toggle-btn');
    const navbar = document.querySelector('.navbar');
    const allNavLinks = document.querySelectorAll('.navbar-link');
    const favButtons = document.querySelectorAll('.fav-btn');

    /* --- 1. STICKY HEADER FUNCTIONALITY --- */
    // The header becomes "sticky" (gets the 'active' class) after this scroll distance.
    const HEADER_SCROLL_HEIGHT = 100;

    const handleStickyHeader = () => {
        if (header) {
            if (window.scrollY >= HEADER_SCROLL_HEIGHT) {
                header.classList.add('active');
            } else {
                header.classList.remove('active');
            }
        }
    };

    // Attach event listeners for scrolling and page load
    window.addEventListener('scroll', handleStickyHeader);
    window.addEventListener('load', handleStickyHeader);

    /* --- 2. MOBILE NAVIGATION TOGGLE FUNCTIONALITY --- */
    const toggleNavbar = () => {
        if (navbar && navToggleBtn) {
            navbar.classList.toggle('active');
            navToggleBtn.classList.toggle('active');
        }
    };

    if (navToggleBtn) {
        // Toggle the menu when the button is clicked
        navToggleBtn.addEventListener('click', toggleNavbar);
    }

    // Close the menu when a link is clicked
    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Only close if the menu is currently open (has 'active' class)
            if (navbar && navbar.classList.contains('active')) {
                toggleNavbar();
            }
        });
    });

    // Close the menu if the user clicks anywhere outside the menu/button area
    document.addEventListener('click', (event) => {
        if (navbar && navToggleBtn && navbar.classList.contains('active')) {
            const isClickInsideNavbar = navbar.contains(event.target);
            const isClickOnToggleBtn = navToggleBtn.contains(event.target);

            if (!isClickInsideNavbar && !isClickOnToggleBtn) {
                toggleNavbar();
            }
        }
    });

    /* --- 3. FAVORITE BUTTON TOGGLE FUNCTIONALITY --- */
    favButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Prevent the button click from activating a parent link or navigation
            event.preventDefault(); 
            
            // Toggle the 'active' class, which the CSS uses to set the icon FILL property
            button.classList.toggle('active');

            // console.log(`Favorite status changed: ${button.classList.contains('active') ? 'Added' : 'Removed'}`);
        });
    });

});