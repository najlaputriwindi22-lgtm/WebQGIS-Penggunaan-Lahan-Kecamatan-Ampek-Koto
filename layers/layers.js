var wms_layers = [];


        var lyr_ESRINationalGeographic_0 = new ol.layer.Tile({
            'title': 'ESRI National Geographic',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRINationalGeographic_1 = new ol.layer.Tile({
            'title': 'ESRI National Geographic',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIArtificialSkyBrightness_2 = new ol.layer.Tile({
            'title': 'ESRI Artificial Sky Brightness',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tiles4.arcgis.com/tiles/b3fMqPOmotX6SV4k/arcgis/rest/services/ArtificialSkyBrightness/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIShadedRelief_3 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Tutupan_Lahan_Baru_4 = new ol.format.GeoJSON();
var features_Tutupan_Lahan_Baru_4 = format_Tutupan_Lahan_Baru_4.readFeatures(json_Tutupan_Lahan_Baru_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tutupan_Lahan_Baru_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tutupan_Lahan_Baru_4.addFeatures(features_Tutupan_Lahan_Baru_4);
var lyr_Tutupan_Lahan_Baru_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tutupan_Lahan_Baru_4, 
                style: style_Tutupan_Lahan_Baru_4,
                popuplayertitle: 'Tutupan_Lahan_Baru',
                interactive: true,
    title: 'Tutupan_Lahan_Baru<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_0.png" /> Danau<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_1.png" /> Empang<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_2.png" /> Hutan<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_3.png" /> Kebun<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_4.png" /> Kebun_Campur<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_5.png" /> Pabrik_Bangunan<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_6.png" /> Padang_Rumput<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_7.png" /> Pasir<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_8.png" /> Pemukiman<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_9.png" /> Perkebunan<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_10.png" /> Permukiman<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_11.png" /> Sawah<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_12.png" /> Sawah_Irigasi<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_13.png" /> Semak_Belukar<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_14.png" /> Sungai<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_15.png" /> Tanah Kosong<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_16.png" /> Tanah_kosong<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_17.png" /> Tanah_Kosong<br />\
    <img src="styles/legend/Tutupan_Lahan_Baru_4_18.png" /> <br />' });

lyr_ESRINationalGeographic_0.setVisible(true);lyr_ESRINationalGeographic_1.setVisible(true);lyr_ESRIArtificialSkyBrightness_2.setVisible(true);lyr_ESRIShadedRelief_3.setVisible(true);lyr_Tutupan_Lahan_Baru_4.setVisible(true);
var layersList = [lyr_ESRINationalGeographic_0,lyr_ESRINationalGeographic_1,lyr_ESRIArtificialSkyBrightness_2,lyr_ESRIShadedRelief_3,lyr_Tutupan_Lahan_Baru_4];
lyr_Tutupan_Lahan_Baru_4.set('fieldAliases', {'id': 'id', 'Jenis_Tutu': 'Jenis_Tutu', 'Nilai_Cp': 'Nilai_Cp', });
lyr_Tutupan_Lahan_Baru_4.set('fieldImages', {'id': 'TextEdit', 'Jenis_Tutu': 'TextEdit', 'Nilai_Cp': 'TextEdit', });
lyr_Tutupan_Lahan_Baru_4.set('fieldLabels', {'id': 'no label', 'Jenis_Tutu': 'inline label - always visible', 'Nilai_Cp': 'no label', });
lyr_Tutupan_Lahan_Baru_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});