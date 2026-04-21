// ── MAP FUNCTION ──
function initMap() {
  navigator.geolocation.getCurrentPosition(position => {

    const userLoc = {
      lat: position.coords.latitude,
      lng: position.coords.longitude
    };

    const map = new google.maps.Map(document.getElementById("map"), {
      center: userLoc,
      zoom: 14
    });

    // Your location marker
    new google.maps.Marker({
      position: userLoc,
      map: map,
      title: "You are here"
    });

    // Nearby hospitals
    const service = new google.maps.places.PlacesService(map);

    service.nearbySearch({
      location: userLoc,
      radius: 5000,
      type: ['hospital']
    }, (results, status) => {
      if (status === google.maps.places.PlacesServiceStatus.OK) {
        results.forEach(place => {
          new google.maps.Marker({
            position: place.geometry.location,
            map: map,
            title: place.name
          });
        });
      }
    });

  }, () => {
    alert("Please allow location access");
  });
}


// ── SIMPLE TEST (VERY IMPORTANT) ──
console.log("JS Connected Successfully!");