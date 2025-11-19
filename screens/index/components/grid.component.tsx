"use client";

interface GridProps {
    layers: number[][];
}

export const Grid = ({ layers }: GridProps) => {
    return (
        <div className="relative aspect-[1.5] w-full">
            <div className="layer-transition absolute top-[-40px] left-[80px] grid h-full w-full grid-cols-3 gap-[10px]">
                {(layers[2] ?? []).map((col, ci) => (
                    <div
                        className="layer-item h-full w-full transition-colors"
                        style={{
                            backgroundColor: col
                                ? "rgb(231, 223, 249)"
                                : "white",
                            borderColor: col
                                ? "var(--selection-border)"
                                : "lightgray",
                        }}
                        key={ci}
                    ></div>
                ))}
            </div>

            <div className="layer-transition absolute top-[-20px] left-[40px] grid h-full w-full grid-cols-3 gap-[10px]">
                {(layers[1] ?? []).map((col, ci) => (
                    <div
                        className="layer-item h-full w-full transition-colors"
                        style={{
                            backgroundColor: col
                                ? "rgb(231, 223, 249)"
                                : "white",
                            borderColor: col
                                ? "var(--selection-border)"
                                : "lightgray",
                        }}
                        key={ci}
                    ></div>
                ))}
            </div>

            <div className="absolute top-0 left-0 grid h-full w-full grid-cols-3 gap-[10px]">
                {(layers[0] ?? []).map((col, ci) => (
                    <div
                        className="layer-item h-full w-full transition-colors"
                        style={{
                            backgroundColor: col
                                ? "rgb(231, 223, 249)"
                                : "white",
                            borderColor: col
                                ? "var(--selection-border)"
                                : "lightgray",
                        }}
                        key={ci}
                    ></div>
                ))}
            </div>
        </div>
    );
};
