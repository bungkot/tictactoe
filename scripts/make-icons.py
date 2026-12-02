"""Generate Tic-Tac-Toe mark assets specified in docs/ASSETS.md."""

from pathlib import Path

from PIL import Image, ImageDraw

SIZE = 128
BONE = "#f6efd9"
MARK_COLORS = {
    "x": "#3a2fd4",
    "bot": "#3a2fd4",
    "o": "#c26a00",
    "human": "#c26a00",
}
OUTPUT = Path(__file__).resolve().parents[1] / "public" / "icons"


def bezier_points(start, first_control, second_control, end, steps=24):
    points = []
    for step in range(steps + 1):
        t = step / steps
        inverse = 1 - t
        points.append(
            (
                round(
                    inverse**3 * start[0]
                    + 3 * inverse**2 * t * first_control[0]
                    + 3 * inverse * t**2 * second_control[0]
                    + t**3 * end[0]
                ),
                round(
                    inverse**3 * start[1]
                    + 3 * inverse**2 * t * first_control[1]
                    + 3 * inverse * t**2 * second_control[1]
                    + t**3 * end[1]
                ),
            )
        )
    return points


def render_mark(kind):
    color = MARK_COLORS[kind]
    canvas = Image.new("RGB", (SIZE, SIZE), BONE)
    drawing = ImageDraw.Draw(canvas)

    if kind == "x":
        drawing.line(((34, 32), (94, 96)), fill=color, width=12)
        drawing.line(((94, 32), (34, 96)), fill=color, width=12)
    elif kind == "o":
        drawing.ellipse((32, 30, 96, 98), outline=color, width=12)
    elif kind == "bot":
        drawing.line(((64, 18), (64, 30)), fill=color, width=7)
        drawing.ellipse((57, 12, 71, 26), fill=color)
        drawing.rounded_rectangle((24, 31, 104, 96), radius=17, outline=color, width=9)
        drawing.rounded_rectangle((39, 49, 53, 63), radius=6, fill=color)
        drawing.rounded_rectangle((75, 49, 89, 63), radius=6, fill=color)
        drawing.line(((45, 80), (83, 80)), fill=color, width=7)
        drawing.line(((17, 53), (24, 53)), fill=color, width=7)
        drawing.line(((104, 53), (111, 53)), fill=color, width=7)
    elif kind == "human":
        drawing.ellipse((45, 14, 83, 52), outline=color, width=9)
        drawing.line(((53, 49), (53, 65)), fill=color, width=9)
        drawing.line(((75, 49), (75, 65)), fill=color, width=9)
        drawing.line(
            bezier_points((22, 106), (22, 83), (34, 67), (54, 66)),
            fill=color,
            width=9,
        )
        drawing.line(((54, 66), (64, 72), (74, 66)), fill=color, width=8, joint="curve")
        drawing.line(
            bezier_points((74, 66), (94, 67), (106, 83), (106, 106)),
            fill=color,
            width=9,
        )
        drawing.line(((22, 106), (106, 106)), fill=color, width=9)

    return canvas


def write_still_gif(image, filename):
    image.save(
        OUTPUT / filename,
        save_all=True,
        append_images=[image.copy()],
        duration=[1000, 1000],
        loop=0,
        disposal=2,
        optimize=True,
    )


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)

    for kind in ("x", "o", "bot", "human"):
        final = render_mark(kind)
        final.save(OUTPUT / f"{kind}.png", optimize=True)
        write_still_gif(final, f"{kind}.gif")
        write_still_gif(final, f"{kind}-win.gif")

    for path in OUTPUT.iterdir():
        if path.suffix == ".gif" and path.stat().st_size >= 80_000:
            raise SystemExit(f"{path.name} exceeds the 80KB icon limit")


if __name__ == "__main__":
    main()
