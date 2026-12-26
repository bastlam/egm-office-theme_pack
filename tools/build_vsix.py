"""Builds the theme pack's VSIX (a zip with an OPC manifest) that `code --install-extension` accepts."""
import json
import sys
import zipfile
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
CONTENT_TYPES = {".js": "application/javascript", ".json": "application/json", ".md": "text/markdown",
                 ".vsixmanifest": "text/xml"}


def build(destination=None):
    package = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
    files = {"package.json": (ROOT / "package.json").read_bytes(), "README.md": (ROOT / "README.md").read_bytes()}
    for theme in package["egmOffice"]["themes"]:
        for key in ("file", "vector"):  # the pixel room, and its vector version when it has one
            if key in theme:
                files[theme[key]] = (ROOT / theme[key]).read_bytes()
    destination = Path(destination or ROOT / "dist" / f"{package['name']}-{package['version']}.vsix")
    destination.parent.mkdir(parents=True, exist_ok=True)
    manifest = f"""<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011" xmlns:d="http://schemas.microsoft.com/developer/vsx-schema-design/2011">
  <Metadata>
    <Identity Language="en-US" Id="{escape(package['name'])}" Version="{escape(package['version'])}" Publisher="{escape(package['publisher'])}" />
    <DisplayName>{escape(package['displayName'])}</DisplayName>
    <Description xml:space="preserve">{escape(package['description'])}</Description>
    <Categories>Other</Categories>
    <Properties>
      <Property Id="Microsoft.VisualStudio.Code.Engine" Value="{escape(package['engines']['vscode'])}" />
      <Property Id="Microsoft.VisualStudio.Code.ExtensionDependencies" Value="" />
      <Property Id="Microsoft.VisualStudio.Code.ExtensionPack" Value="" />
      <Property Id="Microsoft.VisualStudio.Code.ExtensionKind" Value="workspace" />
    </Properties>
  </Metadata>
  <Installation>
    <InstallationTarget Id="Microsoft.VisualStudio.Code" />
  </Installation>
  <Dependencies />
  <Assets>
    <Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true" />
  </Assets>
</PackageManifest>
"""
    suffixes = sorted({Path(name).suffix for name in files} | {".vsixmanifest"})
    types = "".join(f'<Default Extension="{s}" ContentType="{CONTENT_TYPES[s]}" />' for s in suffixes)
    with zipfile.ZipFile(destination, "w", zipfile.ZIP_DEFLATED) as archive:
        archive.writestr("[Content_Types].xml", '<?xml version="1.0" encoding="utf-8"?>'
                         f'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">{types}</Types>')
        archive.writestr("extension.vsixmanifest", manifest)
        for name, data in sorted(files.items()):
            archive.writestr(f"extension/{name}", data)
    return destination


if __name__ == "__main__":
    print(build(sys.argv[1] if len(sys.argv) > 1 else None))
