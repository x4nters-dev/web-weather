export function toColorString(rgb: [number, number, number], opacity: number) {
    const [r, g, b] = rgb;
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}