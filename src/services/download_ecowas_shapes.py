import urllib.request
import json
import os

url = "https://raw.githubusercontent.com/johan/world.geo.json/master/countries.geo.json"
print("Fetching official GeoJSON boundaries from repository...")
response = urllib.request.urlopen(url)
world_data = json.loads(response.read().decode('utf-8'))

ecowas_iso = {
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

# Country name fallbacks
name_map = {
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

extracted_features = {}

for feature in world_data['features']:
    fid = feature.get('id', '')
    fname = feature.get('properties', {}).get('name', '')
    
    key = None
    if fid in ecowas_iso:
        key = ecowas_iso[fid]
    elif fname in name_map:
        key = name_map[fname]
        
    if key and key not in extracted_features:
        extracted_features[key] = feature

print(f"Extracted {len(extracted_features)} ECOWAS country shapefiles.")

# Format as JavaScript ES module file
js_content = "// Official Authoritative GeoJSON Boundary Shapes for 15 ECOWAS Member States (Downloaded GIS Dataset)\n\n"
js_content += "export const OFFICIAL_ECOWAS_GEOJSON = {\n"

for ckey, feature in extracted_features.items():
    js_content += f'  "{ckey}": {json.dumps(feature)},\n'

js_content += "};\n\n"
js_content += """export const getGeoJsonPolygonLatLngs = (countryId) => {
  const geojson = OFFICIAL_ECOWAS_GEOJSON[countryId];
  if (!geojson || !geojson.geometry) return null;
  
  const geomType = geojson.geometry.type;
  const coords = geojson.geometry.coordinates;
  
  if (geomType === "Polygon") {
    // Array of rings, ring[0] is outer boundary: [[lng, lat], ...]
    return coords.map(ring => ring.map(([lng, lat]) => [lat, lng]));
  } else if (geomType === "MultiPolygon") {
    // Array of polygons: [[ [lng, lat], ... ]]
    return coords.map(poly => poly.map(ring => ring.map(([lng, lat]) => [lat, lng])));
  }
  return null;
};
"""

target_path = os.path.join(os.path.dirname(__file__), "ecowasGeoJson.js")
with open(target_path, "w", encoding="utf-8") as f:
    f.write(js_content)

print(f"Successfully written official GeoJSON shapes to {target_path}")
