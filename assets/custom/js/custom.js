(function (Drupal, $) {
  'use strict';

  Drupal.behaviors.customLogoColor = {
    attach: function (context, settings) {
      // Change background color to red
      $('.usa-logo__text', context).css('background-color', 'red');
    }
  };

})(Drupal, jQuery);