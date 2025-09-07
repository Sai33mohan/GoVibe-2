document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  startBtn.addEventListener("click", () => {
    alert("Awesome! Your journey with GoVibe begins now 🚀✨");
  });

  const destinations = document.querySelectorAll(".destinations div img");

  destinations.forEach((img) => {
    img.addEventListener("click", () => {
      destinations.forEach(i => i.style.border = "none");
      img.style.border = "4px solid darkorange";
    });
  });
});

// const destinationImg = document.querySelector(".destinations div img");
// destinationImg.addEventListener("click",function(){
//   console.log("open");
// })

// document.addEventListener("DOMContentLoaded", () => {
//   const imgs = document.querySelectorAll(".destinations img");
//  imgs.forEach((img) => {
//     img.style.cursor = "pointer"; // optional UX
//     img.addEventListener("click", () => {
//       console.log("open", img.alt);
//     });
// });

// });


// document.addEventListener("DOMContentLoaded" , () => {
//   const destinationNames = document.querySelectorAll(".destinations .destination-name");
  
//   destinationNames.forEach((destinationName) => {
//     destinationName.addEventListener("click", function () {
//       alert("Go to Destination section.");
//     });
//   });

// })


document.addEventListener("DOMContentLoaded", () => {
  // Handle image clicks
  const imgs = document.querySelectorAll(".destinations img");
  imgs.forEach((img) => {
    img.addEventListener("click", () => {
      console.log("open", img.alt);
    });
  });

  // Handle destination name clicks
  const destinationNames = document.querySelectorAll(".destinations .destination-name");
  destinationNames.forEach((destinationName) => {
    destinationName.addEventListener("click", () => {
      alert("Go to Destination section: " + destinationName.textContent);
    });
  }); 
});

document.addEventListener("DOMContentLoaded", () => {
  const aboutLink = document.querySelector('a[href="#about"]');
  const aboutPanel = document.getElementById("about-panel");
  const closeAbout = document.getElementById("close-about");

  // Open About panel
  aboutLink.addEventListener("click", (e) => {
    e.preventDefault(); // stop normal anchor scroll
    aboutPanel.classList.add("active");
  });

  // Close About panel
  closeAbout.addEventListener("click", () => {
    aboutPanel.classList.remove("active");
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const registerLink = document.querySelector('a[href="#register"]');
  const registerPanel = document.getElementById("register-panel");
  const closeRegister = document.getElementById("close-register");
  const registerForm = document.getElementById("register-form");

  // Open Register panel
  registerLink.addEventListener("click", (e) => {
    e.preventDefault();
    registerPanel.classList.add("active");
  });

  // Close Register panel
  closeRegister.addEventListener("click", () => {
    registerPanel.classList.remove("active");
  });

  // Handle form submit
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!name || !email || !phone) {
      alert("Please fill in all fields.");
      return;
    }

    alert(`🎉 Thank you, ${name}! You are registered with GoVibe.`);
    registerPanel.classList.remove("active");
    registerForm.reset();
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const contactLink = document.querySelector('a[href="#contact"]');
  const contactPanel = document.getElementById("contact-panel");
  const closeContact = document.getElementById("close-contact");
  const contactForm = document.getElementById("contact-form");

  // Open Contact panel
  contactLink.addEventListener("click", (e) => {
    e.preventDefault();
    contactPanel.classList.add("active");
  });

  // Close Contact panel
  closeContact.addEventListener("click", () => {
    contactPanel.classList.remove("active");
  });

  // Handle form submit
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    alert(`📩 Thanks, ${name}! We’ve received your message and will get back to you soon.`);
    contactPanel.classList.remove("active");
    contactForm.reset();
  });
});

