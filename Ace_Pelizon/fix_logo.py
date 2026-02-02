import sys
from PIL import Image, ImageDraw
import math

def fix_logo(input_path, output_path):
    print(f"Processing {input_path}...")
    img = Image.open(input_path).convert("RGBA")
    width, height = img.size
    pixels = img.load()

    # Center of image
    cx, cy = width // 2, height // 2
    
    # We want to find the radius of the "heritage blue border".
    # We'll scan a few radial lines to find the transition from "Blue" to "Checkboard/White".
    # Heuristic for Blue Border:
    # R < 60, G < 100, B > 80 (Dark Blue) 
    # The checkerboard is usually light gray/white (R,G,B > 200).
    
    # We'll find the furthest pixel from center that matches the "Blue" criteria.
    max_r = 0
    
    # Sample points to speed up? No, iterate all is safer or just diagonal/cardinal.
    # Let's check diagonals and cardinals.
    
    blue_pixels = []
    
    # Check every 4th pixel to save time, or just iterate fully if image is small.
    # Assuming standard logo size (e.g. 1000x1000), full iteration is fast.
    
    # Optimization: Scan from outside IN.
    # But shape might be irregular if rotated? Logo looks round.
    
    # Let's search for "Blue" pixels and find the max distance.
    points_to_check = []
    # Horizontal center line
    for x in range(width):
        points_to_check.append((x, cy))
    # Vertical center line
    for y in range(height):
        points_to_check.append((cx, y))
    # Diagonals
    for i in range(min(width, height)):
         points_to_check.append((i, i))
         points_to_check.append((width-1-i, i))

    for x, y in points_to_check:
        if 0 <= x < width and 0 <= y < height:
            r, g, b, a = pixels[x, y]
            # Detect Blue Border
            # Approx: High Blue, Low Red.
            # print(r, g, b)
            if b > r + 20 and b > g + 10 and b > 50 and r < 100:
                dist = math.sqrt((x - cx)**2 + (y - cy)**2)
                if dist > max_r:
                    max_r = dist

    print(f"Detected Max Radius: {max_r}")
    
    # Add a tiny buffer? No, user said "match it perfectly on the edge".
    # Maybe subtract a pixel to be safe?
    # Let's keep it exact found radius.
    
    if max_r == 0:
        print("Could not detect blue border! Fallback to standard center crop?")
        # Fallback: Just crop non-transparent?
        # If the image has checkerboard, non-transparency is everywhere.
        sys.exit(1)

    # Round max_r to int
    radius = int(max_r) + 1
    
    # Create mask
    mask = Image.new('L', (width, height), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=255)
    
    # Create new image with transparency
    output = Image.new('RGBA', (width, height), (0, 0, 0, 0))
    output.paste(img, (0, 0), mask)
    
    # Crop to content
    bbox = (cx - radius, cy - radius, cx + radius, cy + radius)
    output = output.crop(bbox)
    
    output.save(output_path)
    print(f"Saved to {output_path}")

if __name__ == "__main__":
    fix_logo("ace-back-raw.png", "ace-back-fixed.png")
