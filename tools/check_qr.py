import cv2

for path in ["qr/menu-qr.png", "qr/table-card.png"]:
    image = cv2.imread(path)

    if image is None:
        print(f"{path}: file not found")
        continue

    text, points, _ = cv2.QRCodeDetector().detectAndDecode(image)

    if text:
        print(f"{path}: OK -> {text}")
    else:
        print(f"{path}: could not read a QR code")
        