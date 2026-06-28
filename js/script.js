// import { countries } from "/.data.js";

// const wrapperEl = document.querySelector(".countries.list");
// const searchInputEl = document.querySelector("#search.input");
// const selectEl = document.querySelector(".select");
// console.log(selectEl);

// function UpdateUi(arr) {
//     wrapperEl.innerHTML = "";
//     arr .forEach((item) => {
//         const{ name, population, region, capital, flag } = item;

//         wrapperEl.innerHTML +=
//     <div class= "country'"
//     })
// }
// Mamlakatlar ma'lumotlari
const countries = [
  {
    name: "Germany",
    flag: "https://flagcdn.com/256x192/de.png",
    population: "81,770,900",
    region: "Europe",
    capital: "Berlin",
  },
  {
    name: "United States of America",
    flag: "https://flagcdn.com/256x192/us.png",
    population: "323,947,000",
    region: "Americas",
    capital: "Washington, D.C.",
  },
  {
    name: "Brazil",
    flag: "https://flagcdn.com/256x192/br.png",
    population: "206,135,893",
    region: "Americas",
    capital: "Brasilia",
  },
  {
    name: "Iceland",
    flag: "https://flagcdn.com/256x192/is.png",
    population: "334,300",
    region: "Europe",
    capital: "Reykjavik",
  },
  {
    name: "Afghanistan",
    flag: "https://flagcdn.com/256x192/af.png",
    population: "27,657,145",
    region: "Asia",
    capital: "Kabul",
  },
  {
    name: "Åland Islands",
    flag: "https://flagcdn.com/256x192/ax.png",
    population: "28,875",
    region: "Europe",
    capital: "Mariehamn",
  },
  {
    name: "Albania",
    flag: "https://flagcdn.com/256x192/al.png",
    population: "2,886,026",
    region: "Europe",
    capital: "Tirana",
  },
  {
    name: "Algeria",
    flag: "https://flagcdn.com/256x192/dz.png",
    population: "40,400,000",
    region: "Africa",
    capital: "Algiers",
  },
  {
    name: "Australia",
    flag: "https://flagcdn.com/256x192/au.png",
    population: "25,687,041",
    region: "Oceania",
    capital: "Canberra",
  },
  {
    name: "Canada",
    flag: "https://flagcdn.com/256x192/ca.png",
    population: "37,589,262",
    region: "Americas",
    capital: "Ottawa",
  },
  {
    name: "France",
    flag: "https://flagcdn.com/256x192/fr.png",
    population: "67,750,000",
    region: "Europe",
    capital: "Paris",
  },
  {
    name: "Japan",
    flag: "https://flagcdn.com/256x192/jp.png",
    population: "126,500,000",
    region: "Asia",
    capital: "Tokyo",
  },
  {
    name: "China",
    flag: "https://flagcdn.com/256x192/cn.png",
    population: "1,425,887,337",
    region: "Asia",
    capital: "Beijing",
  },
  {
    name: "India",
    flag: "https://flagcdn.com/256x192/in.png",
    population: "1,393,409,038",
    region: "Asia",
    capital: "New Delhi",
  },
  {
    name: "Mexico",
    flag: "https://flagcdn.com/256x192/mx.png",
    population: "128,932,753",
    region: "Americas",
    capital: "Mexico City",
  },
  {
    name: "South Africa",
    flag: "https://flagcdn.com/256x192/za.png",
    population: "60,142,978",
    region: "Africa",
    capital: "Pretoria",
  },
];

// HTML ga kartalar qo'shish
function renderCountries(data) {
  const grid = document.getElementById("countriesGrid");
  grid.innerHTML = "";

  if (data.length === 0) {
    grid.innerHTML =
      '<div class="empty-state"><p>Mamlakatlar topilmadi</p></div>';
    return;
  }

  data.forEach((country) => {
    const card = document.createElement("div");
    card.className = "country-card";
    card.innerHTML = `
            <img src="${country.flag}" alt="${country.name}" class="country-flag">
            <div class="country-info">
                <h2 class="country-name">${country.name}</h2>
                <div class="country-detail">
                    <strong>Population:</strong> <span>${country.population}</span>
                </div>
                <div class="country-detail">
                    <strong>Region:</strong> <span>${country.region}</span>
                </div>
                <div class="country-detail">
                    <strong>Capital:</strong> <span>${country.capital}</span>
                </div>
            </div>
        `;
    grid.appendChild(card);
  });
}

// Qidiruv va filtr funktsiyasi
function filterCountries() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const region = document.getElementById("regionFilter").value;

  const filtered = countries.filter((country) => {
    const matchSearch = country.name.toLowerCase().includes(search);
    const matchRegion = region === "" || country.region === region;
    return matchSearch && matchRegion;
  });

  renderCountries(filtered);
}

// ==================== DARK MODE ====================

// Dark Mode tugmasini olish
const darkModeBtn = document.getElementById("darkModeBtn");

// Dark Mode almashtirish
darkModeBtn.addEventListener("click", function () {
  // Dark mode klassini toggle qilish
  document.body.classList.toggle("dark-mode");

  // Dark Mode statusini localStorage ga saqlash (sahifa yopilganda ham saqlanadi)
  localStorage.setItem(
    "darkMode",
    document.body.classList.contains("dark-mode"),
  );

  // Tugma ikonasini o'zgartirish
  updateButtonIcon();
});

// Tugma ikonasini yangilash
function updateButtonIcon() {
  const isDarkMode = document.body.classList.contains("dark-mode");
  darkModeBtn.innerHTML = isDarkMode
    ? "<span>☀️</span> Light Mode"
    : "<span>🌙</span> Dark Mode";
}

// Sahifa yuklanganda oldingi dark mode statusini o'rnatish
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark-mode");
}

// Tugma ikonasini birinchi marta yangilash
updateButtonIcon();

// =====================================================

// Event listeners - Qidiruv va filtr uchun
document
  .getElementById("searchInput")
  .addEventListener("input", filterCountries);
document
  .getElementById("regionFilter")
  .addEventListener("change", filterCountries);

// Birinchi yuklash - barcha mamlakatlarni ko'rsatish
renderCountries(countries);

// Region filter - faqat tanlangan region ko'rinadi
function filterCountries() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const region = document.getElementById("regionFilter").value;

  const filtered = countries.filter((country) => {
    const matchSearch =
      country.name.toLowerCase().includes(search) ||
      country.capital.toLowerCase().includes(search);

    // REGION FILTER - faqat tanlangan region ko'rinadi
    const matchRegion = region === "" || country.region === region;

    return matchSearch && matchRegion;
  });

  renderCountries(filtered);
}

// Region dropdown change event
document
  .getElementById("regionFilter")
  .addEventListener("change", filterCountries);
