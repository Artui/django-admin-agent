from __future__ import annotations

_CONTRAST = """(element) => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d", { colorSpace: "srgb", willReadFrequently: true });
  const layers = [getComputedStyle(element).color];
  for (let node = element; node; node = node.assignedSlot ?? node.parentNode ?? node.host) {
    if (node.nodeType === 1) {
      layers.unshift(getComputedStyle(node).backgroundColor);
    }
  }
  const luminance = (colours) => {
    context.fillStyle = "#fff";
    context.fillRect(0, 0, 1, 1);
    for (const colour of colours) {
      context.fillStyle = colour;
      context.fillRect(0, 0, 1, 1);
    }
    const [r, g, b] = [...context.getImageData(0, 0, 1, 1).data].map((value) => {
      const part = value / 255;
      return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [dark, light] = [luminance(layers), luminance(layers.slice(0, -1))].sort((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
}"""


def text_contrast(locator) -> float:  # noqa: ANN001
    """The contrast of an element's text with what is painted behind it, as drawn."""
    return locator.evaluate(_CONTRAST)
