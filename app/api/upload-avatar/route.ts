const MAX_BYTES = 2 * 1024 * 1024;

// The imgBB key stays on the server, so it never reaches the browser.
export async function POST(request: Request) {
  const key = process.env.IMGBB_API_KEY;
  if (!key) return Response.json({ message: "Image upload is not configured" }, { status: 500 });

  const form = await request.formData();
  const file = form.get("image");
  if (!(file instanceof File) || !file.type.startsWith("image/")) {
    return Response.json({ message: "Please choose an image file" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return Response.json({ message: "The image must be under 2 MB" }, { status: 400 });
  }

  const body = new FormData();
  body.set("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.data?.url) {
    return Response.json({ message: "Could not upload the image" }, { status: 502 });
  }
  return Response.json({ url: data.data.url as string });
}
