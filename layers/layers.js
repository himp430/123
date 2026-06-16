ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([76.704067, 28.336110, 77.385473, 28.732304]);
var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 4.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_southwest2southwestDelhi_1 = new ol.format.GeoJSON();
var features_southwest2southwestDelhi_1 = format_southwest2southwestDelhi_1.readFeatures(json_southwest2southwestDelhi_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_southwest2southwestDelhi_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_southwest2southwestDelhi_1.addFeatures(features_southwest2southwestDelhi_1);
var lyr_southwest2southwestDelhi_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_southwest2southwestDelhi_1, 
                style: style_southwest2southwestDelhi_1,
                popuplayertitle: 'southwest 2 — southwest Delhi',
                interactive: true,
                title: '<img src="styles/legend/southwest2southwestDelhi_1.png" /> southwest 2 — southwest Delhi'
            });
var format_southwestWATERFLOW_2 = new ol.format.GeoJSON();
var features_southwestWATERFLOW_2 = format_southwestWATERFLOW_2.readFeatures(json_southwestWATERFLOW_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_southwestWATERFLOW_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_southwestWATERFLOW_2.addFeatures(features_southwestWATERFLOW_2);
var lyr_southwestWATERFLOW_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_southwestWATERFLOW_2, 
                style: style_southwestWATERFLOW_2,
                popuplayertitle: 'southwest WATER FLOW',
                interactive: true,
                title: '<img src="styles/legend/southwestWATERFLOW_2.png" /> southwest WATER FLOW'
            });
var format_southwestroad_3 = new ol.format.GeoJSON();
var features_southwestroad_3 = format_southwestroad_3.readFeatures(json_southwestroad_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_southwestroad_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_southwestroad_3.addFeatures(features_southwestroad_3);
var lyr_southwestroad_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_southwestroad_3, 
                style: style_southwestroad_3,
                popuplayertitle: 'southwest road ',
                interactive: true,
                title: '<img src="styles/legend/southwestroad_3.png" /> southwest road '
            });

lyr_Positron_0.setVisible(true);lyr_southwest2southwestDelhi_1.setVisible(true);lyr_southwestWATERFLOW_2.setVisible(true);lyr_southwestroad_3.setVisible(true);
var layersList = [lyr_Positron_0,lyr_southwest2southwestDelhi_1,lyr_southwestWATERFLOW_2,lyr_southwestroad_3];
lyr_southwest2southwestDelhi_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'WNo_SEC': 'WNo_SEC', 'AC_No': 'AC_No', 'AC_No_1': 'AC_No_1', 'AC_Name': 'AC_Name', 'Ward_No': 'Ward_No', 'WardName': 'WardName', 'TotalPop': 'TotalPop', 'SC_Pop': 'SC_Pop', 'NW2022': 'NW2022', });
lyr_southwestWATERFLOW_2.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'width': 'width', 'name': 'name', 'layer': 'layer', 'path': 'path', });
lyr_southwestroad_3.set('fieldAliases', {'fid': 'fid', 'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', 'path': 'path', });
lyr_southwest2southwestDelhi_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'WNo_SEC': 'Range', 'AC_No': 'Range', 'AC_No_1': 'Range', 'AC_Name': 'TextEdit', 'Ward_No': 'Range', 'WardName': 'TextEdit', 'TotalPop': 'Range', 'SC_Pop': 'Range', 'NW2022': 'TextEdit', });
lyr_southwestWATERFLOW_2.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'code': 'TextEdit', 'fclass': 'TextEdit', 'width': 'TextEdit', 'name': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_southwestroad_3.set('fieldImages', {'fid': 'TextEdit', 'osm_id': 'TextEdit', 'code': 'TextEdit', 'fclass': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'oneway': 'TextEdit', 'maxspeed': 'TextEdit', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', 'path': 'TextEdit', });
lyr_southwest2southwestDelhi_1.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'WNo_SEC': 'no label', 'AC_No': 'no label', 'AC_No_1': 'no label', 'AC_Name': 'no label', 'Ward_No': 'no label', 'WardName': 'no label', 'TotalPop': 'no label', 'SC_Pop': 'no label', 'NW2022': 'no label', });
lyr_southwestWATERFLOW_2.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'width': 'no label', 'name': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_southwestroad_3.set('fieldLabels', {'fid': 'no label', 'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'ref': 'no label', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', 'path': 'no label', });
lyr_southwestroad_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});