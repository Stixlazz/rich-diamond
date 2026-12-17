import os
import qrcode
from PIL import Image, ImageDraw, ImageFont

# ===== Settings =====
MENU_URL = "https://stixlazz.github.io/rich-diamond/menu/"
GOLD = (212, 175, 55)
LIGHT = (200, 190, 165)

os.makedirs("qr", exist_ok=True)


# ===== 1. Make the QR code =====
qr = qrcode.QRCode(
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=20,
    border=2,
)
qr.add_data(MENU_URL)
qr.make(fit=True)

qr_img = qr.make_image(fill_color="black", back_color="white").convert("RGB")
qr_img.save("qr/menu-qr.png")
print("Saved qr/menu-qr.png")



# ===== 2. Make the table card =====
def load_font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        print(f"Font not found: {path}, using default")
        return ImageFont.load_default()


def draw_centered(draw, text, font, y, colour, width):
    text_width = draw.textlength(text, font=font)
    draw.text(((width - text_width) / 2, y), text, font=font, fill=colour)


WIDTH, HEIGHT = 900, 1300
card = Image.new("RGB", (WIDTH, HEIGHT), "black")

# Logo at the top
logo = Image.open("images/logo.jpeg").convert("RGB")
logo.thumbnail((300, 300))
card.paste(logo, ((WIDTH - logo.width) // 2, 40))

# QR code in a white frame
qr_small = qr_img.resize((620, 620), Image.NEAREST)
frame = Image.new("RGB", (660, 660), "white")
frame.paste(qr_small, (20, 20))
card.paste(frame, ((WIDTH - 660) // 2, 370))

# Text under the QR code
draw = ImageDraw.Draw(card)
title_font = load_font("tools/GreatVibes-Regular.ttf", 100)
small_font = load_font("C:/Windows/Fonts/arial.ttf", 32)

draw_centered(draw, "Scan for our menu", title_font, 1045, GOLD, WIDTH)
draw_centered(draw, "Point your phone camera at the code", small_font, 1180, LIGHT, WIDTH)
draw_centered(draw, "Strictly 18+", small_font, 1230, LIGHT, WIDTH)

card.save("qr/table-card.png")
print("Saved qr/table-card.png")

