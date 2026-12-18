/* ==========================================================
   Himachal Destination — Shared Interactive Logic
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const {
    WHATSAPP_NUMBER,
    DISPLAY_PHONE,
    PICKUP_SURCHARGE,
    PACKAGES_DATA,
    formatINR,
    escapeHtml,
  } = window.HD_DATA;

  // ---------- 1. Sticky Header & Scroll-to-Top ----------
  const siteHeader = document.getElementById("siteHeader");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    siteHeader?.classList.toggle("scrolled", y > 20);
    scrollTopBtn?.classList.toggle("visible", y > 400);
  });

  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---------- 2. Mobile Navigation Drawer ----------
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");

  navToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      mainNav?.classList.remove("open");
      if (navToggle) {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      }
    });
  });

  // ---------- 3. Hero Cab Rate Slider (Home Page) ----------
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dots .dot");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  let currentSlide = 0;
  let sliderTimer;

  if (slides.length) {
    function showSlide(index) {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === currentSlide));
      dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
    }

    function startSliderAuto() {
      clearInterval(sliderTimer);
      sliderTimer = setInterval(() => showSlide(currentSlide + 1), 4200);
    }

    prevBtn?.addEventListener("click", () => {
      showSlide(currentSlide - 1);
      startSliderAuto();
    });

    nextBtn?.addEventListener("click", () => {
      showSlide(currentSlide + 1);
      startSliderAuto();
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        showSlide(Number(dot.dataset.index));
        startSliderAuto();
      });
    });

    startSliderAuto();
  }

  // ---------- 4. Quote Modal (Shared) ----------
  const quoteModal = document.getElementById("quoteModal");
  const modalBody = document.getElementById("modalBody");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalDoneBtn = document.getElementById("modalDoneBtn");

  function closeQuoteModal() {
    if (quoteModal) quoteModal.hidden = true;
  }

  closeModalBtn?.addEventListener("click", closeQuoteModal);
  modalDoneBtn?.addEventListener("click", () => {
    closeQuoteModal();
    showToast("Quote summary saved! Our team will reach out shortly.");
  });
  quoteModal?.addEventListener("click", (e) => {
    if (e.target === quoteModal) closeQuoteModal();
  });

  // ---------- 5. Live Taxi Price Calculator (Home Page) ----------
  const calcForm = document.getElementById("taxiCalcForm");
  const calcPickup = document.getElementById("calcPickup");
  const calcCab = document.getElementById("calcCab");
  const calcDays = document.getElementById("calcDays");
  const estimateSubtext = document.getElementById("estimateSubtext");
  const estimatePrice = document.getElementById("estimatePrice");

  function getCalculation() {
    if (!calcPickup || !calcCab || !calcDays) return null;
    const pickup = calcPickup.value;
    const selectedOpt = calcCab.options[calcCab.selectedIndex];
    const rate = Number(selectedOpt?.dataset.rate || 0);
    const cabName = selectedOpt?.dataset.name || "Selected Cab";
    const days = Math.max(1, Math.min(30, Number(calcDays.value) || 0));

    if (!pickup || !rate || !days) return null;

    const baseFare = rate * days;
    const hubFee = PICKUP_SURCHARGE[pickup] ?? 500;
    const total = baseFare + hubFee;

    return { pickup, cabName, rate, days, baseFare, hubFee, total };
  }

  function updateLiveEstimate() {
    if (!estimateSubtext || !estimatePrice) return;
    const res = getCalculation();
    if (!res) {
      estimateSubtext.textContent = "Select pickup, cab & days to see instant fare";
      estimatePrice.textContent = "₹--";
      return;
    }
    estimateSubtext.textContent = `${res.pickup} pickup • ${res.cabName} • ${res.days} Day${res.days > 1 ? "s" : ""}`;
    estimatePrice.textContent = formatINR(res.total);
  }

  if (calcForm) {
    calcPickup?.addEventListener("change", updateLiveEstimate);
    calcCab?.addEventListener("change", updateLiveEstimate);
    calcDays?.addEventListener("input", updateLiveEstimate);
    updateLiveEstimate();

    calcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const res = getCalculation();
      const name = document.getElementById("calcName").value.trim();
      const phone = document.getElementById("calcPhone").value.trim();
      const email = document.getElementById("calcEmail").value.trim();

      if (!res) {
        showToast("Please select pickup location, cab, and number of days.");
        return;
      }

      if (!name || !phone || !email) {
        showToast("Please fill in your name, phone number, and email.");
        return;
      }

      modalBody.innerHTML = `
        <div class="quote-row"><span>Traveler</span><strong>${escapeHtml(name)}</strong></div>
        <div class="quote-row"><span>Pickup Hub</span><strong>${escapeHtml(res.pickup)}</strong></div>
        <div class="quote-row"><span>Vehicle</span><strong>${escapeHtml(res.cabName)}</strong></div>
        <div class="quote-row"><span>Duration</span><strong>${res.days} Day${res.days > 1 ? "s" : ""}</strong></div>
        <div class="quote-row"><span>Base Cab Fare (${formatINR(res.rate)} × ${res.days})</span><strong>${formatINR(res.baseFare)}</strong></div>
        <div class="quote-row"><span>Pickup Hub Positioning</span><strong>${formatINR(res.hubFee)}</strong></div>
        <div class="quote-row"><span>Estimated Total Fare</span><span>${formatINR(res.total)}</span></div>
      `;

      const waMsg = encodeURIComponent(
        `Hello Himachal Destination! I want a taxi quote:\n` +
        `Name: ${name}\nPhone: ${phone}\nPickup: ${res.pickup}\nCab: ${res.cabName}\nDays: ${res.days}\nEstimated Fare: ${formatINR(res.total)}`
      );
      modalWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`;
      quoteModal.hidden = false;
    });
  }

  // ---------- 6. Home Page Package Search & Destination Links ----------
  const packageSearchForm = document.getElementById("packageSearchForm");
  const pkgSelect = document.getElementById("pkgSelect");
  const pkgPickup = document.getElementById("pkgPickup");

  if (packageSearchForm) {
    packageSearchForm.addEventListener("submit", (e) => {
      if (!pkgSelect.value || !pkgPickup.value) {
        e.preventDefault();
        showToast("Please choose both a package and pickup location.");
      }
    });

    document.querySelectorAll("[data-package]").forEach((el) => {
      const goToPackagePage = () => {
        const code = el.dataset.package || "SM";
        const pickupCity = pkgPickup?.value || "Chandigarh";
        window.location.href = `package-search.html?package=${encodeURIComponent(code)}&pick=${encodeURIComponent(pickupCity)}`;
      };

      el.addEventListener("click", (e) => {
        e.preventDefault();
        goToPackagePage();
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goToPackagePage();
        }
      });
    });
  }

  // ---------- 7. Dedicated Package Search Page (package-search.html) ----------
  const pkgPageHeading = document.getElementById("pkgPageHeading");
  const pkgPageSub = document.getElementById("pkgPageSub");
  const packageAccordions = document.getElementById("packageAccordions");

  if (pkgPageHeading && packageAccordions) {
    const params = new URLSearchParams(window.location.search);
    const pkgKey = PACKAGES_DATA[params.get("package")] ? params.get("package") : "SM";
    const rawPick = params.get("pick") || "Chandigarh";
    const pickupCity = PICKUP_SURCHARGE[rawPick] !== undefined ? rawPick : "Chandigarh";

    const pkg = PACKAGES_DATA[pkgKey];
    const hubFee = PICKUP_SURCHARGE[pickupCity] ?? 500;
    const startingPrice = pkg.basePrice + (hubFee - 500);

    document.title = `${pkg.heading} From ${pickupCity} | Himachal Destination`;
    pkgPageHeading.textContent = `${pkg.heading} FROM ${pickupCity.toUpperCase()}`;
    if (pkgPageSub) {
      pkgPageSub.textContent = `${pkg.route} • Cab starts at ${formatINR(startingPrice)}`;
    }

    // Book Modal Controls
    const packageBookModal = document.getElementById("packageBookModal");
    const closePkgModalBtn = document.getElementById("closePkgModalBtn");
    const pkgBookForm = document.getElementById("pkgBookForm");
    const pkgModalTitle = document.getElementById("pkgModalTitle");
    const pkgModalMeta = document.getElementById("pkgModalMeta");
    const pkgBookPickup = document.getElementById("pkgBookPickup");
    const pkgBookName = document.getElementById("pkgBookName");
    const pkgBookDays = document.getElementById("pkgBookDays");

    function openPackageBookModal(packageLabel, days) {
      pkgBookPickup.value = pickupCity;
      pkgBookName.value = packageLabel;
      pkgBookDays.value = days;
      pkgModalTitle.textContent = "Send Enquiry";
      pkgModalMeta.textContent = `${packageLabel} • Pickup: ${pickupCity}`;
      packageBookModal.hidden = false;
    }

    function closePackageBookModal() {
      packageBookModal.hidden = true;
    }

    closePkgModalBtn?.addEventListener("click", closePackageBookModal);
    packageBookModal?.addEventListener("click", (e) => {
      if (e.target === packageBookModal) closePackageBookModal();
    });

    pkgBookForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const cabOpt = document.getElementById("pkgBookCab");
      const cabVal = cabOpt.value;
      const rate = Number(cabOpt.options[cabOpt.selectedIndex]?.dataset.rate || 0);
      const userName = document.getElementById("pkgBookUser").value.trim();
      const userPhone = document.getElementById("pkgBookPhone").value.trim();
      const userEmail = document.getElementById("pkgBookEmail").value.trim();

      if (!cabVal || !userName || !userPhone || !userEmail) {
        showToast("Please select a cab and fill your name, phone & email.");
        return;
      }

      const pkgLabel = pkgBookName.value;
      const days = Number(pkgBookDays.value) || 4;
      const estimatedTotal = rate * days + hubFee;

      closePackageBookModal();

      modalBody.innerHTML = `
        <div class="quote-row"><span>Package</span><strong>${escapeHtml(pkgLabel)}</strong></div>
        <div class="quote-row"><span>Pickup Hub</span><strong>${escapeHtml(pickupCity)}</strong></div>
        <div class="quote-row"><span>Traveler</span><strong>${escapeHtml(userName)} (${escapeHtml(userPhone)})</strong></div>
        <div class="quote-row"><span>Selected Cab</span><strong>${escapeHtml(cabVal)}</strong></div>
        <div class="quote-row"><span>Estimated Package Cab Fare</span><span>${formatINR(estimatedTotal)}</span></div>
      `;

      const waMsg = encodeURIComponent(
        `Hello Himachal Destination! Package Enquiry:\n` +
        `Package: ${pkgLabel}\nPickup: ${pickupCity}\nCab: ${cabVal}\nName: ${userName}\nPhone: ${userPhone}\nEmail: ${userEmail}\nEst. Cab Fare: ${formatINR(estimatedTotal)}`
      );
      modalWhatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waMsg}`;
      quoteModal.hidden = false;
    });

    // Search Packages Modal Controls
    const searchPackagesModal = document.getElementById("searchPackagesModal");
    const openSearchModalBtn = document.getElementById("openSearchModalBtn");
    const closeSearchModalBtn = document.getElementById("closeSearchModalBtn");
    const modalPkgSelect = document.getElementById("modalPkgSelect");
    const modalPickSelect = document.getElementById("modalPickSelect");

    openSearchModalBtn?.addEventListener("click", () => {
      if (modalPkgSelect) modalPkgSelect.value = pkgKey;
      if (modalPickSelect) modalPickSelect.value = pickupCity;
      searchPackagesModal.hidden = false;
    });

    closeSearchModalBtn?.addEventListener("click", () => {
      searchPackagesModal.hidden = true;
    });

    searchPackagesModal?.addEventListener("click", (e) => {
      if (e.target === searchPackagesModal) searchPackagesModal.hidden = true;
    });

    // Render Accordions (collapsed by default like reference page; click to expand)
    packageAccordions.innerHTML = "";
    pkg.variants.forEach((variant) => {
      const item = document.createElement("div");
      item.className = "pkg-acc-item";

      const dayRows = variant.itinerary
        .map((step, dayIdx) => {
          const dayNum = String(dayIdx + 1).padStart(2, "0");
          const stepText = step.replace(/\{PICKUP\}/g, pickupCity);
          return `
            <tr>
              <td class="day-col">Day ${dayNum}:</td>
              <td>${escapeHtml(stepText)}</td>
            </tr>
          `;
        })
        .join("");

      item.innerHTML = `
        <button type="button" class="pkg-acc-header" aria-expanded="false">
          <span>${escapeHtml(variant.label)}</span>
          <span class="acc-icon"><i class="fa-solid fa-plus"></i></span>
        </button>
        <div class="pkg-acc-panel">
          <div class="pkg-acc-panel-inner">
            <h4 class="itinerary-heading">Brief Tour Itinerary</h4>
            <table class="itinerary-table">
              <tbody>${dayRows}</tbody>
            </table>
            <div class="pkg-panel-actions">
              <button type="button" class="btn btn-primary btn-sm pkg-book-btn">
                <i class="fa-solid fa-paper-plane"></i> Book
              </button>
              <a href="tel:+${WHATSAPP_NUMBER}" class="btn btn-dark btn-sm">
                <i class="fa-solid fa-phone"></i> ${DISPLAY_PHONE}
              </a>
            </div>
          </div>
        </div>
      `;

      const headerBtn = item.querySelector(".pkg-acc-header");
      const panel = item.querySelector(".pkg-acc-panel");
      const icon = item.querySelector(".acc-icon i");

      headerBtn.addEventListener("click", () => {
        const isOpen = item.classList.toggle("open");
        headerBtn.setAttribute("aria-expanded", String(isOpen));
        icon.className = isOpen ? "fa-solid fa-minus" : "fa-solid fa-plus";
        panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : null;
      });

      item.querySelector(".pkg-book-btn").addEventListener("click", () => {
        openPackageBookModal(variant.label, variant.days);
      });

      packageAccordions.appendChild(item);
    });
  }

  // ---------- 8. Fleet Filter Tabs & "Select Cab" Buttons (Home Page) ----------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cabCards = document.querySelectorAll(".cab-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      cabCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  document.querySelectorAll(".select-cab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!calcCab) return;
      calcCab.value = btn.dataset.cab;
      updateLiveEstimate();
      document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "center" });
      showToast("Cab selected in Price Calculator!");
    });
  });

  // ---------- 9. Contact Form Submission ----------
  const contactForm = document.getElementById("contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cName").value.trim();
    const phone = document.getElementById("cPhone").value.trim();
    const email = document.getElementById("cEmail").value.trim();
    const msg = document.getElementById("cMessage").value.trim();

    if (!name || !phone || !email || !msg) {
      showToast("Please complete all inquiry fields.");
      return;
    }

    contactForm.reset();
    showToast(`Thank you, ${name}! Your Himachal Destination inquiry has been received.`);
  });

  // ---------- 10. Animated Stat Counters ----------
  const statNums = document.querySelectorAll(".stat-num");
  const statsSection = document.getElementById("stats");

  if (statsSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          statNums.forEach((el) => {
            const target = Number(el.dataset.target);
            const suffix = el.dataset.suffix || "";
            const isK = suffix.includes("k");
            const displayEnd = isK ? target / 1000 : target;
            let current = 0;
            const step = Math.max(1, Math.ceil(displayEnd / 24));
            const timer = setInterval(() => {
              current += step;
              if (current >= displayEnd) {
                el.textContent = `${displayEnd}${suffix}`;
                clearInterval(timer);
              } else {
                el.textContent = `${current}${suffix}`;
              }
            }, 35);
          });
          observer.disconnect();
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(statsSection);
  }

  // ---------- Utilities ----------
  let toastTimeout;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove("show"), 3200);
  }
});
