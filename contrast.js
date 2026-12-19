// WCAG relative luminance of an opaque sRGB hex color.
function relativeLuminance(hex) {
  const linear = [1, 3, 5].map((index) => {
    const value = parseInt(hex.slice(index, index + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function readableInk(hex) {
  const background = relativeLuminance(hex);
  const contrast = (foreground) =>
    (Math.max(background, foreground) + 0.05) / (Math.min(background, foreground) + 0.05);

  // Keep the original navy style whenever it meets the small-text contrast target.
  const navy = "#152238";
  if (contrast(relativeLuminance(navy)) >= 4.5) return navy;

  // At least one of black and white always reaches 4.5:1 on an opaque color.
  return contrast(0) >= contrast(1) ? "#000000" : "#FFFFFF";
}
