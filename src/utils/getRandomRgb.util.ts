export function getRandomRgb(): [number, number, number] {
    const r = Math.floor(Math.random() * 200);
    const g = Math.floor(Math.random() * 200);
    const b = Math.floor(Math.random() * 200);

    return [r, g, b];
}