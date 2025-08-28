require(["esri/Map", "esri/views/MapView", "esri/Basemap"], function (
  Map,
  MapView,
  Basemap
) {
  const basemapDescriptions = {
    streets: "Streets - Peta Jalan Standar",
    "streets-navigation-vector": "Streets Navigation - Peta Navigasi",
    "streets-night-vector": "Streets Night - Peta Jalan Malam",
    "streets-relief-vector": "Streets Relief - Jalan + Relief",
    "topo-vector": "Topo Vector - Peta Topografi",
    terrain: "Terrain - Peta Medan",
    "dark-gray-vector": "Dark Gray - Abu-abu Gelap",
    "light-gray-vector": "Light Gray - Abu-abu Terang",
    satellite: "Satellite - Citra Satelit",
    hybrid: "Hybrid - Satelit + Label",
    oceans: "Oceans - Peta Laut",
    "national-geographic": "National Geographic",
    "osm-standard": "OSM Standard",
    "osm-streets": "OSM Streets",
  };

  const map = new Map({
    basemap: "streets",
  });

  const view = new MapView({
    container: "viewDiv",
    map: map,
    center: [110.3695, -7.8014],
    zoom: 12,
  });

  const basemapSelect = document.getElementById("basemapSelect");
  const currentBasemapSpan = document.getElementById("currentBasemap");
  const loadingDiv = document.getElementById("loading");

  function showLoading() {
    loadingDiv.style.display = "block";
  }

  function hideLoading() {
    loadingDiv.style.display = "none";
  }

  basemapSelect.addEventListener("change", function (event) {
    const selectedBasemap = event.target.value;

    showLoading();

    map.basemap = selectedBasemap;

    currentBasemapSpan.textContent = basemapDescriptions[selectedBasemap];

    setTimeout(() => {
      hideLoading();
    }, 1000);
  });

  view.when(function () {
    console.log("Map view loaded successfully");
    hideLoading();
  });

  view.watch("updating", function (updating) {
    if (updating) {
      showLoading();
    } else {
      hideLoading();
    }
  });

  view.ui.add("zoom", "top-left");
});
