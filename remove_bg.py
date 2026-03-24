from PIL import Image
import os

try:
    img_path = r'd:\Sparshtecc\sparshtec-website\public\assets\logo.png'
    out_path = r'd:\Sparshtecc\sparshtec-website\public\assets\logo_transparent.png'
    
    img = Image.open(img_path).convert("RGBA")
    datas = img.getdata()
    
    newData = []
    # Replace white with transparent
    for item in datas:
        # Check against high brightness (white-ish)
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            newData.append((255, 255, 255, 0))
        else:
            newData.append(item)
            
    img.putdata(newData)
    
    # Auto-crop the new transparent boundaries
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
        
    img.save(out_path, "PNG")
    print(f"Successfully created: {out_path}")
    
except Exception as e:
    print(f"Error processing image: {str(e)}")
