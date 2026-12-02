"""Generate the six Tic-Tac-Toe mark assets specified in docs/ASSETS.md."""

from pathlib import Path

from PIL import Image, ImageDraw

SIZE = 128
BONE = "#f6efd9"
MARK_COLORS = {"x": "#3a2fd4", "o": "#c26a00"}
OUTPUT = Path(__file__).resolve().parents[1] / "public" / "icons"


def interpolate(start, end, amount):
    return tuple(round(left + (right - left) * amount) for left, right in zip(start, end))


def render_mark(kind, progress=1.0, offset_y=0, angle=0):
    color = MARK_COLORS[kind]
    canvas = Image.new("RGB", (SIZE, SIZE), BONE)
    drawing = ImageDraw.Draw(canvas)
    shift = offset_y

    if kind == "x":
        paths = [
            ((34, 32 + shift), (94, 96 + shift)),
            ((94, 32 + shift), (34, 96 + shift)),
        ]
        for path_index, (start, end) in enumerate(paths):
            path_progress = min(max(progress * 2 - path_index, 0), 1)
            if path_progress:
                tip = interpolate(start, end, path_progress)
                drawing.line((start, tip), fill=color, width=12)
                radius = 6
                drawing.ellipse(
                    (tip[0] - radius, tip[1] - radius, tip[0] + radius, tip[1] + radius),
                    fill=color,
                )
    else:
        box = (32, 30 + shift, 96, 98 + shift)
        if progress:
            drawing.arc(box, -90, -90 + 360 * min(progress, 1), fill=color, width=12)

    if angle:
        canvas = canvas.rotate(angle, resample=Image.Resampling.BICUBIC, fillcolor=BONE)
    return canvas


def write_animation(kind, frames, durations, filename):
    frames[0].save(
        OUTPUT / filename,
        save_all=True,
        append_images=frames[1:],
        duration=durations,
        loop=0,
        disposal=2,
        optimize=True,
    )


def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)

    for kind in ("x", "o"):
        final = render_mark(kind)
        final.save(OUTPUT / f"{kind}.png", optimize=True)

        draw_frames = [render_mark(kind, progress) for progress in (0.25, 0.5, 0.75, 1.0)]
        bounce_frames = [
            render_mark(kind, offset_y=offset, angle=angle)
            for offset, angle in ((-5, -3), (2, 2), (-1, -1), (0, 0))
        ]
        frames = draw_frames + bounce_frames + [final]
        durations = [100, 100, 100, 100, 70, 70, 70, 70, 2600]
        write_animation(kind, frames, durations, f"{kind}.gif")

        win_frames = [
            render_mark(kind, offset_y=offset, angle=angle)
            for offset, angle in ((0, 0), (-8, -8), (2, 7), (-5, -4), (0, 0))
        ]
        write_animation(kind, win_frames, [90, 100, 100, 100, 2600], f"{kind}-win.gif")

    for path in OUTPUT.iterdir():
        if path.suffix == ".gif" and path.stat().st_size >= 80_000:
            raise SystemExit(f"{path.name} exceeds the 80KB icon limit")


if __name__ == "__main__":
    main()
