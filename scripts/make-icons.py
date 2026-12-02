"""Generate the six Tic-Tac-Toe mark assets specified in docs/ASSETS.md."""

from pathlib import Path

from PIL import Image, ImageDraw

SIZE = 128
BONE = "#f6efd9"
MARK_COLORS = {"x": "#3a2fd4", "o": "#c26a00"}
OUTPUT = Path(__file__).resolve().parents[1] / "public" / "icons"


def render_mark(kind):
    color = MARK_COLORS[kind]
    canvas = Image.new("RGB", (SIZE, SIZE), BONE)
    drawing = ImageDraw.Draw(canvas)

    if kind == "x":
        drawing.line(((34, 32), (94, 96)), fill=color, width=12)
        drawing.line(((94, 32), (34, 96)), fill=color, width=12)
    else:
        drawing.ellipse((32, 30, 96, 98), outline=color, width=12)

    return canvas


def write_still_gif(image, filename):
    image.save(
        OUTPUT / filename,
        loop=0,
        optimize=True,
    )


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)

    for kind in ("x", "o"):
        final = render_mark(kind)
        final.save(OUTPUT / f"{kind}.png", optimize=True)
        write_still_gif(final, f"{kind}.gif")
        write_still_gif(final, f"{kind}-win.gif")

    for path in OUTPUT.iterdir():
        if path.suffix == ".gif" and path.stat().st_size >= 80_000:
            raise SystemExit(f"{path.name} exceeds the 80KB icon limit")


if __name__ == "__main__":
    main()
