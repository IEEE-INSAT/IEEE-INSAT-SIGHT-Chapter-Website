export function formatAndCopy(html: string) {
  const clipboardItem = new ClipboardItem({
    "text/html": new Blob([html], { type: "text/html" }),
  });

  navigator.clipboard.write([clipboardItem]);
}

export async function toDataUri(url: string): Promise<string> {
  const data = await fetch(url);
  const blob = await data.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (!reader.result || typeof reader.result === "string")
        resolve(reader.result || "");
      resolve(reader.result?.toString() || "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
