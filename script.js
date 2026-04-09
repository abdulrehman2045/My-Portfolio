$(function () {

  /* ── Navbar scroll effect ── */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $('#mainNav').addClass('scrolled');
    } else {
      $('#mainNav').removeClass('scrolled');
    }

    /* back to top */
    if ($(this).scrollTop() > 300) {
      $('#backTop').addClass('show');
    } else {
      $('#backTop').removeClass('show');
    }
  });

  /* ── Active nav on scroll ── */
  $(window).on('scroll', function () {
    var scrollPos = $(this).scrollTop() + 80;
    $('section').each(function () {
      var top = $(this).offset().top;
      var bottom = top + $(this).outerHeight();
      var id = $(this).attr('id');
      if (scrollPos >= top && scrollPos <= bottom) {
        $('.nav-link').removeClass('active');
        $('.nav-link[href="#' + id + '"]').addClass('active');
      }
    });
  });

  /* ── Smooth scroll ── */
  $('a[href^="#"]').on('click', function (e) {
    var target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').stop().animate({ scrollTop: target.offset().top - 70 }, 700, 'swing');
      // close mobile menu
      $('#navMenu').collapse('hide');
    }
  });

  /* ── Reveal on scroll ── */
  function revealCheck () {
    var windowBottom = $(window).scrollTop() + $(window).height();
    $('.reveal').each(function () {
      if ($(this).offset().top < windowBottom - 60) {
        $(this).addClass('visible');
      }
    });
  }
  $(window).on('scroll', revealCheck);
  revealCheck();

  /* ── Skill bars animate on reveal ── */
  var barsAnimated = false;
  $(window).on('scroll', function () {
    if (barsAnimated) return;
    var skillsTop = $('#skills').offset().top;
    if ($(this).scrollTop() + $(this).height() > skillsTop + 100) {
      $('.skill-bar-fill').each(function () {
        $(this).css('width', $(this).data('width') + '%');
      });
      barsAnimated = true;
    }
  });

});