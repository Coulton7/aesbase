document.addEventListener("DOMContentLoaded", function() {

    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))
    var nav = document.querySelector('.main-menu');
    var nationalFlag = document.querySelector(".navbar-flag")

    var resourceSearchTriegger = document.querySelector("#global-overlay-search");
    if(resourceSearchTriegger){
        resourceSearchTriegger.addEventListener('click', function(){
            var resouceSearch = document.querySelector('#resourceSearch')
            bootstrap.Tab.getOrCreateInstance(resouceSearch).show()
        })
    }

    if(!nav) {
        document.querySelector('.navbar-toggler').style.display = "none";
        document.querySelector('.collapse').style.display="flex";
    }

    if(nationalFlag) {
        document.querySelector('.navbar-toggler').classList.add("flag-space");
    }

    var hashTab = window.location.hash;
    var tourTabs = document.querySelector('.blue-tabs');

    if(tourTabs) {
        if(hashTab != '' && hashTab != '#howto'){
            document.querySelector('#howto').classList.remove('active', 'show');
            document.querySelector(hashTab).classList.add('active', 'show');
        }
    }

    var sustainCarousel = document.getElementById("sustainRes");
    if(sustainCarousel){

        var itemFirst    = sustainCarousel.querySelector('.carousel-item');
        var allSlides    = sustainCarousel.querySelectorAll('.carousel-item');
        var itemLast     = allSlides[allSlides.length - 1];
        var controlLeft  = document.querySelector('.carousel-control-prev');
        var controlRight = document.querySelector('.carousel-control-next');

        showHideControls();

        sustainCarousel.addEventListener('slid.bs.carousel', function(){
            showHideControls();
        });

        function showHideControls() {
            if ( itemFirst.classList.contains('active') ) {
                controlLeft.classList.add('d-none');
            } else {
                controlLeft.classList.remove('d-none');
            }
            if ( itemLast.classList.contains('active') ) {
                controlRight.classList.add('d-none');
            } else {
                controlRight.classList.remove('d-none');
            }
        }
    }

    document.querySelector(".form-submit").click(function(){
        e.preventDefault();
        var url = document.querySelector("#res-cat").value;
        setTimeout(function(){
            window.location.href = url;
        }, 200)
  });
});