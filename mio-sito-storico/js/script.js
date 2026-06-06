document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 0. CREAZIONE DELLA TEXTURE "EPIDEMIA" E ANIMAZIONE MICRO-DRAMMA
    // ==========================================
    const customStyles = `
    <svg style="width:0;height:0;position:absolute;" aria-hidden="true">
      <defs>
        <pattern id="texture-epidemia" patternUnits="userSpaceOnUse" width="400" height="400">
          <rect width="400" height="400" fill="#000000" fill-opacity="0.7" />
          <image href="img/texture-gesso.jpg" x="0" y="0" width="400" height="400" opacity="0.5" preserveAspectRatio="none" />
        </pattern>
      </defs>
    </svg>
    <style>
      @keyframes gentleDrama {
        0%, 100% {
          transform: scale(1) rotate(0deg) translateY(0);
          filter: drop-shadow(0px 2px 3px rgba(0,0,0,0.4));
        }
        25% {
          transform: scale(1.04) rotate(2deg) translateY(-1px);
        }
        50% {
          transform: scale(1) rotate(0deg) translateY(0);
        }
        75% {
          transform: scale(0.96) rotate(-2deg) translateY(1px);
        }
      }
      
      .animated-person-marker {
        animation: gentleDrama 6s infinite ease-in-out;
        display: block;
        text-align: center;
        transform-origin: center center;
      }
    </style>`;
    document.body.insertAdjacentHTML('afterbegin', customStyles);

    // ==========================================
    // 0.5 CARICAMENTO CONFINI ITALIA (GeoJSON)
    // ==========================================
    let italiaGeoJSON = null;
    fetch('https://raw.githubusercontent.com/johan/world.geo.json/master/countries/ITA.geo.json')
        .then(response => response.json())
        .then(data => {
            italiaGeoJSON = data.features[0]; 
            updateMarkers(); 
        })
        .catch(err => console.error("Errore nel caricamento del GeoJSON ...:", err));

    // ==========================================
    // 1. INIZIALIZZAZIONE DELLA MAPPA
    // ==========================================
    var map = L.map('map', {
        zoomControl: false
    }).setView([45.0, 15.0], 4); 

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 18
    }).addTo(map);

    const markerLayer = L.layerGroup().addTo(map);
    const layerPestilenzeMarker = L.layerGroup().addTo(map);

    // ==========================================
    // 2. CREAZIONE DELLE ICONE PERSONALIZZATE
    // ==========================================
    const warIcon = L.divIcon({ className: 'war-marker-icon', html: '⚔️', iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -16] });
    const cityIcon = L.divIcon({ className: 'city-marker-icon', html: '🏛️', iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -16] });
    const natureIcon = L.divIcon({ className: 'nature-marker-icon', html: '🌳', iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -16] });
    const pestilenzaIcon = L.divIcon({ className: 'pestilenza-marker-icon', html: '🦠', iconSize: [32, 32], iconAnchor: [16, 16], popupAnchor: [0, -16] });

    const eruptionIcon = L.divIcon({ 
        className: 'volcano-marker-container', 
        html: '<div class="volcano-icon">🌋</div>', 
        iconSize: [36, 36], 
        iconAnchor: [18, 18], 
        popupAnchor: [0, -18] 
    });

    const personaggioIcon = L.divIcon({
        className: 'custom-personaggio-marker',
        html: '<div class="animated-person-marker" style="font-size: 20px; line-height: 32px; width: 32px; height: 32px; cursor: pointer;">🎭</div>',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16]
    });

    // ==========================================
    // 3. SELEZIONE DEGLI ELEMENTI DELLA UI
    // ==========================================
    const slider = document.getElementById('timeline-slider');
    const yearDisplay = document.getElementById('year-display');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const filterYear = document.getElementById('filter-year');
    const filterMonth = document.getElementById('filter-month');
    const filterDay = document.getElementById('filter-day');

    if (slider) slider.min = "-3200";
    if (yearDisplay) yearDisplay.min = "-3200";

    // ==========================================
    // 4. STATO DELLA TIMELINE
    // ==========================================
    let currentView = 'year'; 
    let currentMonthIdx = 0; 
    let currentDay = 1;      
    let activeCategories = ['citta', 'guerre', 'natura', 'pestilenze', 'personaggi'];

    // ==========================================
    // 5. FUNZIONE DI VERIFICA TEMPORALE
    // ==========================================
    function checkTimeMatch(event, selectedYear) {
        if (event.cat === 'personaggi' || ('nascita' in event)) {
            return (selectedYear >= event.nascita && selectedYear <= event.morte);
        }

        if (event.year !== selectedYear) return false;
        
        if (currentView === 'month' && event.month !== undefined) {
            return event.month === (currentMonthIdx + 1);
        }
        if (currentView === 'day') {
            if (event.month !== undefined && event.month !== (currentMonthIdx + 1)) return false;
            if (event.day !== undefined && event.day !== currentDay) return false;
        }
        return true;
    }

    // ==========================================
    // 6. FUNZIONE PER AGGIORNARE I MARKER
    // ==========================================
    function updateMarkers() {
        markerLayer.clearLayers(); 
        layerPestilenzeMarker.clearLayers();
        
        let selectedYear = slider ? parseInt(slider.value) : 1800;

        // --- A. GESTIONE EVENTI CLASSICI ---
        if (typeof historicalData !== 'undefined') {
            historicalData.forEach(event => {
                if (!activeCategories.includes(event.cat) || event.cat === 'pestilenze') return;
                if (checkTimeMatch(event, selectedYear)) {
                    let markerOptions = {};
                    if (event.cat === 'guerre') markerOptions.icon = warIcon;
                    else if (event.cat === 'citta') markerOptions.icon = cityIcon;
                    else if (event.cat === 'natura') markerOptions.icon = natureIcon;

                    const marker = L.marker([event.lat, event.lng], markerOptions)
                        .bindPopup(`<b>${event.name}</b><br><small>Anno: ${event.year}</small><p>${event.desc}</p>`);
                    markerLayer.addLayer(marker);
                }
            });
        }

        // --- B. GESTIONE PESTILENZE CON TURF.JS ---
        if (typeof databasePestilenze !== 'undefined' && activeCategories.includes('pestilenze')) {
            if (italiaGeoJSON && typeof turf !== 'undefined') {
                databasePestilenze.forEach(peste => {
                    peste.tappe.forEach(tappa => {
                        if (selectedYear >= tappa.annoInizio && selectedYear <= tappa.annoScomparsa) {
                            if (!tappa.lat || !tappa.lng) return; 

                            let raggioAttuale = 0;
                            if (selectedYear <= tappa.annoFineEspansione) {
                                let anniPassati = selectedYear - tappa.annoInizio;
                                let anniTotali = tappa.annoFineEspansione - tappa.annoInizio;
                                raggioAttuale = tappa.maxRaggio * (anniTotali > 0 ? anniPassati / anniTotali : 1);
                                if (raggioAttuale < 30000) raggioAttuale = 30000;
                            } else {
                                raggioAttuale = tappa.maxRaggio; 
                            }

                            let raggioInKm = raggioAttuale / 1000;
                            let cerchioEspansione = turf.circle([tappa.lng, tappa.lat], raggioInKm, {steps: 64, units: 'kilometers'});
                            let areaInfetta = turf.intersect(cerchioEspansione, italiaGeoJSON);

                            if (areaInfetta) {
                                const stratoEpidemia = L.geoJSON(areaInfetta, {
                                    style: { 
                                        fillColor: 'url(#texture-epidemia)', 
                                        fillOpacity: 0.7, 
                                        color: '#111111', 
                                        weight: 1, 
                                        opacity: 0.5 
                                    }
                                }).bindPopup(`<b>${peste.nome}</b><br>Contagio dal: ${tappa.annoInizio}`);
                                layerPestilenzeMarker.addLayer(stratoEpidemia);
                            }

                            const markerCentrale = L.marker([tappa.lat, tappa.lng], { icon: pestilenzaIcon })
                                .bindPopup(`<b>${peste.nome}</b><br><small>Origine: ${tappa.annoInizio}</small><p>${peste.nota || ''}</p>`);
                            layerPestilenzeMarker.addLayer(markerCentrale);
                        }
                    });
                });
            }
        }

        // --- C. GESTIONE ERUZIONI ---
        if (typeof databaseEruzioni !== 'undefined' && activeCategories.includes('natura')) {
            databaseEruzioni.forEach(eruzione => {
                if (checkTimeMatch(eruzione, selectedYear)) {
                    const markerVulcani = L.marker([eruzione.lat, eruzione.lng], { icon: eruptionIcon })
                        .bindPopup(`<b>${eruzione.name}</b><br><small>Anno: ${eruzione.year}</small><p>${eruzione.desc}</p>`);
                    markerLayer.addLayer(markerVulcani);
                }
            });
        }

        // --- D. GESTIONE PERSONAGGI ---
        if (typeof databasePersonaggi !== 'undefined') {
            if (activeCategories.includes('personaggi')) {
                databasePersonaggi.forEach(personaggio => {
                    if (checkTimeMatch(personaggio, selectedYear)) {
                        let xLat = parseFloat(personaggio.lat);
                        let yLng = parseFloat(personaggio.lng !== undefined ? personaggio.lng : personaggio.lon);

                        if (!isNaN(xLat) && !isNaN(yLng)) {
                            const markerPersonaggio = L.marker([xLat, yLng], { icon: personaggioIcon })
                                .bindPopup(`<h3>${personaggio.name}</h3><p>${personaggio.desc}</p>`);
                            markerLayer.addLayer(markerPersonaggio);
                        }
                    }
                });
            }
        }
    }

    // ==========================================
    // 7. GESTIONE DEI FILTRI TEMPORALI UI
    // ==========================================
    function setActiveFilter(clickedButton) {
        if (!clickedButton) return;
        [filterYear, filterMonth, filterDay].forEach(btn => {
            if(btn) btn.classList.remove('active');
        });
        clickedButton.classList.add('active');
    }

    // ==========================================
    // 8. GESTIONE SIDEBAR & SOTTO-PANNELLI CATEGORIE
    // ==========================================
    const mainButtons = document.querySelectorAll('.main-menu-btn');
    const subPanels = document.querySelectorAll('.sub-panel');

    mainButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation(); 
            
            const targetId = this.getAttribute('data-target');
            const isAllButton = this.id === 'cat-all';

            if (isAllButton) {
                subPanels.forEach(panel => panel.classList.remove('active'));
                mainButtons.forEach(btn => {
                    btn.classList.remove('active');
                    btn.classList.remove('panel-open');
                });
                this.classList.add('active');
                activeCategories = ['citta', 'guerre', 'natura', 'pestilenze', 'personaggi'];
                updateMarkers();
                return;
            }

            const targetPanel = document.getElementById(targetId);
            const wasActive = targetPanel ? targetPanel.classList.contains('active') : false;

            subPanels.forEach(panel => panel.classList.remove('active'));
            mainButtons.forEach(btn => {
                if (btn.id !== 'cat-all') btn.classList.remove('panel-open');
            });

            document.getElementById('cat-all').classList.remove('active');

            if (targetPanel) {
                if (!wasActive) {
                    targetPanel.classList.add('active');
                    this.classList.add('panel-open');
                    this.classList.add('active');
                    
                    if (this.id === 'cat-citta') activeCategories = ['citta'];
                    if (this.id === 'cat-guerre') activeCategories = ['guerre'];
                    if (this.id === 'cat-natura') activeCategories = ['natura'];
                    if (this.id === 'cat-pestilenze') activeCategories = ['pestilenze'];
                    if (this.id === 'cat-personaggi') activeCategories = ['personaggi'];
                } else {
                    this.classList.remove('active');
                    
                    activeCategories = [];
                    mainButtons.forEach(btn => {
                        if (btn.classList.contains('active') && btn.id !== 'cat-all') {
                            if (btn.id === 'cat-citta') activeCategories.push('citta');
                            if (btn.id === 'cat-guerre') activeCategories.push('guerre');
                            if (btn.id === 'cat-natura') activeCategories.push('natura');
                            if (btn.id === 'cat-pestilenze') activeCategories.push('pestilenze');
                            if (btn.id === 'cat-personaggi') activeCategories.push('personaggi');
                        }
                    });

                    if (activeCategories.length === 0) {
                        document.getElementById('cat-all').classList.add('active');
                        activeCategories = ['citta', 'guerre', 'natura', 'pestilenze', 'personaggi'];
                    }
                }
                updateMarkers();
            }
        });
    });

    map.on('click', function() {
        subPanels.forEach(panel => panel.classList.remove('active'));
        mainButtons.forEach(btn => btn.classList.remove('panel-open'));
    });

    subPanels.forEach(panel => {
        const subButtons = panel.querySelectorAll('button');
        subButtons.forEach(subBtn => {
            subBtn.addEventListener('click', function(e) {
                e.stopPropagation(); 
                subButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                console.log("Filtro specifico selezionato:", this.id);
            });
        });
    });

    // ==========================================
    // 9. FUNZIONE DI AGGIORNARE LO SCHERMO
    // ==========================================
    function updateDisplay() {
        if (!slider) return;
        let year = parseInt(slider.value);
        
        if (yearDisplay && document.activeElement !== yearDisplay) {
            if (currentView === 'month') {
                yearDisplay.value = `${currentMonthIdx + 1}/${year}`;
            } else if (currentView === 'day') {
                yearDisplay.value = `${currentDay}/${currentMonthIdx + 1}/${year}`;
            } else {
                yearDisplay.value = year;
            }
        } 
        
        if (filterMonth && filterDay) {
            if (year < 1800) {
                filterMonth.disabled = true; 
                filterDay.disabled = true;
                if (currentView !== 'year') { 
                    currentView = 'year'; 
                    setActiveFilter(filterYear); 
                }
            } else {
                filterMonth.disabled = false; 
                filterDay.disabled = false;
            }
        }
        updateMarkers(); 
    }

    // ==========================================
    // 10. AGGANCIO EVENTI
    // ==========================================
    if (filterYear)  filterYear.addEventListener('click', () => { currentView = 'year'; setActiveFilter(filterYear); updateDisplay(); });
    if (filterMonth) filterMonth.addEventListener('click', () => { currentView = 'month'; setActiveFilter(filterMonth); updateDisplay(); });
    if (filterDay)   filterDay.addEventListener('click', () => { currentView = 'day'; setActiveFilter(filterDay); updateDisplay(); });
    if (slider)      slider.addEventListener('input', () => { currentMonthIdx = 0; currentDay = 1; updateDisplay(); });

    if (yearDisplay) {
        yearDisplay.addEventListener('input', () => {
            let typedYear = parseInt(yearDisplay.value.split('/').pop()); 
            if (!isNaN(typedYear) && slider) {
                if (typedYear > 2026) typedYear = 2026; 
                if (typedYear < -3200) typedYear = -3200;
                slider.value = typedYear; 
                updateDisplay();            
            }
        });
        yearDisplay.addEventListener('blur', () => updateDisplay());
    }

    if (btnNext && slider) {
        btnNext.addEventListener('click', () => {
            let year = parseInt(slider.value);
            if (currentView === 'year' && year < 2026) { slider.value = year + 1; } 
            else if (currentView === 'month') { currentMonthIdx++; if (currentMonthIdx > 11) { currentMonthIdx = 0; if (year < 2026) slider.value = year + 1; } } 
            else if (currentView === 'day') { currentDay++; let maxDays = new Date(year, currentMonthIdx + 1, 0).getDate(); if (currentDay > maxDays) { currentDay = 1; currentMonthIdx++; if (currentMonthIdx > 11) { currentMonthIdx = 0; if (year < 2026) slider.value = year + 1; } } }
            updateDisplay();
        });
    }

    if (btnPrev && slider) {
        btnPrev.addEventListener('click', () => {
            let year = parseInt(slider.value);
            if (currentView === 'year' && year > -3200) { slider.value = year - 1; } 
            else if (currentView === 'month') { currentMonthIdx--; if (currentMonthIdx < 0) { if (year > 1800) { slider.value = year - 1; currentMonthIdx = 11; } else { currentMonthIdx = 0; } } } 
            else if (currentView === 'day') { currentDay--; if (currentDay < 1) { currentMonthIdx--; if (currentMonthIdx < 0) { if (year > 1800) { slider.value = year - 1; currentMonthIdx = 11; currentDay = new Date(year - 1, 12, 0).getDate(); } else { currentMonthIdx = 0; currentDay = 1; } } else { currentDay = new Date(year, currentMonthIdx + 1, 0).getDate(); } } }
            updateDisplay();
        });
    }

    // Avvio Iniziale
    updateDisplay();

});