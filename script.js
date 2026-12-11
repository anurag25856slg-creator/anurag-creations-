document.addEventListener("DOMContentLoaded", () => {
  // Icons
  if (window.lucide) lucide.createIcons();

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
      const open = navLinks.classList.contains("open");
      menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      const icon = menuToggle.querySelector("i");
      if (icon) {
        icon.setAttribute("data-lucide", open ? "x" : "menu");
        lucide.createIcons();
      }
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        const icon = menuToggle.querySelector("i");
        if (icon) {
          icon.setAttribute("data-lucide", "menu");
          lucide.createIcons();
        }
        menuToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Reveal animations
  const revealElements = document.querySelectorAll(
    ".section, .service-card, .project-card"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => element.classList.add("visible"));
  }

  // 3D Earth
  const planetElement = document.querySelector(".planet");

  if (planetElement && window.THREE) {
    planetElement.innerHTML = "";

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      1,
      0.1,
      100
    );
    camera.position.z = 3.2;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(205, 205);
    planetElement.appendChild(renderer.domElement);

    const geometry = new THREE.SphereGeometry(1, 96, 96);

    const material = new THREE.MeshPhongMaterial({
      color: 0x287ecb,
      shininess: 18,
      specular: new THREE.Color(0x294d78)
    });

    const earth = new THREE.Mesh(geometry, material);
    scene.add(earth);

    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(4, 2, 5);
    scene.add(light);

    const ambient = new THREE.AmbientLight(0x6688bb, 1.1);
    scene.add(ambient);

    const atmosphereGeometry = new THREE.SphereGeometry(1.045, 64, 64);
    const atmosphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x399cff,
      transparent: true,
      opacity: 0.13,
      side: THREE.BackSide
    });

    const atmosphere = new THREE.Mesh(
      atmosphereGeometry,
      atmosphereMaterial
    );
    scene.add(atmosphere);

    // Load Earth texture
    const textureLoader = new THREE.TextureLoader();

    textureLoader.load(
      "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
      texture => {
        material.map = texture;
        material.color.set(0xffffff);
        material.needsUpdate = true;
      },
      undefined,
      () => {
        console.warn("Earth texture could not be loaded.");
      }
    );

    // Responsive renderer
    function resizeEarth() {
      const size = Math.min(
        planetElement.clientWidth,
        planetElement.clientHeight
      );

      renderer.setSize(size, size);
      camera.aspect = 1;
      camera.updateProjectionMatrix();
    }

    resizeEarth();
    window.addEventListener("resize", resizeEarth);

    // Animation
    function animate() {
      requestAnimationFrame(animate);

      earth.rotation.y += 0.0025;
      atmosphere.rotation.y += 0.0015;

      renderer.render(scene, camera);
    }

    animate();
  }

  // Contact form
  const orderForm = document.getElementById("orderForm");
  const formStatus = document.getElementById("formStatus");

  if (orderForm && formStatus) {
    orderForm.addEventListener("submit", async event => {
      event.preventDefault();

      if (!orderForm.reportValidity()) return;

      const submitButton = orderForm.querySelector('button[type="submit"]');
      formStatus.textContent = "Sending your enquiry...";
      submitButton.disabled = true;

      try {
        const response = await fetch(
          "https://formspree.io/f/xwlbvdro",
          {
            method: "POST",
            body: new FormData(orderForm),
            headers: { Accept: "application/json" }
          }
        );

        if (!response.ok) throw new Error("Submission failed");

        window.location.href = "thank-you.html";
      } catch (error) {
        formStatus.textContent =
          "Unable to send right now. Please try again later.";
      } finally {
        submitButton.disabled = false;
      }
    });
  }
});
// Auto-select service from pricing cards
document.querySelectorAll(".price-button").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".price-card");
    const serviceName = card.querySelector("h3").textContent;
    const serviceSelect = document.getElementById("serviceSelect");

    if (serviceSelect) {
      serviceSelect.value =
        serviceName === "Web Development"
          ? "Website Development - Starting ₹999"
          : serviceName === "Graphic Design"
          ? "Graphic Design - Starting ₹200"
          : "Video Editing - Starting ₹300";
    }
  });
});
// PREMIUM LOADING ANIMATION

window.addEventListener("load", () => {
  const loader = document.getElementById("pageLoader");
  const progress = document.getElementById("loaderProgress");
  const percent = document.getElementById("loaderPercent");

  if (!loader || !progress || !percent) return;

  let value = 0;

  const loading = setInterval(() => {
    value += 2;

    if (value >= 100) {
      value = 100;
      clearInterval(loading);

      setTimeout(() => {
        loader.classList.add("hidden");
        document.body.classList.add("page-loaded");
      }, 350);
    }

    progress.style.width = value + "%";
    percent.textContent = value + "%";
  }, 30);
});
// NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }
});