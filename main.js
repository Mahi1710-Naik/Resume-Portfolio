(function () {
  "use strict";

  var D = window.DATA;
  var $ = function (id) { return document.getElementById(id); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sections = [
    ["colorlib-about", "About"],
    ["colorlib-services", "Skills"],
    ["colorlib-work", "Projects"],
    ["colorlib-blog", "Experience"],
    ["colorlib-testimony", "Achievements"],
    ["colorlib-resume", "Resume"],
    ["colorlib-contact", "Contact"]
  ];
  var projectImages = ["work-1.jpg", "work-2.jpg", "work-3.jpg", "work-4.jpg", "work-5.jpg", "work-7.jpg"];
  var imageRoot = "noah-assets/images/";
  var navMarkup = sections.map(function (item) {
    return '<li><a href="#' + item[0] + '">' + item[1] + "</a></li>";
  }).join("");

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function safeUrl(value) {
    var url = String(value || "");
    return /^(https?:|mailto:)/i.test(url) ? url : "#";
  }

  function setText(id, value) {
    $(id).textContent = value;
  }

  function renderSocialLinks() {
    var links = D.links.map(function (item) {
      var url = safeUrl(item[1]);
      var external = /^https?:/i.test(url);
      return '<a href="' + escapeHtml(url) + '"' +
        (external ? ' target="_blank" rel="noopener"' : "") + ">" +
        escapeHtml(item[0]) + "</a>";
    }).join("");
    $("socialLinks").innerHTML = links;
    $("footerSocial").innerHTML = links;
    $("footerEmail").href = "mailto:" + D.email;
    $("footerEmail").textContent = D.email;
  }

  function renderSkills() {
    $("skillList").innerHTML = D.skills.map(function (group, index) {
      return '<div class="col-sm-6 animate-box"><div class="services">' +
        "<h3>" + (index + 1) + " - " + escapeHtml(group[0]) + "</h3><ul>" +
        group[1].map(function (skill) { return "<li>" + escapeHtml(skill) + "</li>"; }).join("") +
        "</ul></div></div>";
    }).join("");
  }

  function renderProjects(category) {
    var projects = D.projects.filter(function (project) {
      return category === "All" || project.cat === category;
    });
    $("projectGrid").innerHTML = projects.map(function (project) {
      var sourceIndex = D.projects.indexOf(project);
      var image = imageRoot + projectImages[sourceIndex % projectImages.length];
      var url = safeUrl(project.github);
      var tags = project.stack.map(function (tag) {
        return '<span class="project-tag">' + escapeHtml(tag) + "</span>";
      }).join("");
      return '<article class="work-entry animate-box">' +
        '<a class="work-img" href="' + escapeHtml(url) + '" target="_blank" rel="noopener" ' +
        'style="background-image:url(\'' + image + '\')" aria-label="View ' + escapeHtml(project.name) + ' on GitHub">' +
        '<span class="project-index">0' + (sourceIndex + 1) + " / " + escapeHtml(project.cat) + "</span>" +
        '<span class="display-t"><span class="work-name"><span class="project-overline">SELECTED PROJECT</span>' +
        "<h2>" + escapeHtml(project.name) + "</h2></span></span></a>" +
        '<div class="col-md-5 col-md-offset-4"><div class="desc">' +
        '<p class="project-pitch">' + escapeHtml(project.pitch) + "</p>" +
        "<p>" + escapeHtml(project.desc) + "</p>" +
        '<div class="project-tags">' + tags + "</div>" +
        '<p class="read"><a href="' + escapeHtml(url) + '" target="_blank" rel="noopener">View project</a></p>' +
        "</div></div></article>";
    }).join("");
    observeAnimations();
  }

  function renderTimeline() {
    $("timeline").innerHTML = D.timeline.map(function (item, index) {
      return '<li class="timeline-entry animate-box"><div class="timeline-date">' +
        escapeHtml(item.when) + "</div><div><span class=\"timeline-count\">0" + (index + 1) +
        "</span><h3>" + escapeHtml(item.title) + "</h3><p class=\"timeline-org\">" +
        escapeHtml(item.org) + "</p><p>" + escapeHtml(item.text) + "</p></div></li>";
    }).join("");
  }

  function renderAchievements() {
    $("achList").innerHTML = D.achievements.map(function (group, index) {
      return '<div class="col-md-4 col-sm-6 animate-box"><div class="achievement">' +
        '<span class="achievement-index">0' + (index + 1) + "</span><h3>" +
        escapeHtml(group[0]) + "</h3><ul>" +
        group[1].map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") +
        "</ul></div></div>";
    }).join("");
  }

  function renderContactLinks() {
    $("links").innerHTML = D.links.map(function (item) {
      var url = safeUrl(item[1]);
      var external = /^https?:/i.test(url);
      return '<li><a href="' + escapeHtml(url) + '"' +
        (external ? ' target="_blank" rel="noopener"' : "") + ">" +
        escapeHtml(item[0]) + '<span aria-hidden="true">↗</span></a></li>';
    }).join("");
  }

  function observeAnimations() {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".animate-box").forEach(function (element) {
        element.classList.add("animated", "fadeInUp");
      });
      return;
    }

    document.querySelectorAll(".animate-box:not([data-observed])").forEach(function (element) {
      element.dataset.observed = "true";
      elementObserver.observe(element);
    });
  }

  var elementObserver = "IntersectionObserver" in window && !reduceMotion ?
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated", "fadeInUp");
          elementObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 }) : null;

  $("nav").innerHTML = navMarkup;
  $("footerNav").innerHTML = sections.map(function (item) {
    return '<li><a href="#' + item[0] + '">' + item[1] + "</a></li>";
  }).join("");
  setText("intro", D.intro);
  setText("bio", D.bio);
  setText("yr", new Date().getFullYear());
  $("facts").innerHTML = D.facts.map(function (fact) {
    return "<div><dt>" + escapeHtml(fact[0]) + "</dt><dd>" + escapeHtml(fact[1]) + "</dd></div>";
  }).join("");
  renderSocialLinks();
  renderSkills();
  renderTimeline();
  renderAchievements();
  renderContactLinks();

  var categories = ["All"].concat(D.projects.map(function (project) {
    return project.cat;
  }).filter(function (category, index, list) {
    return list.indexOf(category) === index;
  }));
  $("filters").innerHTML = categories.map(function (category, index) {
    return '<button type="button" aria-pressed="' + (index === 0) + '">' +
      escapeHtml(category) + "</button>";
  }).join("");
  renderProjects("All");
  observeAnimations();

  $("filters").addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button) return;
    $("filters").querySelectorAll("button").forEach(function (item) {
      item.setAttribute("aria-pressed", item === button ? "true" : "false");
    });
    renderProjects(button.textContent);
  });

  document.querySelectorAll(".js-colorlib-nav-toggle").forEach(function (toggle) {
    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      var open = !document.body.classList.contains("menu-show");
      document.body.classList.toggle("menu-show", open);
      document.querySelectorAll(".js-colorlib-nav-toggle").forEach(function (item) {
        item.classList.toggle("active", open);
        item.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  });

  $("nav").addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      document.body.classList.remove("menu-show");
      document.querySelectorAll(".js-colorlib-nav-toggle").forEach(function (item) {
        item.classList.remove("active");
        item.setAttribute("aria-expanded", "false");
      });
    }
  });

  $("menuSearch").addEventListener("input", function () {
    var query = this.value.trim().toLowerCase();
    $("nav").querySelectorAll("li").forEach(function (item) {
      item.hidden = query && item.textContent.toLowerCase().indexOf(query) === -1;
    });
  });

  $("theme").addEventListener("click", function () {
    var theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    this.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    try { localStorage.setItem("theme", theme); } catch (error) {}
  });
  $("theme").setAttribute("aria-pressed", document.documentElement.dataset.theme === "dark" ? "true" : "false");

  var roleIndex = 0, charIndex = 0, deleting = false;
  var roleElement = document.createElement("span");
  roleElement.className = "role-line";
  roleElement.textContent = D.roles[0];
  $("intro").parentNode.insertBefore(roleElement, $("intro"));
  if (!reduceMotion) {
    (function typeRole() {
      var role = D.roles[roleIndex];
      charIndex += deleting ? -1 : 1;
      roleElement.textContent = role.slice(0, charIndex);
      var delay = deleting ? 45 : 85;
      if (!deleting && charIndex === role.length) {
        deleting = true;
        delay = 1450;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % D.roles.length;
        delay = 260;
      }
      window.setTimeout(typeRole, delay);
    }());
  }

  $("form").addEventListener("submit", function (event) {
    event.preventDefault();
    var form = event.currentTarget;
    var status = $("status");
    if (!form.checkValidity()) {
      status.textContent = "Please enter your name, a valid email address and a message.";
      form.reportValidity();
      return;
    }
    var data = new FormData(form);
    if (D.formspreeId) {
      fetch("https://formspree.io/f/" + encodeURIComponent(D.formspreeId), {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      }).then(function (response) {
        if (!response.ok) throw new Error("The contact form could not send your message.");
        form.reset();
        status.textContent = "Message sent. I'll reply soon.";
      }).catch(function () {
        status.textContent = "Couldn't send. Email me directly at " + D.email + ".";
      });
      return;
    }
    window.location.href = "mailto:" + encodeURIComponent(D.email) +
      "?subject=" + encodeURIComponent("Portfolio message from " + data.get("name")) +
      "&body=" + encodeURIComponent(data.get("message") + "\n\n" + data.get("name") +
        " (" + data.get("email") + ")");
    status.textContent = "Opening your email app.";
  });
}());
