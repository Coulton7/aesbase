var overlayBtn = document.getElementById('overlay-btn');
var natNavItems = document.querySelectorAll('.national-main-nav .navbar-nav .nav-item');

function autocollapse() {
    var navbar = document.getElementById('autocollapse');
    navbar.classList.remove('collapsed');

    if(overlayBtn){
      if(navbar.innerHeight > 100) {
        navbar.classList.add('collapsed');
        document.getElementById('overlay-btn').classList.add('display-none-important');
      } else {
        navbar.classList.remove('collapsed');
        document.getElementById('overlay-btn').classList.remove('display-none-important');
      }
    }
  }
  
  function menuItemOverlay() {
    if (overlayBtn){
      if(window.innerWidth > 992) {
        let overlayBtns = document.querySelector('.overlay-btn').getBoundingClientRect();
        let overlayBtnLeft = overlayBtns.left;
        let menuItem = document.querySelector('.desktop-last').getBoundingClientRect();
        let menuItemRight = menuItem.right;
    
        if ((menuItemRight > overlayBtnLeft)) {
          document.getElementById('overlay-btn').classList.add('display-none-important');
        }
        else {
          document.getElementById('overlay-btn').classList.remove('display-none-important');
        }
      }
    }
  }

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
  
  document.addEventListener("DOMContentLoaded", autocollapse);
  document.addEventListener("DOMContentLoaded", menuItemOverlay);
  window.addEventListener('resize', function() {
    if(overlayBtn){
      if(overlayBtn.classList.contains("change")) {
        return;
      } else {
        autocollapse();
      }
    }
    nationalHideLink();
  });
  window.addEventListener('resize', function() {
    if(overlayBtn){
      if(this.overlayBtn.classList.contains("change")) {
        return;
      } else {
        menuItemOverlay();
      }
    }
    nationalHideLink();
  });
  