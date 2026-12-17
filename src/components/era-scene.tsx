import type { SceneId } from "@/data/timeline";

const scenes: SceneId[] = [
  "cave",
  "ziggurat",
  "nile",
  "columns",
  "pattern",
  "dome",
  "observatory",
  "gears",
  "orbits",
];

export function EraBackdrop({ scene }: { scene: SceneId }) {
  return (
    <div className="backdrop" aria-hidden="true">
      {scenes.map((id) => (
        <div key={id} className={id === scene ? "scene-layer is-on" : "scene-layer"}>
          <div className={`scene scene-photo scene-${id}`} />
        </div>
      ))}
      <div className="vignette" />
      <div className="grain" />
    </div>
  );
}
