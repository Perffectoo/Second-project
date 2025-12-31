// WRITE YOUR JS CODE HERE
const log = console.log;

let today_section = document.getElementById("today-in-space");
let launches_section = document.getElementById("launches");
let planets_section = document.getElementById("planets");

let today_btn = document.querySelector("[data-section='today-in-space']");
let Launches_btn = document.querySelector("[data-section='launches']");
let planets_btn = document.querySelector("[data-section='planets']");

let apod_title = document.getElementById("apod-title");
let apod_explanation = document.getElementById("apod-explanation");
let apod_image = document.getElementById("apod-image");
let apod_date_detail = document.getElementById("apod-date-detail");
let apod_date = document.getElementById("apod-date");
let span_apod_date_input = document.querySelector(".date-input-wrapper span");
let apod_date_input = document.querySelector(".custom-date-input");
let data;
TodayInSpace();

async function TodayInSpace() {
  let respone = await fetch(
    "https://api.nasa.gov/planetary/apod?api_key=YZ0hMS5WmJWa8WlT8Jg3CQXbQvb2QnsrzUWxd6S4"
  );

  if (respone.ok) {
    data = await respone.json();

    displayTodayinSpace();
  }
}
function displayTodayinSpace() {
  apod_title.innerHTML = data.title;
  apod_explanation.innerHTML = data.explanation;
  apod_image.src = data.url;
  apod_date.innerHTML = " Astronomy Picture of the Day " + data.date;
  span_apod_date_input.innerHTML = data.date;
  apod_date_input.value = data.date;
  document.getElementById("apod-date-info").textContent = data.date;
}

function Show_hide(Sectionshow, SectionHide, Sectionhide2) {
  Sectionshow.classList.remove("hidden");
  SectionHide.classList.add("hidden");
  Sectionhide2.classList.add("hidden");
}

today_btn.addEventListener("click", function () {
    setActiveBtn(today_btn);
  Show_hide(today_section, launches_section, planets_section);
  TodayInSpace();
});

Launches_btn.addEventListener("click", function () {
    setActiveBtn(Launches_btn);
  Show_hide(launches_section, today_section, planets_section);
  getLaunchesData()
});

planets_btn.addEventListener("click", function () {
    setActiveBtn(planets_btn);
  Show_hide(planets_section, today_section, launches_section);
  getPlanets();
});



function setActiveBtn(activeBtn) {
  today_btn.classList.remove("bg-blue-500/10", "text-blue-400");
  Launches_btn.classList.remove("bg-blue-500/10", "text-blue-400");
  planets_btn.classList.remove("bg-blue-500/10", "text-blue-400");

  today_btn.classList.add("text-slate-300");
  Launches_btn.classList.add("text-slate-300");
  planets_btn.classList.add("text-slate-300");

  activeBtn.classList.add("bg-blue-500/10", "text-blue-400");
  activeBtn.classList.remove("text-slate-300");
}






let name = document.querySelector(".name");
let title1 = document.querySelector(".s1");
let title12 = document.querySelector(".s2");
let location1 = document.querySelector(".location");
let Country = document.querySelector(".country");
let img = document.querySelector(".img");
let all_lanuches = document.getElementById("launches-grid");
let result1;


async function getLaunchesData() {
  let respone = await fetch(
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
  );
  if (respone.ok) {
    let data1 = await respone.json();
    result1 = data1.results;
    displayLaunchesData();
  }
}

function displayLaunchesData() {
  name.innerHTML = result1[0].name;
  title1.innerHTML = result1[0].launch_service_provider.name;
  title12.innerHTML = result1[0].rocket.configuration.name;
  Country.innerHTML = result1[0].pad.country.name;
  location1.innerHTML = result1[0].pad.location.name;
  img.src =
    result1[0].pad.image?.image_url || "./assets/images/placeholder.webp";

  let cartona = "";
  for (let i = 1; i < result1.length; i++) {
    let imgUrl =
      result1[i].pad?.image?.image_url ||
      result1[i].mission?.image?.image_url ||
      "./assets/images/placeholder.webp";

    cartona += `
    <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
        <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
            <img src="${imgUrl}" alt="Launch Image" class="object-cover w-full h-full" />
            <div class="absolute top-3 right-3">
                <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                    ${result1[i].status.name}
                </span>
            </div>
        </div>
        <div class="p-5">
            <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                ${result1[i].name}
            </h4>
            <p class="text-sm text-slate-400 flex items-center gap-2">
                <i class="fas fa-building text-xs"></i>
                ${result1[i].launch_service_provider.name}
            </p>
                </div>
                <div class="space-y-2 mb-4">
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-calendar text-slate-500 w-4"></i>
                        <span class="text-slate-300">
                            ${new Date(result1[i].net).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                        </span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-clock text-slate-500 w-4"></i>
                        <span class="text-slate-300">
                            ${new Date(result1[i].net).toLocaleTimeString(
                              "en-GB",
                              { hour: "2-digit", minute: "2-digit" }
                            )} UTC
                        </span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-rocket text-slate-500 w-4"></i>
                        <span class="text-slate-300">${
                          result1[i].rocket.configuration.name
                        }</span>
                    </div>
                    <div class="flex items-center gap-2 text-sm">
                        <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                        <span class="text-slate-300 line-clamp-1">${
                          result1[i].pad.location.name
                        }</span>
                    </div>
                </div>
                <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                    <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                        Details
                    </button>
                    <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>`;
  }

  all_lanuches.innerHTML = cartona;
}









let planetImage=document.getElementById('planet-detail-image')
let planetName=document.getElementById('planet-detail-name')
let planetDetails=document.getElementById('planet-detail-description')
let planetDistance=document.getElementById('planet-distance')
let planetRadius=document.getElementById('planet-radius')
let planetMass=document.getElementById('planet-mass')
let planetDensity=document.getElementById('planet-density')
let planetOrbitalPeriod=document.getElementById('planet-orbital-period')
let planetRotation=document.getElementById('planet-rotation')
let planetGravity=document.getElementById('planet-gravity')

let planetDiscoverer = document.getElementById('planet-discoverer');
let planetDiscoveryDate = document.getElementById('planet-discovery-date');
let planetBodyType = document.getElementById('planet-body-type');
let planetVolume = document.getElementById('planet-volume');

let planetPerihelion = document.getElementById('planet-perihelion');
let planetAphelion = document.getElementById('planet-aphelion');
let planetEccentricity = document.getElementById('planet-eccentricity');
let planetInclination = document.getElementById('planet-inclination');
let planetAxialTilt = document.getElementById('planet-axial-tilt');
let planetTemp = document.getElementById('planet-temp');
let planetEscape = document.getElementById('planet-escape');
let planetMoons = document.getElementById('planet-moons');
let planetFacts = document.getElementById('planet-facts');








let secList=[]
let data2;
let list_planets=document.querySelectorAll(".planet-card")

async function getPlanets(){
  let respone=await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets")
   data2=await respone.json()
   if(respone.ok){
    log(data2.bodies)
    secList=data2.bodies;
    DisplayPlanets();
   }
}

function DisplayPlanets(){
  for(let i=0;i<list_planets.length;i++){
    list_planets[i].addEventListener("click", function(){

      planetImage.src = secList[i].image;
      planetName.innerHTML = secList[i].name;
      planetDetails.innerHTML = secList[i].description;
      
      planetDistance.innerHTML = secList[i].semimajorAxis + " km";
      planetRadius.innerHTML = secList[i].meanRadius + " km";
      planetMass.innerHTML = secList[i].mass.massValue + " ×10^" + secList[i].mass.massExponent + " kg";
      planetDensity.innerHTML = secList[i].density + " g/cm³";
      planetOrbitalPeriod.innerHTML = secList[i].sideralOrbit + " days";
      planetRotation.innerHTML = secList[i].sideralRotation + " hours";
      planetGravity.innerHTML = secList[i].gravity + " m/s²";

      planetDiscoverer.innerHTML = secList[i].discoveredBy || "Unknown";
      planetDiscoveryDate.innerHTML = secList[i].discoveryDate || "Unknown";
      planetBodyType.innerHTML = secList[i].bodyType || "Unknown";
      planetVolume.innerHTML = secList[i].vol.volValue + " ×10^" + secList[i].vol.volExponent + " km³";

      planetPerihelion.innerHTML = secList[i].perihelion + " km";
      planetAphelion.innerHTML = secList[i].aphelion + " km";
      planetEccentricity.innerHTML = secList[i].eccentricity;
      planetInclination.innerHTML = secList[i].inclination + "°";
      planetAxialTilt.innerHTML = secList[i].axialTilt + "°";
      planetTemp.innerHTML = secList[i].avgTemp + "°C";
      planetEscape.innerHTML = secList[i].escape + " m/s";
      planetMoons.innerHTML = secList[i].moons ? secList[i].moons.length : 0;


      planetFacts.innerHTML = `
        <li class="flex items-start"><i class="fas fa-check text-green-400 mt-1 mr-2"></i><span class="text-slate-300">${secList[i].type}</span></li>
        <li class="flex items-start"><i class="fas fa-check text-green-400 mt-1 mr-2"></i><span class="text-slate-300">Mass: ${secList[i].mass.massValue} ×10^${secList[i].mass.massExponent} kg</span></li>
        <li class="flex items-start"><i class="fas fa-check text-green-400 mt-1 mr-2"></i><span class="text-slate-300">Density: ${secList[i].density} g/cm³</span></li>
        <li class="flex items-start"><i class="fas fa-check text-green-400 mt-1 mr-2"></i><span class="text-slate-300">Gravity: ${secList[i].gravity} m/s²</span></li>
      `;
    });
  }
}



