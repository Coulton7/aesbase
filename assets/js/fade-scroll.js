document.addEventListener("DOMContentLoaded", function() {
    const textLogo = document.querySelector('.textlogo');
    const navbar = document.querySelector('.bg-transparent .navbar-collapse');
    var navItems = document.querySelectorAll('.navbar-nav .nav-item');
    var natNavItems = document.querySelectorAll('.national-main-nav .navbar-nav .nav-item');
    var navLinks = document.querySelectorAll('.navbar-nav a.nav-link');
    var natNavLinks = document.querySelectorAll('.national-main-nav .navbar-nav a.nav-link');
    var overlayLink = document.querySelector('.overlay-btn');
    var scrollNav = document.querySelector('.scroll-nav');
    
    function fadeScroll() {
        window.addEventListener('scroll', function(e) {
            var scrollPos = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
            textLogo.style.opacity = Math.max(0, Math.min(1, +scrollPos / 600));
            navbar.style.backgroundColor = "rgba(255,255,255,"+ Math.max(0, Math.min(1, +scrollPos / 600)); +")";
    
            if(scrollPos/600 >= 0.75) {
                for (var i = 0; i < navLinks.length; i++) {
                    navLinks[i].classList.add('normText');
                    overlayLink.classList.add('normText');
                }
                scrollNav.classList.add('shadow-back');
            }
    
            if(scrollPos/600 < 0.75) {
                for (var x = 0; x < navLinks.length; x++) {
                    navLinks[x].classList.remove('normText');
                    overlayLink.classList.remove('normText');
                }
                scrollNav.classList.remove('shadow-back');
            }
        });
    };

    function hideLink() {
        if(!navItems[6]) {
            return;
        } else {
            if(window.innerWidth < 1300) {
                navItems[6].style.display = 'none';
            } else if(window.innerWidth > 1300) {
                navItems[6].style.display = 'block';
            }
        }

        if(!navItems[5]) {
            return;
        } else {
            if(window.innerWidth < 1200) {
                navItems[5].style.display = 'none';
            } else if(window.innerWidth > 1200) {
                navItems[5].style.display = 'block';
            }
        }

        if(!navItems[4]) {
            return;
        } else {
            if(window.innerWidth < 1050) {
                navItems[4].style.display = 'none';
            } else if(window.innerWidth > 1050) {
                navItems[4].style.display = 'block';
            }
        }
    }

    hideLink();

    function nationalHideLink() {
        if(!natNavItems[1]) {
            return;
        } else {
            if(window.innerWidth < 1300) {
                natNavItems[1].style.display = 'none';
            } else if(window.innerWidth > 1300) {
                natNavItems[1].style.display = 'block';
            }
        }

        if(!natNavItems[4]){
            return;
        } else {
            if(window.innerWidth < 1100){
                natNavItems[4].style.display = 'none';
            } else if(window.innerWidth > 1100){
                natNavItems[4].style.display = 'block';
            }
        }
    }

    if(window.innerWidth > 991) {
        textLogo.style.opacity = -1.03;
        navbar.style.backgroundColor = "rgba(255,255,255,0)";
        fadeScroll();

    } else {
        textLogo.style.opacity = 1;
        navbar.style.backgroundColor = "rgba(255,255,255,1)";
        scrollNav.classList.add('shadow-back');
        hideLink();
        nationalHideLink();
    }

    window.addEventListener('resize', function(){
        if(window.innerWidth > 991) {
            textLogo.style.opacity = -1.03;
            navbar.style.backgroundColor = "rgba(255,255,255,0)";
            fadeScroll();
            scrollNav.classList.remove('shadow-back');
        } else {
            textLogo.style.opacity = 1;
            navbar.style.backgroundColor = "rgba(255,255,255,1)";
            scrollNav.classList.add('shadow-back')
        }
        hideLink();
        nationalHideLink();
        
    });
});