 AOS.init({
 	duration: 800,
 	easing: 'slide'
 });

(function($) {

	"use strict";

	var isMobile = {
		Android: function() {
			return navigator.userAgent.match(/Android/i);
		},
			iOS: function() {
			return navigator.userAgent.match(/iPhone|iPad|iPod/i);
		},
			Windows: function() {
			return navigator.userAgent.match(/IEMobile/i);
		},
			any: function() {
			return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
		}
	};


	$(window).stellar({
    responsive: true,
    parallaxBackgrounds: true,
    parallaxElements: true,
    horizontalScrolling: false,
    hideDistantElements: false,
    scrollProperty: 'scroll',
    horizontalOffset: 0,
	  verticalOffset: 0
  });


	var fullHeight = function() {

		$('.js-fullheight').css('height', $(window).height());
		$(window).resize(function(){
			$('.js-fullheight').css('height', $(window).height());
		});

	};
	fullHeight();

	var loader = function() {
		setTimeout(function() { 
			if($('#ftco-loader').length > 0) {
				$('#ftco-loader').removeClass('show');
			}
		}, 1);
	};
	loader();

   $.Scrollax();

	var carousel = function() {
		$('.home-slider').owlCarousel({
	    loop:true,
	    autoplay: true,
	    margin:0,
	    animateOut: 'fadeOut',
	    animateIn: 'fadeIn',
	    nav:false,
	    autoplayHoverPause: false,
	    items: 1,
	    navText : ["<span class='ion-md-arrow-back'></span>","<span class='ion-chevron-right'></span>"],
	    responsive:{
	      0:{
	        items:1
	      },
	      600:{
	        items:1
	      },
	      1000:{
	        items:1
	      }
	    }
		});
		$('.carousel-testimony').owlCarousel({
			autoplay: true,
			autoHeight: true,
			center: true,
			loop: true,
			items:1,
			margin: 30,
			stagePadding: 0,
			nav: false,
			dots: true,
			navText: ['<span class="ion-ios-arrow-back">', '<span class="ion-ios-arrow-forward">'],
			responsive:{
				0:{
					items: 1
				},
				600:{
					items: 1
				},
				1000:{
					items: 1
				}
			}
		});
	};
	carousel();

	$('nav .dropdown').hover(function(){
		var $this = $(this);
		$this.addClass('show');
		$this.find('> a').attr('aria-expanded', true);
		$this.find('.dropdown-menu').addClass('show');
	}, function(){
		var $this = $(this);
			$this.removeClass('show');
			$this.find('> a').attr('aria-expanded', false);
			$this.find('.dropdown-menu').removeClass('show');
	});


	$('#dropdown04').on('show.bs.dropdown', function () {
	  console.log('show');
	});

	var scrollWindow = function() {
		$(window).scroll(function(){
			var $w = $(this),
					st = $w.scrollTop(),
					navbar = $('.ftco_navbar'),
					sd = $('.js-scroll-wrap');

			if (st > 150) {
				if ( !navbar.hasClass('scrolled') ) {
					navbar.addClass('scrolled');	
				}
			} 
			if (st < 150) {
				if ( navbar.hasClass('scrolled') ) {
					navbar.removeClass('scrolled sleep');
				}
			} 
			if ( st > 350 ) {
				if ( !navbar.hasClass('awake') ) {
					navbar.addClass('awake');	
				}
				
				if(sd.length > 0) {
					sd.addClass('sleep');
				}
			}
			if ( st < 350 ) {
				if ( navbar.hasClass('awake') ) {
					navbar.removeClass('awake');
					navbar.addClass('sleep');
				}
				if(sd.length > 0) {
					sd.removeClass('sleep');
				}
			}
		});
	};
	scrollWindow();

	var isMobile = {
		Android: function() {
			return navigator.userAgent.match(/Android/i);
		},
			iOS: function() {
			return navigator.userAgent.match(/iPhone|iPad|iPod/i);
		},
			Windows: function() {
			return navigator.userAgent.match(/IEMobile/i);
		},
			any: function() {
			return (isMobile.Android() || isMobile.iOS() || isMobile.Windows());
		}
	};

	var counter = function() {
		
		$('#section-counter, .hero-wrap, .ftco-counter, .ftco-volunteer').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {

				var comma_separator_number_step = $.animateNumber.numberStepFactories.separator(',')
				$('.number').each(function(){
					var $this = $(this),
						num = $this.data('number');
						console.log(num);
					$this.animateNumber(
					  {
					    number: num,
					    numberStep: comma_separator_number_step
					  }, 7000
					);
				});
				
			}

		} , { offset: '95%' } );

	}
	counter();


	var contentWayPoint = function() {
		var i = 0;
		$('.ftco-animate').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {
				
				i++;

				$(this.element).addClass('item-animate');
				setTimeout(function(){

					$('body .ftco-animate.item-animate').each(function(k){
						var el = $(this);
						setTimeout( function () {
							var effect = el.data('animate-effect');
							if ( effect === 'fadeIn') {
								el.addClass('fadeIn ftco-animated');
							} else if ( effect === 'fadeInLeft') {
								el.addClass('fadeInLeft ftco-animated');
							} else if ( effect === 'fadeInRight') {
								el.addClass('fadeInRight ftco-animated');
							} else {
								el.addClass('fadeInUp ftco-animated');
							}
							el.removeClass('item-animate');
						},  k * 50, 'easeInOutExpo' );
					});
					
				}, 100);
				
			}

		} , { offset: '95%' } );
	};
	contentWayPoint();


	var OnePageNav = function() {
		$(".smoothscroll[href^='#'], #ftco-nav ul li a[href^='#']").on('click', function(e) {
		 	e.preventDefault();

		 	var hash = this.hash,
		 			navToggler = $('.navbar-toggler');
		 	$('html, body').animate({
		    scrollTop: $(hash).offset().top
		  }, 700, 'easeInOutExpo', function(){
		    window.location.hash = hash;
		  });


		  if ( navToggler.is(':visible') ) {
		  	navToggler.click();
		  }
		});
		$('body').on('activate.bs.scrollspy', function () {
		  console.log('nice');
		})
	};
	OnePageNav();


	$('.image-popup').magnificPopup({
    type: 'image',
    closeOnContentClick: true,
    closeBtnInside: false,
    fixedContentPos: true,
    mainClass: 'mfp-no-margins mfp-with-zoom', 
     gallery: {
      enabled: true,
      navigateByImgClick: true,
      preload: [0,1] 
    },
    image: {
      verticalFit: true
    },
    zoom: {
      enabled: true,
      duration: 300
    }
  });

  $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
    disableOn: 700,
    type: 'iframe',
    mainClass: 'mfp-fade',
    removalDelay: 160,
    preloader: false,

    fixedContentPos: false
  });


})(jQuery);


const screenWidth = document.documentElement.clientWidth;

[...document.querySelectorAll("*")].filter(el => {
    const rect = el.getBoundingClientRect();
    return rect.right > screenWidth + 1 ||
           rect.left < -1;
}).map(el => ({
    element: el.tagName,
    class: el.className,
    width: Math.round(el.getBoundingClientRect().width),
    right: Math.round(el.getBoundingClientRect().right)
}));



document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll(
        ".futsal-slider .futsal-slide"
    );

    if (slides.length > 1) {
        let currentSlide = 0;

        setInterval(function () {
            slides[currentSlide].classList.remove("active");

            currentSlide = (currentSlide + 1) % slides.length;

            slides[currentSlide].classList.add("active");
        }, 3000);
    }
});


/* =====================================
   NEON PARTICLE TRAIL CURSOR
===================================== */

(() => {
  const finePointer = window.matchMedia(
    '(hover: hover) and (pointer: fine) and (min-width: 769px)'
  );

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  if (!finePointer.matches || reducedMotion.matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'neon-cursor';

  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  let width, height, dpr;

  const trail = [];
  const shockwaves = [];

  const TRAIL_LIFE = 700;
  const MAX_POINTS = 100;

  let mouse = {
    x: -100,
    y: -100,
    active: false
  };

  // Canvas setup
  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Mouse movement
  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;

    const last = trail[trail.length - 1];

    if (!last) {
      trail.push({
        x: mouse.x,
        y: mouse.y,
        time: performance.now()
      });
      return;
    }

    const distance = Math.hypot(
      mouse.x - last.x,
      mouse.y - last.y
    );

    // Smooth interpolation for fast mouse movement
    const steps = Math.min(
      Math.ceil(distance / 5),
      12
    );

    for (let i = 1; i <= steps; i++) {
      const progress = i / steps;

      trail.push({
        x: last.x + (mouse.x - last.x) * progress,
        y: last.y + (mouse.y - last.y) * progress,
        time: performance.now()
      });
    }

    if (trail.length > MAX_POINTS) {
      trail.splice(0, trail.length - MAX_POINTS);
    }
  });

  // Click shockwave
  window.addEventListener('pointerdown', (e) => {
    shockwaves.push({
      x: e.clientX,
      y: e.clientY,
      radius: 2,
      alpha: 1,
      time: performance.now()
    });
  });

  // Draw neon trail
  function drawTrail(now) {
    for (let i = 1; i < trail.length; i++) {
      const p1 = trail[i - 1];
      const p2 = trail[i];

      const age = now - p2.time;
      const life = Math.max(0, 1 - age / TRAIL_LIFE);

      if (life <= 0) continue;

      const progress = i / trail.length;

      const lineWidth = 0.5 + progress * 2.2;

      // Purple / blue outer glow
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.strokeStyle =
        `rgba(145, 105, 255, ${life * 0.8})`;

      ctx.lineWidth = lineWidth + 3;
      ctx.shadowColor = '#9274ff';
      ctx.shadowBlur = 18;

      ctx.stroke();

      // Blue inner glow
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);

      ctx.strokeStyle =
        `rgba(100, 180, 255, ${life * 0.8})`;

      ctx.lineWidth = lineWidth + 1;
      ctx.shadowColor = '#65baff';
      ctx.shadowBlur = 10;

      ctx.stroke();

      // Bright white center
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);

      ctx.strokeStyle =
        `rgba(255, 255, 255, ${life})`;

      ctx.lineWidth = lineWidth * 0.65;
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 8;

      ctx.stroke();
    }

    ctx.shadowBlur = 0;

    // Glowing mouse tip
    if (mouse.active) {
      const glow = ctx.createRadialGradient(
        mouse.x, mouse.y, 0,
        mouse.x, mouse.y, 18
      );

      glow.addColorStop(0, 'rgba(255,255,255,0.95)');
      glow.addColorStop(0.2, 'rgba(170,140,255,0.7)');
      glow.addColorStop(0.5, 'rgba(100,150,255,0.2)');
      glow.addColorStop(1, 'rgba(100,150,255,0)');

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 18, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Click ripple animation
  function drawShockwaves(now) {
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const wave = shockwaves[i];

      const elapsed = now - wave.time;
      const progress = elapsed / 650;

      if (progress >= 1) {
        shockwaves.splice(i, 1);
        continue;
      }

      const radius = 35 * progress;
      const alpha = 1 - progress;

      ctx.beginPath();
      ctx.arc(
        wave.x,
        wave.y,
        radius,
        0,
        Math.PI * 2
      );

      ctx.strokeStyle =
        `rgba(190, 160, 255, ${alpha})`;

      ctx.lineWidth = 2 * alpha;
      ctx.shadowColor = '#a78bff';
      ctx.shadowBlur = 15;

      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }

  // Main animation loop
  function animate(now) {
    ctx.clearRect(0, 0, width, height);

    // Remove expired trail points
    while (
      trail.length &&
      now - trail[0].time > TRAIL_LIFE
    ) {
      trail.shift();
    }

    drawTrail(now);
    drawShockwaves(now);

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);

  // Hide trail when leaving the window
  document.addEventListener('mouseleave', () => {
    mouse.active = false;
  });

  document.addEventListener('mouseenter', () => {
    mouse.active = true;
  });

})();

ctx.strokeStyle = `rgba(35, 35, 35, ${life * 0.8})`;
ctx.shadowColor = '#222222';
ctx.shadowBlur = 18;

ctx.strokeStyle = `rgba(65, 65, 65, ${life * 0.8})`;
ctx.shadowColor = '#333333';
ctx.shadowBlur = 10;

ctx.strokeStyle = `rgba(0, 0, 0, ${life})`;
ctx.shadowColor = '#000000';
ctx.shadowBlur = 8;

const glow = ctx.createRadialGradient(
  mouse.x, mouse.y, 0,
  mouse.x, mouse.y, 18
);

glow.addColorStop(0, 'rgba(20,20,20,0.9)');
glow.addColorStop(0.2, 'rgba(40,40,40,0.7)');
glow.addColorStop(0.5, 'rgba(60,60,60,0.2)');
glow.addColorStop(1, 'rgba(0,0,0,0)');

ctx.strokeStyle = `rgba(45, 45, 45, ${alpha})`;
ctx.lineWidth = 2 * alpha;
ctx.shadowColor = '#222222';
ctx.shadowBlur = 15;