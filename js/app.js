"use strict";

const dashboardGroups = [
  {
    title: "Navigation",
    services: [
      {
        name: "Waze",
        detail: "Live traffic",
        url: "https://www.waze.com/live-map/",
        icon: "assets/icons/waze.svg",
        tint: "#18334a"
      },
      {
        name: "Google Maps",
        detail: "Maps & places",
        url: "https://www.google.com/maps/",
        icon: "assets/icons/google-maps.svg",
        tint: "#253341"
      },
      {
        name: "ABRP",
        detail: "EV route planner",
        url: "https://web.abetterrouteplanner.com/",
        icon: "assets/icons/abrp.svg",
        tint: "#18382f"
      }
    ]
  },
  {
    title: "Charging",
    services: [
      {
        name: "Laadmiskaart",
        detail: "Estonia charging map",
        url: "https://laadimiskaart.ee/",
        icon: "assets/icons/laadimiskaart.svg",
        tint: "#34301b"
      },
      {
        name: "PlugShare",
        detail: "Charging map",
        url: "https://www.plugshare.com/",
        icon: "assets/icons/plugshare.svg",
        tint: "#26324b"
      },
      {
        name: "Elektrkell",
        detail: "Electricity prices",
        url: "https://elektrikell.ee/",
        icon: "assets/icons/elektrkell.svg",
        tint: "#25381f"
      }
    ]
  },
  {
    title: "Utility",
    services: [
      {
        name: "Yr",
        detail: "Weather",
        url: "https://www.yr.no/en",
        icon: "assets/icons/yr.svg",
        tint: "#1a3341"
      },
      {
        name: "ERR",
        detail: "Estonian news",
        url: "https://www.err.ee/",
        icon: "assets/icons/err.svg",
        tint: "#31233c"
      }
    ]
  }
];

function createServiceCard(service) {
  const card = document.createElement(service.disabled ? "div" : "a");
  card.className = `service-card${service.disabled ? " is-disabled" : ""}`;
  card.style.setProperty("--card-tint", service.tint);

  if (service.disabled) {
    card.setAttribute("aria-disabled", "true");
  } else {
    card.href = service.url;
    card.setAttribute("aria-label", `Open ${service.name}`);
  }

  const icon = document.createElement("img");
  icon.className = "service-icon";
  icon.src = service.icon;
  icon.alt = "";
  icon.width = 80;
  icon.height = 80;

  const copy = document.createElement("span");
  copy.className = "service-copy";

  const name = document.createElement("span");
  name.className = "service-name";
  name.textContent = service.name;

  const detail = document.createElement("span");
  detail.className = "service-detail";
  detail.textContent = service.detail;

  copy.append(name, detail);
  card.append(icon, copy);
  return card;
}

function renderDashboard() {
  const dashboard = document.querySelector("#dashboard");

  dashboardGroups.forEach((group) => {
    const section = document.createElement("section");
    section.className = "service-group";

    const heading = document.createElement("h2");
    heading.className = "group-title";
    heading.textContent = group.title;

    section.append(heading, ...group.services.map(createServiceCard));
    dashboard.append(section);
  });
}

function updateClock() {
  const clock = document.querySelector("#clock");
  const now = new Date();

  clock.dateTime = now.toISOString();
  clock.textContent = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(now);
}

renderDashboard();
updateClock();
window.setInterval(updateClock, 1000);
