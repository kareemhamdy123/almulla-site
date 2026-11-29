
// Nav scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.background = window.scrollY > 60
    ? 'rgba(18,38,63,0.98)'
    : 'rgba(18,38,63,0.92)';
});

// Service tabs
function switchTab(idx) {
  document.querySelectorAll('.svc-tab').forEach((t,i) => t.classList.toggle('active', i===idx));
  document.querySelectorAll('.svc-panel').forEach((p,i) => p.classList.toggle('active', i===idx));
}

// Project filter
function filterProjects(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.project-card').forEach(card => {
    const show = cat === 'all' || card.dataset.cat === cat;
    card.style.display = show ? 'block' : 'none';
  });
}

// Form submit

async function handleSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const inputs = form.querySelectorAll("input");
  const select = form.querySelector("select");
  const textarea = form.querySelector("textarea");
  const button = form.querySelector(".form-submit");
  const successMessage = document.getElementById("form-success");

  const data = new URLSearchParams();

  data.append("name", inputs[0].value);
  data.append("phone", inputs[1].value);
  data.append("email", inputs[2].value);
  data.append("service", select.value);
  data.append("message", textarea.value);

  button.disabled = true;
  button.textContent = "Sending...";

  try {
    await fetch("https://script.google.com/macros/s/AKfycbymAmx6YG-cG9tMwt6oPBUQkv4lETpSyWP2I4iDSB-9btIP9F592cmzX5PCE-wgHIyx/exec", {
      method: "POST",
      body: data,
      mode: "no-cors"
    });

    successMessage.style.display = "block";
    form.reset();

  } catch (error) {
    console.error("Submission error:", error);
    alert("Something went wrong. Please try again.");
  } finally {
    button.disabled = false;
    button.textContent = "Send Message";
  }
}


// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.getElementById('navbar').classList.remove('open');
  });
});
