const regionSelect = document.getElementById("region");
const provinceSelect = document.getElementById("province");
const citySelect = document.getElementById("city");
const districtSelect = document.getElementById("district");
const barangaySelect = document.getElementById("barangay");

// ✅ Fixed and standardized address data structure
const addressData = {
    "Region II (Cagayan Valley)": {
        "Cagayan": {
            "Tuguegarao City": {
                "District 1": ["Annafunan East", "Annafunan West", "Balzain East", "Balzain West", "Caritan Centro"],
                "District 2": ["Caritan Norte", "Caritan Sur", "Cataraman", "Centro 1", "Centro 2"],
                "District 3": ["Centro 3", "Centro 4", "Centro 5", "Diaz", "Gosi Norte"],
                "District 4": ["Gosi Sur", "La Trinidad", "Libertad", "Palo", "Pengue-Ruyu"],
                "District 5": ["Reyes", "San Isidro", "Tanza", "Ugac Norte", "Ugac Sur"]
            },
            "Aparri": {
                "District 1": ["Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4", "Barangay 5"],
                "District 2": ["Barangay 6", "Barangay 7", "Barangay 8", "Barangay 9", "Barangay 10"],
                "District 3": ["Centro Oeste", "Fugu", "Linao", "Maura", "Minanga"],
                "District 4": ["Paddaya", "Panggan", "Paruddun Sur", "San Vicente", "Tore"],
                "District 5": ["Zaniga", "Dodan", "Bulao", "Cagayan", "Pupot"]
            },
            "Lal-Lo": {
                "District 1": ["Abagao", "Alaguia", "Bagumbayan", "Baculud", "Bangag"],
                "District 2": ["Baybayog", "Callao", "Camalaniugan", "Centro", "Dagupan"],
                "District 3": ["Fugu", "Jurisdiccion", "Lanna", "Magapit", "Nattanzan"],
                "District 4": ["Paragat", "Pec-Pec", "San Lorenzo", "Santa Clara", "Tapel"],
                "District 5": ["Tayak", "Zanza", "Alannay", "Baculud Island", "Callao Cave"]
            },
            "Santa Ana": {
                "District 1": ["Baculud", "Baluarte", "Bateria", "Binuangan", "Centro"],
                "District 2": ["Diora", "Kapanikian", "Lapi", "Malabago", "Palawig"],
                "District 3": ["Pangul", "Santa Ana Proper", "Tawid", "Tulloc", "Zinungan"],
                "District 4": ["Asa", "Baluarte Nuevo", "Casambalangan", "Duba", "Kilkiling"],
                "District 5": ["Maura", "Nayon", "Poblacion", "San Vicente", "Tocol"]
            },
            "Buguey": {
                "District 1": ["Abbagao", "Alannay", "Baggao", "Bittaqgul", "Cagayan"],
                "District 2": ["Centro", "Dunnoy", "Fugu", "Lanna", "Mabuno"],
                "District 3": ["Nattanzan", "Paddaya", "Paragat", "San Isidro", "Santa Clara"],
                "District 4": ["Tayak", "Tore", "Zaniga", "Zanza", "Zinungan"],
                "District 5": ["Baculud", "Bayanihan", "Centro Oeste", "Dodan", "Fugu Sur"]
            }
        },
        "Isabela": {
            "Ilagan City": {
                "District 1": ["Alinguigan", "Antagan", "Bagong Silang", "Baligatan", "Bangad"],
                "District 2": ["Cabannuan", "Calaocan", "Capellan", "Centro Sur", "Fugu"],
                "District 3": ["Guinatan", "Lullutan", "Malasin", "Nangalisan", "Osmeña"],
                "District 4": ["Pangaluan", "Quirino", "San Felipe", "Santa Maria", "Sipay"],
                "District 5": ["Tupaz", "Villar", "Alibagu", "Bagutong", "Cordon"]
            }
        }
    },

    "Region IV-A (CALABARZON)": {
        "Cavite": {
            "Dasmariñas": {
                "District 1": ["Burol I", "Burol II", "Burol III", "Salitran I", "Salitran II"],
                "District 2": ["Salitran III", "Salitran IV", "San Agustin I", "San Agustin II", "San Agustin III"],
                "District 3": ["Langkaan I", "Langkaan II", "Sabang", "Paliparan I", "Paliparan II"],
                "District 4": ["Paliparan III", "San Jose", "San Miguel", "San Nicolas I", "San Simon"],
                "District 5": ["Santa Cristina I", "Santa Cristina II", "Victoria Reyes", "Zone I", "Zone II"]
            },
            "Imus": {
                "District 1": ["Alapan I-A", "Alapan I-B", "Alapan II-A", "Alapan II-B", "Anabu I-A"],
                "District 2": ["Anabu I-B", "Anabu II-A", "Anabu II-B", "Bagong Silang", "Bayan Luma I"],
                "District 3": ["Bayan Luma II", "Bayan Luma III", "Bayan Luma IV", "Bayan Luma V", "Bayan Luma VI"],
                "District 4": ["Medicion I-A", "Medicion I-B", "Medicion II-A", "Medicion II-B", "Pag-asa I"],
                "District 5": ["Pag-asa II", "Palico I", "Palico II", "Toclong I-A", "Toclong I-B"]
            },
            "Tagaytay": {
                "Urban District": ["Kaybagal South", "Kaybagal North", "Silang Junction South", "Mendez Crossing East", "Maharlika East"]
            },
            "Tanza": {
                "Urban District": ["Amaya I", "Amaya II", "Amaya III", "Amaya IV", "Amaya V"]
            },
            "Trece Martires": {
                "Urban District": ["Cabuco", "Hugo Perez", "Inocencio", "Gregorio", "Lapidario"]
            }
        },
        "Laguna": {
            "Calamba": {
                "District 1": ["Canlubang", "Paciano", "Real", "Banlic", "Halang"],
                "District 2": ["Bañadero", "Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4"]
            },
            "San Pablo": {
                "District 1": ["Barangay I-A", "Barangay I-B", "Barangay II-A", "Barangay II-B", "Barangay III-A"]
            },
            "Santa Rosa": {
                "Urban District": ["Balibago", "Dila", "Malitlit", "Pooc", "Tagapo"]
            },
            "Binan": {
                "Urban District": ["Canlalay", "San Antonio", "San Francisco", "San Jose", "Santo Tomas"]
            },
            "Los Baños": {
                "Urban District": ["Anos", "Batong Malake", "Baybayin", "Maahas", "Malinta"]
            }
        },
        "Batangas": {
            "Batangas City": {
                "District 1": ["Alangilan", "Balagtas", "Bolbok", "Calicanto", "Concepcion"]
            },
            "Lipa": {
                "District 1": ["Antipolo Del Norte", "Antipolo Del Sur", "Banaybanay", "Bugtong Na Pulo", "Balintawak"]
            },
            "Tanauan": {
                "Urban District": ["Altura", "Bagumbayan", "Bañadero", "Bilog-Bilog", "Darasa"]
            },
            "Nasugbu": {
                "Urban District": ["Balaytigui", "Barangay 1", "Barangay 2", "Barangay 3", "Barangay 4"]
            },
            "Taal": {
                "Urban District": ["Bihis", "Bolbok", "Cubamba", "Cultihan", "Carasuche"]
            }
        },
        "Rizal": {
            "Antipolo": {
                "District 1": ["Bagong Nayon", "Dalig", "Dela Paz", "Mambugan", "Mayamot"]
            },
            "Binangonan": {
                "Urban District": ["Ginoong Sanay", "Kalawaan", "Libis", "Palangoy", "Tatala"]
            },
            "Cainta": {
                "Urban District": ["San Andres", "San Isidro", "San Juan", "San Roque", "Sto. Domingo"]
            },
            "Taytay": {
                "Urban District": ["Dolores", "Muzon", "San Isidro", "San Juan", "Santa Ana"]
            },
            "Morong": {
                "Urban District": ["Lagundi", "Maybancal", "Poblacion", "San Guillermo", "San Pedro"]
            }
        }
    },

    "Region III (Central Luzon)": {
        "Pampanga": {
            "San Fernando": {
                "District 1": ["Baliti", "Calulut", "Del Carmen", "Del Pilar", "San Jose"],
                "District 2": ["San Agustin", "San Felipe", "San Isidro", "San Juan", "Santa Lucia"]
            },
            "Angeles": {
                "Urban District": ["Balibago", "Claro M. Recto", "Cutcut", "Malabanias", "Pampang"]
            },
            "Mabalacat": {
                "Urban District": ["Camachiles", "Dau", "Dolores", "Mamatitang", "Poblacion"]
            },
            "Apalit": {
                "Urban District": ["Balucuc", "Capalangan", "Colgante", "Paligui", "Sulipan"]
            },
            "Guagua": {
                "Urban District": ["Bancal", "Betis", "Lambac", "San Roque", "Sta. Ines"]
            }
        },
        "Bulacan": {
            "Malolos": {
                "District 1": ["Bagong Bayan", "Bulihan", "Ligas", "Mojon", "Santol"]
            },
            "Meycauayan": {
                "Urban District": ["Bahay Pare", "Camalig", "Malhacan", "Pajo", "Saluysoy"]
            },
            "Baliuag": {
                "Urban District": ["Bagong Nayon", "Calantipay", "Catulinan", "Poblacion", "Sabang"]
            },
            "San Jose del Monte": {
                "Urban District": ["Citrus", "Fatima", "Gaya-Gaya", "Kaypian", "Minuyan"]
            },
            "Marilao": {
                "Urban District": ["Abangan Norte", "Abangan Sur", "Lias", "Loma de Gato", "Patubig"]
            }
        },
        "Tarlac": {
            "Tarlac City": {
                "District 1": ["Aguso", "Balibago I", "Balibago II", "San Sebastian", "San Vicente"]
            },
            "Concepcion": {
                "Urban District": ["Calangain", "Mabilang", "San Bartolome", "San Nicolas", "Taguiporo"]
            },
            "Capas": {
                "Urban District": ["Cutcut II", "Dolores", "Lawy", "O'Donnell", "Santo Rosario"]
            },
            "Bamban": {
                "Urban District": ["Anupul", "Banaba", "San Nicolas", "San Roque", "Virgen delos Remedios"]
            },
            "Gerona": {
                "Urban District": ["Ablang-Sapang", "Bantog", "Dela Paz", "Matayumtayum", "San Agustin"]
            }
        },
        "Nueva Ecija": {
            "Cabanatuan": {
                "District 1": ["Bagong Sikat", "Daan Sarile", "H. Concepcion Sr.", "San Josef Sur", "Valdefuente"]
            },
            "Gapan": {
                "Urban District": ["Bayanihan", "Bulak", "Mabunga", "San Lorenzo", "San Vicente"]
            },
            "San Jose": {
                "Urban District": ["Abar 1st", "Abar 2nd", "Malasin", "Parang Mangga", "Santo Niño 3rd"]
            },
            "Talavera": {
                "Urban District": ["Andal Alino", "Bakod Bayan", "Cabiangan", "Collado", "Mabini Extension"]
            },
            "Aliaga": {
                "Urban District": ["Bibiclat", "Betes", "La Purisima", "Poblacion Centro", "Sampaloc"]
            }
        },
        "Zambales": {
            "Olongapo": {
                "District 1": ["Asinan", "Barretto", "East Bajac-Bajac", "Gordon Heights", "West Tapinac"]
            },
            "Subic": {
                "Urban District": ["Aningway-Sacatihan", "Asinan Poblacion", "Calapacuan", "Matain", "Mangan-Vaca"]
            },
            "Iba": {
                "Urban District": ["Amungan", "Dirita", "Lipay-Dingin", "Palanginan", "Sto. Rosario"]
            },
            "San Antonio": {
                "Urban District": ["Antipolo", "Bangan", "Lipay", "Pundaquit", "San Esteban"]
            },
            "Botolan": {
                "Urban District": ["Banicain", "Cabatuan", "Nacolcol", "Poonbato", "Taugtog"]
            }
        }
    },

    "NCR (National Capital Region)": {
        "Metro Manila": {
            "Manila": {
                "District 1": ["Tondo", "Binondo", "San Nicolas", "Santa Cruz", "Sampaloc"],
                "District 2": ["Ermita", "Intramuros", "Malate", "Port Area", "San Miguel"],
                "District 3": ["Paco", "Pandacan", "Quiapo", "Santa Ana", "Singalong"],
                "District 4": ["Sta. Mesa", "Santa Cruz", "San Andres", "San Juan", "San Isidro"],
                "District 5": ["Pateros", "San Felipe Neri", "San Jose", "San Pedro", "San Rafael"]
            },
            "Quezon City": {
                "District 1": ["Bagong Pag-asa", "Project 6", "Project 7", "Kamuning", "Cubao"],
                "District 2": ["Novaliches", "Bayanihan", "San Bartolome", "San Agustin", "San Jose"],
                "District 3": ["Balintawak", "Balingasa", "Diliman", "Laging Handa", "Quirino 2-A"],
                "District 4": ["Katipunan", "Gulod", "Old Balara", "Teacher's Village", "UP Campus"],
                "District 5": ["Muñoz", "San Antonio", "San Vicente", "San Isidro", "Pasong Tamo"]
            },
            "Makati": {
                "District 1": ["Bel-Air", "Poblacion", "San Antonio", "San Lorenzo", "Valenzuela"],
                "District 2": ["Comembo", "Guadalupe Viejo", "Guadalupe Nuevo", "Pembo", "Pitogo"],
                "District 3": ["Magallanes", "Olympia", "Palanan", "San Isidro", "Tejeros"],
                "District 4": ["Cembo", "Forbes Park", "Dasmarinas Village", "Urdaneta Village", "San Roque"],
                "District 5": ["Bangkal", "Hulo", "Santa Cruz", "Santa Maria", "Pio del Pilar"]
            },
            "Pasig": {
                "District 1": ["Bagong Ilog", "Bambang", "Kalawaan", "Manggahan", "Pinagbuhatan"],
                "District 2": ["Maybunga", "Pasig Proper", "Santolan", "Ugong", "Oranbo"],
                "District 3": ["Bagong Katipunan", "Kapitolyo", "Rizal Village", "Libertad", "Caniogan"],
                "District 4": ["Palatiw", "Dela Paz", "Lagalag", "San Joaquin", "Bahay Toro"],
                "District 5": ["Pinagbuhatan", "Malinao", "Bancal", "Pineda", "Sagad"]
            },
            "Taguig": {
                "District 1": ["Fort Bonifacio", "Ususan", "Western Bicutan", "South Signal Village", "Central Signal Village"],
                "District 2": ["North Signal Village", "Hagonoy", "Napindan", "Pinagsama", "CUPANG"],
                "District 3": ["Tuktukan", "Bambang", "Western Bicutan", "Central Signal Village", "Fort Bonifacio"],
                "District 4": ["Bagumbayan", "Upper Bicutan", "Lower Bicutan", "Central Taguig", "Ligid-Tipas"],
                "District 5": ["Maharlika Village", "New Lower Bicutan", "Palingon", "Ususan", "Central Signal Village"]
            }
        }
    }
};

// Helper function to clear dropdown options
function clearDropdown(dropdown, defaultText) {
    dropdown.innerHTML = `<option value=''>${defaultText}</option>`;
}

// Helper function to populate dropdown
function populateDropdown(dropdown, items) {
    for (let item of items) {
        const opt = document.createElement("option");
        opt.value = item;
        opt.textContent = item;
        dropdown.appendChild(opt);
    }
}

// Initialize regions dropdown
function initializeRegions() {
    for (let region in addressData) {
        const opt = document.createElement("option");
        opt.value = region;
        opt.textContent = region;
        regionSelect.appendChild(opt);
    }
}

// --- Event Listeners for Cascading Dropdowns ---

regionSelect.addEventListener("change", () => {
    // Clear dependent dropdowns
    clearDropdown(provinceSelect, "Select Province");
    clearDropdown(citySelect, "Select City/Municipality");
    clearDropdown(districtSelect, "Select District");
    clearDropdown(barangaySelect, "Select Barangay");

    const selectedRegion = regionSelect.value;
    if (!selectedRegion || !addressData[selectedRegion]) return;

    const provinces = Object.keys(addressData[selectedRegion]);
    populateDropdown(provinceSelect, provinces);
});

provinceSelect.addEventListener("change", () => {
    // Clear dependent dropdowns
    clearDropdown(citySelect, "Select City/Municipality");
    clearDropdown(districtSelect, "Select District");
    clearDropdown(barangaySelect, "Select Barangay");

    const selectedRegion = regionSelect.value;
    const selectedProvince = provinceSelect.value;
    
    if (!selectedRegion || !selectedProvince || 
        !addressData[selectedRegion] || 
        !addressData[selectedRegion][selectedProvince]) return;

    const cities = Object.keys(addressData[selectedRegion][selectedProvince]);
    populateDropdown(citySelect, cities);
});

citySelect.addEventListener("change", () => {
    // Clear dependent dropdowns
    clearDropdown(districtSelect, "Select District");
    clearDropdown(barangaySelect, "Select Barangay");

    const selectedRegion = regionSelect.value;
    const selectedProvince = provinceSelect.value;
    const selectedCity = citySelect.value;
    
    if (!selectedRegion || !selectedProvince || !selectedCity ||
        !addressData[selectedRegion] || 
        !addressData[selectedRegion][selectedProvince] ||
        !addressData[selectedRegion][selectedProvince][selectedCity]) return;

    const districts = Object.keys(addressData[selectedRegion][selectedProvince][selectedCity]);
    populateDropdown(districtSelect, districts);
});

districtSelect.addEventListener("change", () => {
    // Clear dependent dropdown
    clearDropdown(barangaySelect, "Select Barangay");

    const selectedRegion = regionSelect.value;
    const selectedProvince = provinceSelect.value;
    const selectedCity = citySelect.value;
    const selectedDistrict = districtSelect.value;
    
    if (!selectedRegion || !selectedProvince || !selectedCity || !selectedDistrict ||
        !addressData[selectedRegion] || 
        !addressData[selectedRegion][selectedProvince] ||
        !addressData[selectedRegion][selectedProvince][selectedCity] ||
        !addressData[selectedRegion][selectedProvince][selectedCity][selectedDistrict]) return;

    const barangays = addressData[selectedRegion][selectedProvince][selectedCity][selectedDistrict];
    populateDropdown(barangaySelect, barangays);
});

// Initialize the dropdowns when the page loads
document.addEventListener('DOMContentLoaded', () => {
    initializeRegions();
});