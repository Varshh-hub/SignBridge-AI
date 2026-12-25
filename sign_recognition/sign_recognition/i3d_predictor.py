import urllib.request
from pathlib import Path

URL = (
    "https://raw.githubusercontent.com/"
    "andreewaziz/WLASL-Sign-Language-Recognetion/"
    "main/i3d_predictor.py"
)

output_path = Path(__file__).resolve().parent / "i3d_predictor.py"

with urllib.request.urlopen(URL) as response:
    content = response.read()

output_path.write_bytes(content)

print("Original i3d_predictor.py downloaded successfully.")
