import urllib.request
from pathlib import Path

URL = (
    "https://raw.githubusercontent.com/"
    "andreewaziz/WLASL-Sign-Language-Recognetion/"
    "main/wlasl_class_list.txt"
)

output_path = Path(__file__).resolve().parent / "wlasl_class_list.txt"

with urllib.request.urlopen(URL) as response:
    content = response.read()

output_path.write_bytes(content)

print("Original WLASL class list downloaded successfully.")
print("File size:", len(content), "bytes")
print("Number of lines:", len(content.decode("utf-8").splitlines()))
