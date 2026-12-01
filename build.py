import base64, pathlib

base = pathlib.Path(__file__).resolve().parent


def data_uri(name):
    raw = (base / "art" / name).read_bytes()
    return "data:image/png;base64," + base64.b64encode(raw).decode("ascii")


faces = {
    "/*__FACE_HEAD__*/": data_uri("face-head.png"),
    "/*__FACE_WORK__*/": data_uri("face-work.png"),
    "/*__FACE_DIVE__*/": data_uri("orca-dive.png"),
}

# utf-8-sig drops a stray BOM left by an editor round-trip
template = (base / "client.template.js").read_text(encoding="utf-8-sig")
out = template
for placeholder, uri in faces.items():
    if placeholder not in out:
        raise SystemExit(f"placeholder {placeholder} missing from the template")
    out = out.replace(placeholder, "'" + uri + "'")
for placeholder in faces:
    if placeholder in out:
        raise SystemExit("placeholder not replaced")

# Keep the emitted bundle pure ASCII: the loader serves it over HTTP, but a
# charset-less file:// harness would otherwise decode accents as cp1252.
escaped = "".join(
    ch if ord(ch) < 128 else "\\u%04x" % ord(ch)
    for ch in out
)
if "\\u000a" in escaped:
    raise SystemExit("newline escaping bug")

(base / "client.js").write_text(escaped, encoding="ascii")
print("client.js", len(escaped), "bytes (images", sum(len(u) for u in faces.values()), "bytes)")
