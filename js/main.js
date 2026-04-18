/*This is the main javascript file which contains javascript code used across the entire website*/


// it waits until the entire html page has finished loading before running any code
document.addEventListener('DOMContentLoaded', function () {

  // --- this is  image slider section and it controls the automatic photo sliddeshow on the homepage ---
  var slides = document.querySelectorAll('.slide');
  var dots = document.querySelectorAll('.dot');
  var currentSlide = 0;    //  it track which slide is currentlyshowing
  var autoPlayTimer;        //  it store the timer that automatially changes slides

  //  it only run slider code if slides exist on the page
  if (slides.length > 0) {

    //  a function to show a specific slide by index
    function showSlide(index) {
      //  at first, it hide all slides and  remove active from all  the dots
      slides.forEach(function (s) { s.classList.remove('active'); });
      dots.forEach(function (d) { d.classList.remove('active'); });

      // to go to the first slide after reaching last one 
      if (index >= slides.length) { currentSlide = 0; }
      if (index < 0) { currentSlide = slides.length - 1; } // to go on last slide, if we go before the first slide 

      // to show the current slide and highlight its dot
      slides[currentSlide].classList.add('active');
      if (dots[currentSlide]) {
        dots[currentSlide].classList.add('active');
      }
    }

    // a function to go to  the next slide
    function nextSlide() {
      currentSlide++;
      showSlide(currentSlide);
    }

    // a function to go to previous slide
    function prevSlide() {
      currentSlide--;
      showSlide(currentSlide);
    }

    //  This is   a function which start automatic slideshow which changes slide every 4 seconds
    function startAutoPlay() {
      autoPlayTimer = setInterval(nextSlide, 4000);
    }

    //  a  function to stop automatic slideshow when user clicks manually
    function stopAutoPlay() {
      clearInterval(autoPlayTimer);
    }

    //  to attach click events to previous and next buttons
    var prevBtn = document.querySelector('.slider-btn.prev');
    var nextBtn = document.querySelector('.slider-btn.next');

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        stopAutoPlay(); //it stops automatic slideshow when user clicks
        prevSlide();
        startAutoPlay(); // Restart automatic slideshow after manual click
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        stopAutoPlay();
        nextSlide();
        startAutoPlay();
      });
    }

    // Attach click events to the navigation dots
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        stopAutoPlay();
        currentSlide = i; // to jump to the cliked dots slide 
        showSlide(currentSlide);
        startAutoPlay();
      });
    });

    //  it shows the  first slide and start auto play when page loads
    showSlide(0);
    startAutoPlay();
  }
  

  /* contact form validations */

  var contactForm = document.getElementById('contactForm');// to get the contact form from the page 

  // it only run this code if  we are on the contact page where the form exists 
  if (contactForm) {

    //  a helper function to  show an error message for a field
    function showError(fieldId, message) {
      var field = document.getElementById(fieldId);
      var errorEl = document.getElementById(fieldId + '-error');
      if (field) { field.style.borderColor = '#d62828'; }
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.style.display = 'block';
      }
    }

    //  a helper function to clear  an error from a field
    function clearError(fieldId) {
      var field = document.getElementById(fieldId);
      var errorEl = document.getElementById(fieldId + '-error');
      if (field) { field.style.borderColor = '#ccc'; }
      if (errorEl) { errorEl.style.display = 'none'; }
    }

    //  a helper function to  check if email format is valid
    function isValidEmail(email) {
      // Simple email regex check
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailPattern.test(email);
    }

    // a helper function to  check if phone is valid which must contains digits only and 7-15 chars
    function isValidPhone(phone) {
      var phonePattern = /^[0-9+\-\s]{7,15}$/;
      return phonePattern.test(phone);
    }

    //  it is a form submit event  to  validate before submitting
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault(); //  to stop the form from actually submitting for now

      // it clear all the previous errors messages 
      clearError('name');
      clearError('email');
      clearError('phone');
      clearError('subject');
      clearError('message');

      //  to get the values the user entered 
      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var subject = document.getElementById('subject').value;
      var message = document.getElementById('message').value.trim();

      var isValid = true; // we assume the form is valid until we find a problem

      // it validates name ---
      if (name === '') {
        showError('name', 'Please enter your full name.');
        isValid = false;
      } else if (name.length < 2) {
        showError('name', 'Name must be at least 2 characters.');
        isValid = false;
      }

      // it validate email ---
      if (email === '') {
        showError('email', 'Please enter your email address.');
        isValid = false;
      } else if (!isValidEmail(email)) {
        showError('email', 'Please enter a valid email (e.g. name@example.com).');
        isValid = false;
      }

      // it validate phone only if user entered something ---
      if (phone !== '' && !isValidPhone(phone)) {
        showError('phone', 'Please enter a valid phone number.');
        isValid = false;
      }

      // ---  it validates subject dropdown ---
      if (subject === '') {
        showError('subject', 'Please select a subject.');
        isValid = false;
      }

      // --- it validate message ---
      if (message === '') {
        showError('message', 'Please write your message.');
        isValid = false;
      } else if (message.length < 10) {
        showError('message', 'Message must be at least 10 characters long.');
        isValid = false;
      }

      // If all validations pass, to  show success message
      if (isValid) {
        contactForm.reset();                        //  it clears the form
        var successEl = document.getElementById('form-success');
        if (successEl) {
          successEl.style.display = 'block';        // to show success message
          //  to scroll to the success message
          successEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });

    // it is live validation  to clear error as soon as user starts typing
    var fields = ['name', 'email', 'phone', 'subject', 'message'];
    fields.forEach(function (fieldId) {
      var el = document.getElementById(fieldId);
      if (el) {
        el.addEventListener('input', function () {
          clearError(fieldId);
        });
      }
    });
  }
  

});
