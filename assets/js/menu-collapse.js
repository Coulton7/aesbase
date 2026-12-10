document.addEventListener("DOMContentLoaded", function(){
  var natNavItems = document.querySelectorAll('.national-main-nav .navbar-nav .nav-item');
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
  nationalHideLink();
    window.addEventListener('resize', function() {
      nationalHideLink();
  });
}); 

  
  