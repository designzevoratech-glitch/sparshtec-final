import urllib.request
import os

try:
    assets_dir = r"d:\Sparshtecc\sparshtec-website\public\assets"
    
    # Try multiple potential turbine sources
    urls = [
        ("jet_engine.glb", "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/GearboxAssy/glTF-Binary/GearboxAssy.glb"),
        ("turbine.glb", "https://raw.githubusercontent.com/simon-p-r/turbine/master/turbine.glb")
    ]
    
    for filename, url in urls:
        print(f"Attempting to download {filename}...")
        try:
            urllib.request.urlretrieve(url, os.path.join(assets_dir, filename))
            print(f"Success: {filename}")
        except Exception as e:
            print(f"Failed to download {filename}: {e}")
            
except Exception as e:
    print(f"Error: {e}")
