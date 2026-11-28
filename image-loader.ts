export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (src === "/abhijat-azad.jpg") {
    return width <= 480 ? "/portrait-480.jpg" : width <= 768 ? "/portrait-768.jpg" : src;
  }
  const image = new URL(src);
  image.searchParams.set("width", String(Math.min(width, 1200)));
  image.searchParams.set("height", String(Math.round(Math.min(width, 1200) * 9 / 16)));
  image.searchParams.set("resizemode", "75");
  return image.href;
}
