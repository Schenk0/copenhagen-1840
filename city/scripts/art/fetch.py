"""Populate a working directory for the optional Blender rebuild."""
import hashlib
import json
import pathlib
import sys
import urllib.request

here = pathlib.Path(__file__).parent
stock = json.loads((here / "props.json").read_text())


def fetch(url, dest, checksum=None):
    if not dest.exists():
        dest.parent.mkdir(parents=True, exist_ok=True)
        request = urllib.request.Request(url, headers={"User-Agent": "Kobenhavn1840/1.0 (local Copenhagen reconstruction)"})
        with urllib.request.urlopen(request, timeout=90) as response:
            data = response.read()
        if checksum and hashlib.md5(data).hexdigest() != checksum:
            raise ValueError(f"Download did not match Poly Haven manifest for {url}")
        dest.write_bytes(data)
    return dest


def main():
    folder = pathlib.Path(sys.argv[1])
    for model, *_ in stock.values():
        manifest = fetch("https://api.polyhaven.com/files/" + model, folder / model / "files.json")
        entry = json.loads(manifest.read_bytes())["gltf"]["1k"]["gltf"]
        dest = folder / model / "1k"
        fetch(entry["url"], dest / (model + "_1k.gltf"), entry["md5"])
        for path, child in entry["include"].items():
            fetch(child["url"], dest / path, child["md5"])


if __name__ == "__main__":
    main()
