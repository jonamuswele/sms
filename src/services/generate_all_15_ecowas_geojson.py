import urllib.request
import json
import os

print("Fetching complete world countries GeoJSON dataset...")
url = "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson"

req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
response = urllib.request.urlopen(req)
world_data = json.loads(response.read().decode('utf-8'))

ecowas_map = {
    "NGA": "nigeria",
    "GHA": "ghana",
    "SEN": "senegal",
    "CIV": "cote-divoire",
    "MLI": "mali",
    "NER": "niger",
    "BFA": "burkina-faso",
    "GIN": "guinea",
    "SLE": "sierra-leone",
    "LBR": "liberia",
    "TGO": "togo",
    "BEN": "benin",
    "GMB": "gambia",
    "GNB": "guinea-bissau",
    "CPV": "cabo-verde"
}

name_to_key = {
    "Nigeria": "nigeria",
    "Ghana": "ghana",
    "Senegal": "senegal",
    "Ivory Coast": "cote-divoire",
    "Côte d'Ivoire": "cote-divoire",
    "Mali": "mali",
    "Niger": "niger",
    "Burkina Faso": "burkina-faso",
    "Guinea": "guinea",
    "Sierra Leone": "sierra-leone",
    "Liberia": "liberia",
    "Togo": "togo",
    "Benin": "benin",
    "Gambia": "gambia",
    "The Gambia": "gambia",
    "Guinea-Bissau": "guinea-bissau",
    "Guinea Bissau": "guinea-bissau",
    "Cape Verde": "cabo-verde",
    "Cabo Verde": "cabo-verde"
}

extracted = {}

for feature in world_data['features']:
    props = feature.get('properties', {})
    iso3 = props.get('ISO_A3') or props.get('ISO3') or feature.get('id')
    admin_name = props.get('ADMIN') or props.get('name')
    
    key = None
    if iso3 in ecowas_map:
        key = ecowas_map[iso3]
    elif admin_name in name_to_key:
        key = name_to_key[admin_name]
        
    if key and key not in extracted:
        extracted[key] = feature

print(f"Successfully extracted {len(extracted)} / 15 West African countries from GeoJSON.")
for k in sorted(ecowas_map.values()):
    status = "EXISTS" if k in extracted else "MISSING"
    print(f" - {k}: {status}")

# Write to ecowasGeoJson.js
js_content = "// Official GIS GeoJSON Shapefile Boundaries for All 15 West African / ECOWAS Member States\n\n"
js_content += "export const OFFICIAL_ECOWAS_GEOJSON = {\n"

for ckey, feat in extracted.items():
    js_content += f'  "{ckey}": {json.dumps(feat)},\n'

js_content += "};\n\n"
js_content += """export const getGeoJsonPolygonLatLngs = (countryId) => {
  const geojson = OFFICIAL_ECOWAS_GEOJSON[countryId];
  if (!geojson || !geojson.geometry) return null;
  
  const geomType = geojson.geometry.type;
  const coords = geojson.geometry.coordinates;
  
  if (geomType === "Polygon") {
    return coords.map(ring => ring.map(([lng, lat]) => [lat, lng]));
  } else if (geomType === "MultiPolygon") {
    return coords.map(poly => poly.map(ring => ring.map(([lng, lat]) => [lat, lng])));
  }
  return null;
};

export const ECOWAS_COUNTRY_KEYS = [
  "nigeria",
  "ghana",
  "senegal",
  "cote-divoire",
  "mali",
  "niger",
  "burkina-faso",
  "guinea",
  "sierra-leone",
  "liberia",
  "togo",
  "benin",
  "gambia",
  "guinea-bissau",
  "cabo-verde"
];
"""

target_path = os.path.join(os.path.dirname(__file__), "ecowasGeoJson.js")
with open(target_path, "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"Generated {target_path} successfully!")
