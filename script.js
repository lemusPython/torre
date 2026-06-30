 <script>
    document.addEventListener("DOMContentLoaded", function () {
      const navLinks = document.querySelectorAll(".navbar-nav .nav-link:not(.dropdown-toggle), .dropdown-item");
      const menuCollapse = document.getElementById("menu");
      const togglerBtn = document.getElementById("navbarToggler");

      navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          if (window.getComputedStyle(togglerBtn).display !== "none" && menuCollapse.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getInstance(menuCollapse) || new bootstrap.Collapse(menuCollapse);
            bsCollapse.hide();
          }
        });
      });
    });
  </script>