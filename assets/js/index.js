// Function to switch between sections
function switchSection(sectionName) {
  const allSections = document.querySelectorAll('.app-section');
  for (let i = 0; i < allSections.length; i++) {
    allSections[i].classList.add('hidden');
  }
  
  const selectedSection = document.getElementById(sectionName);
  if (selectedSection) {
    selectedSection.classList.remove('hidden');
  }
}



// Function to handle navigation
function handleNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  
  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', function(e) {
      e.preventDefault();
      
      for (let j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove('bg-blue-500/10', 'text-blue-400');
        navLinks[j].classList.add('text-slate-300', 'hover:bg-slate-800');
      }
      
      this.classList.remove('text-slate-300', 'hover:bg-slate-800');
      this.classList.add('bg-blue-500/10', 'text-blue-400');
      
      const section = this.getAttribute('data-section');
      switchSection(section);
      
      if (section === 'launches') {
        displayLaunches();
      }
    });
  }
}


// Function to fetch launches data
async function fetchLaunches() {
  try {
    var data = await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10", { method: "GET" });
    var res = await data.json();
    return res.results;
  } catch (error) {
    console.error("Error fetching launches:", error);
    return [];
  }
}

// Function to display launches
async function displayLaunches() {
  const launches = await fetchLaunches();
  const launchesGrid = document.getElementById('launches-grid');
  
  if (!launchesGrid || launches.length === 0) {
    return;
  }
  
  
  launchesGrid.innerHTML = '';
  
  for (let i = 0; i < launches.length; i++) {
    const launch = launches[i];
    
    const status = launch.status.abbrev;
    let statusColor = 'bg-blue-500/90';
    if (status === 'Go') statusColor = 'bg-green-500/90';
    else if (status === 'TBC') statusColor = 'bg-yellow-500/90';
    
    const launchDate = new Date(launch.net);
    const dateStr = launchDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const timeStr = launchDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }) + ' UTC';
    
    let imageHTML = `<div class="w-full h-full flex items-center justify-center bg-slate-900/50"><i class="fas fa-rocket text-5xl text-slate-700"></i></div>`;
    
    if (launch.image && launch.image.image_url) {
      imageHTML = `<img src="${launch.image.image_url}" alt="${launch.name}" class="w-full h-full object-cover">`;
    } else if (launch.image) {
      imageHTML = `<img src="${launch.image}" alt="${launch.name}" class="w-full h-full object-cover">`;
    }
    
    const card = `
      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
        <div class="relative h-48 overflow-hidden">
          ${imageHTML}
          <div class="absolute top-3 right-3">
            <span class="px-3 py-1 ${statusColor} text-white backdrop-blur-sm rounded-full text-xs font-semibold">
              ${status}
            </span>
          </div>
        </div>
        <div class="p-5">
          <div class="mb-3">
            <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
              ${launch.name}
            </h4>
            <p class="text-sm text-slate-400 flex items-center gap-2">
              <i class="fas fa-building text-xs"></i>
              ${launch.launch_service_provider.name}
            </p>
          </div>
          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-calendar text-slate-500 w-4"></i>
              <span class="text-slate-300">${dateStr}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-clock text-slate-500 w-4"></i>
              <span class="text-slate-300">${timeStr}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-rocket text-slate-500 w-4"></i>
              <span class="text-slate-300">${launch.rocket.configuration.name}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
              <span class="text-slate-300 line-clamp-1">${launch.pad.location.name}</span>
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
      </div>
    `;
    
    launchesGrid.innerHTML += card;
  }
}






handleNavigation();

fetchLaunches().then(data => console.log(data[0]))