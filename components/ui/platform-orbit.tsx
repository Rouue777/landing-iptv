
import { streamingPlatforms } from "@/data/streaming-platforms";
import { PlatformNode } from "@/components/ui/platform-node";

export function PlatformOrbit() {
    return (
        <div className="absolute inset-0">
            {streamingPlatforms.map((platform, index) => {
                const angle =
                    (index / streamingPlatforms.length) * Math.PI * 2 - Math.PI / 2;

                const radius = 43;

                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);

                return (
                    <div
                        key={platform.id}
                        className="absolute"
                        style={{
                            left: `${x}%`,
                            top: `${y}%`,
                            transform: "translate(-50%, -50%)",
                        }}
                    >
                        <PlatformNode
                            name={platform.name}
                            initials={platform.initials}
                            index={index}
                        />
                    </div>
                );
            })}
        </div>
    );
}
