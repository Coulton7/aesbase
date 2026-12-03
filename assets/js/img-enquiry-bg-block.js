document.addEventListener('DOMContentLoaded', function(){

  if(document.querySelectorAll('.block-productenquiry').length > 0) {

    var prodImg;

    if(!document.querySelector(".prod-image-container")){
      prodImg = document.querySelector('#enqImg').getAttribute('src');
    } else {
      prodImg = document.querySelector('.views-view-responsive-grid--horizontal .views-view-responsive-grid__item:nth-child(1) img').getAttribute('src');
    }

    document.querySelector('.block-productenquiry').style.backgroundImage = "url('" + prodImg + "')"
  }

  if(document.querySelectorAll('.block-solutionsenquiry').length > 0) {
    var indImg;

    var automotive = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Automotive.webp"');
    var biofuel = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Biofuels.webp"');
    var chemical = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Chemical.webp"');
    var construction = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Construction.webp"')
    var food = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Food-and-Beverage.webp"');
    var marine = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Marine.webp"');
    var metal = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Metal-Processing.webp"');
    var mining = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Mining-and-Minerals.webp"');
    var oil = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Oil-and-Gas.webp"');
    var power = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Power-Generation.webp"');
    var pharmacutical = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Pharmaceutical.webp"');
    var pulp = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Pulp-and-Paper.webp"');
    var textiles = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Textile-silver.webp"');
    var water = document.querySelector('img[src="https://static.aesseal.com/graphics/industry/Water-and-Waste-Water.webp"');

    var compatibility = document.querySelector('img[src="https://static.aesseal.com/graphics/cases/Compatibility.svg"');
    var custom = document.querySelector('img[src="https://static.aesseal.com/graphics/cases/CustomDesign.svg"');
    var energy = document.querySelector('img[src="https://static.aesseal.com/graphics/cases/EnergySavings.svg"');
    var fast = document.querySelector('img[src="https://static.aesseal.com/graphics/cases/FastDelivery.svg"');
    var install = document.querySelector('img[src="https://static.aesseal.com/graphics/cases/InstallationHelp.svg"');
    var reliability = document.querySelector('img[src="https://static.aesseal.com/graphics/cases/Reliability_MTBF.svg"');
    var safety = document.querySelector('img[src="https://static.aesseal.com/graphics/cases/SafetyImprovement.svg"');
    var training = document.querySelector('img[src="https://static.aesseal.com/graphics/cases/TrainingAdvice.svg"');
    var waterSaving = document.querySelector('img[src="https://static.aesseal.com/graphics/cases/WaterSavings.svg"');


    if(automotive) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Automotive.jpg"
    } else if (biofuel) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Biofuels.jpg"
    } else if (chemical) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Compatability.webp"
    } else if (construction) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatmobile/Construction.jpg"
    } else if (food) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Food-and-beverage.jpg"
    } else if (marine) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Marine.jpg"
    } else if (metal) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Metal-Processing.jpg"
    } else if (mining) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Mining-and-Minerals.jpg"
    } else if (oil) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Oil-and-Gas.jpg"
    } else if (power) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Power-Generation.jpg"
    }else if (pharmacutical) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Pharmaceutical.jpg"
    } else if (pulp) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Pulp-and-Paper.jpg"
    } else if (textiles) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Textiles-Industry.webp"
    } else if (water) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Water-and-Waste-Water.jpg"
    } else if (compatibility) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Compatability.webp"
    } else if (custom) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Custom-Design.webp"
    } else if (energy) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Energy-Savings.webp"
    } else if (fast) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Fast-Delivery.webp"
    } else if (install) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Installation-Help.webp"
    } else if (reliability) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Reliability-MTBF.webp"
    } else if (safety) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Safety-Improvements.webp"
    } else if (training) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Training-Advice.webp"
    } else if (waaterSaving) {
      indImg = "https://static.aesseal.com/photo/wavehead/wideformatfull/Water-Savings.webp"
    }

  document.querySelector('.block-solutionsenquiry').style.backgroundImage =  "url('" + indImg + "')";
  }
});
