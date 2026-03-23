import urllib.request
import os

try:
    assets_dir = r"d:\Sparshtecc\sparshtec-website\public\assets"
    
    models = {
        "gearbox.glb": "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/GearboxAssy/glTF-Binary/GearboxAssy.glb",
        "helmet.glb": "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb",
        "buggy.glb": "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Buggy/glTF-Binary/Buggy.glb",
        "astronaut.glb": "https://raw.githubusercontent.com/google/model-viewer/master/packages/shared-assets/models/Astronaut.glb"
    }
    
    for filename, url in models.items():
        print(f"Downloading {filename}...")
        try:
            urllib.request.urlretrieve(url, os.path.join(assets_dir, filename))
            print(f"Success: {filename}")
        except Exception as inner_e:
            print(f"Failed to download {filename}: {inner_e}")
            
except Exception as e:
    print(f"Error: {e}")
