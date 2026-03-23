import zipfile, re

try:
    with zipfile.ZipFile(r"d:\Sparshtecc\sparshtec-website\SPARSH Tec 1 (1).pptx") as z:
        slides = [name for name in z.namelist() if name.startswith('ppt/slides/slide') and name.endswith('.xml')]
        # Sort slides logically (slide1.xml, slide2.xml, etc.)
        slides.sort(key=lambda s: int(re.search(r'slide(\d+)\.xml', s).group(1)))
        
        for slide in slides:
            xml = z.read(slide).decode('utf-8')
            # <a:t> is the tag for text in office open xml shapes
            text = [t for t in re.findall(r'<a:t>(.*?)</a:t>', xml)]
            print(f"\n--- {slide} ---")
            print(" | ".join(text))
except Exception as e:
    print("Error:", e)
