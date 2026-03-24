import urllib.request
import os

try:
    assets_dir = r"d:\Sparshtecc\sparshtec-website\public\assets"
    
    # 1. Download Drone Model
    print("Downloading Drone Model...")
    urllib.request.urlretrieve("https://raw.githubusercontent.com/srcejon/sdrangel-3d-models/main/drone.glb", os.path.join(assets_dir, "drone.glb"))
    
    # 2. Download Airplane Model
    print("Downloading Airplane Model...")
    urllib.request.urlretrieve("https://docs.mapbox.com/mapbox-gl-js/assets/airplane.glb", os.path.join(assets_dir, "airplane.glb"))
    
    print("Successfully downloaded airplane.glb and drone.glb to public/assets/")
except Exception as e:
    print(f"Error downloading models: {e}")
