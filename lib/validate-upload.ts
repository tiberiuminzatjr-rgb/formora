const contentTypes: Record<string, string> = {
    pdf: "application/pdf",
    zip: "application/zip",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    heic: "image/heic",
    stl: "application/octet-stream",
    step: "application/octet-stream",
    stp: "application/octet-stream",
    obj: "application/octet-stream",
};

export async function validateUpload(
    file: File,
    maxBytes = 3 * 1024 * 1024
): Promise<string | null> {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

    if (!Object.hasOwn(contentTypes, ext)) return null;
    if (file.size === 0 || file.size > maxBytes) return null;

    const b = Buffer.from(await file.arrayBuffer());
    const ascii = (start: number, end: number) =>
        b.subarray(start, end).toString("ascii");

    let valid = false;

    switch (ext) {
        case "pdf":
            valid = b.length >= 12 &&
                ascii(0, 5) === "%PDF-" &&
                b.subarray(-1024).toString("ascii")
                    .trimEnd().endsWith("%%EOF");
            break;

        case "zip":
            valid = b.length >= 22 &&
                b.readUInt32LE(0) === 0x04034b50 &&
                b.lastIndexOf(
                    Buffer.from([0x50, 0x4b, 0x05, 0x06])
                ) >= 0;
            break;

        case "jpg":
        case "jpeg":
            valid = b.length >= 4 &&
                b[0] === 0xff &&
                b[1] === 0xd8 &&
                b[2] === 0xff &&
                b[b.length - 2] === 0xff &&
                b[b.length - 1] === 0xd9;
            break;

        case "png":
            valid = b.length >= 33 &&
                b.subarray(0, 8).equals(
                    Buffer.from([137,80,78,71,13,10,26,10])
                ) &&
                ascii(12, 16) === "IHDR";
            break;

        case "webp":
            valid = b.length >= 20 &&
                ascii(0, 4) === "RIFF" &&
                ascii(8, 12) === "WEBP" &&
                b.readUInt32LE(4) + 8 === b.length &&
                ["VP8 ", "VP8L", "VP8X"].includes(ascii(12, 16));
            break;

        case "heic": {
            if (b.length < 16 || ascii(4, 8) !== "ftyp") break;

            const boxSize = b.readUInt32BE(0);
            if (boxSize < 16 || boxSize > b.length) break;

            const brands = [ascii(8, 12)];

            for (let i = 16; i + 4 <= boxSize; i += 4) {
                brands.push(ascii(i, i + 4));
            }

            valid = brands.some(brand =>
                ["heic", "heix", "hevc", "hevx"].includes(brand)
            );
            break;
        }

        case "stl": {
            if (b.length >= 84) {
                const triangles = b.readUInt32LE(80);
                valid = triangles > 0 &&
                    84 + triangles * 50 === b.length;
            }

            if (!valid && !b.includes(0)) {
                const text = b.toString("utf8").trim();
                valid = /^solid\b/i.test(text) &&
                    /\bfacet\s+normal\b/i.test(text) &&
                    /\bvertex\s+/i.test(text) &&
                    /\bendfacet\b/i.test(text) &&
                    /\bendsolid\b[^\r\n]*$/i.test(text);
            }
            break;
        }

        case "step":
        case "stp": {
            if (b.includes(0)) break;
            const text = b.toString("utf8").trim();
            valid = /^ISO-10303-21;/i.test(text) &&
                /\bHEADER\s*;/i.test(text) &&
                /\bDATA\s*;/i.test(text) &&
                /END-ISO-10303-21;\s*$/i.test(text);
            break;
        }

        case "obj": {
            if (b.includes(0)) break;
            const text = b.toString("utf8");
            valid = /^\s*v\s+[-+.\d]/m.test(text) &&
                /^\s*(f|l|p)\s+\S+/m.test(text) &&
                !text.includes("\uFFFD");
            break;
        }
    }

    return valid ? contentTypes[ext] : null;
}
