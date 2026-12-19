/*const data ={
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "Ufr_ses": "UFR SES"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9621698,
          14.7916792
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "Ufr_ses": "UFR  SI"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9610973,
          14.791343
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "Ufr_ses": "Labratoires"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9611953,
          14.7921338
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "Ufr_ses": "Bilbliotheque"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9636388,
          14.7911929
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "Ufr_ses": "Amphi"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9626008,
          14.790223
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "Ufr_ses": "Amphitheatre UIT"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.962766,
          14.7900677
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "Ufr_ses": "Rectorat"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.960163,
          14.7911838
        ]
      }
    }
  ]
};

window.addEventListener("map:init",function(e) {
    const detail = e.detail;
    const map = detail.map;
    const lc = map.layerscontrol;

    const data_GeoJSON =L.geoJSON(data,{
      onEachFeature:function(feature,layer) {
        const nom = feature.properties.nom;
        layer.bindPopup('<b>${nom}</b>');
      }
    }).addTo(map);
        
    lc.addOverlay(data_GeoJSON,"UIDT");
},false);*/

const legend = L.control({ position: 'bottomright' });

legend.onAdd = function (map) {

    const div = L.DomUtil.create('div', 'info legend');

    const couleurs = {
        "Hôpital": "#e92525",
        "Centre de santé": "#247bcc",
        "Poste de santé": "#1cdd46",
        "Centre médico social": "#9E9E9E"
    };

    div.innerHTML = "<h4>Établissements sanitaires</h4>";

    for (const categorie in couleurs) {

        div.innerHTML += `
            <div style={background:"white"}>
                <span style="
                    display:inline-block;
                    width:12px;
                    height:12px;
                    border-radius:50%;
                    background:${couleurs[categorie]};
                    margin-right:8px;
                "></span>
                ${categorie}
            </div>
        `;
    }

    return div;
};


////////////////////////////////////////////////////
const legendCommune = L.control({ position: 'bottomright' });

legendCommune.onAdd = function (map) {

    const div = L.DomUtil.create('div', 'info legend');

    div.innerHTML = `
        <h4>Communes</h4>
        <div>
            <span style="
                display:inline-block;
                width:12px;
                height:12px;
                border:2px solid #2b4d63;
                background:#8ecae6;
                margin-right:8px;
            "></span>
            Limite communale
        </div>
    `;

    return div;
};

// Helper functions
const getColorByType = (type) => {
    const colors = {
        'Hôpital privé': '#e92525',
        'Hôpital public': '#e92525',
        'Centre de santé': '#247bcc',
        'Poste de santé': '#1cdd46',
        'Centre médico social': '#9E9E9E'
    };
    return colors[type] || '#2b4d63';
};

const styleFunction = (feature) => {
    return {
        fillColor: getColorByType(feature.properties.categorie_nom),
        weight: 2,
        opacity: 1,
        color: 'black',
        dashArray: '3',
        fillOpacity: 0.9
    };
};



window.addEventListener('map:init', function(e) {
    const map = e.detail.map;
    const lc = map.layerscontrol;
    // Initialisation de la carte
    
    fetch("/mon_application/geojson")
    .then(response => {
      if (!response.ok) throw new Error("Erreur HTTP");
      return response.json();
    })
    .then(data => {
      const etaBlissement = L.geoJSON(data,{
                pointToLayer(feature, latlng) {
                    return L.circleMarker(latlng, styleFunction(feature));
                    },
                onEachFeature: function (feature, layer) {
                    const nom = feature.properties.nom;
                    layer.bindPopup(`<b>${nom}</b>`);
                }
    });
        etaBlissement.addTo(map)
        lc.addOverlay(etaBlissement, 'Établissements');
        map.fitBounds(etaBlissement.getBounds()); 
        legend.addTo(map);

        })

    map.createPane('communesPane');
    map.getPane('communesPane').style.zIndex = 350;

    fetch("/mon_application/geojson_commune")
    .then(response => {
      if (!response.ok) throw new Error("Erreur HTTP");
      return response.json();
    })
    .then(data => {
      const communes = L.geoJSON(data,{
        pane: 'communesPane',
        style: {
          color: '#2b4d63',
          weight: 2,
          opacity: 1,
          fillColor: '#8ecae6',
          fillOpacity: 0.25
        },
        onEachFeature: function (feature, layer) {
          layer.bindPopup(`<b>${feature.properties.nom}</b>`);
        }
      });
        communes.addTo(map);
        lc.addOverlay(communes, 'Communes');
        legendCommune.addTo(map);
        })

        
                
    })