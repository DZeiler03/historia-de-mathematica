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
          <SceneShape id={id} />
        </div>
      ))}
      <div className="vignette" />
      <div className="grain" />
    </div>
  );
}

function SceneShape({ id }: { id: SceneId }) {
  if (id === "cave") {
    return (
      <div className="scene scene-cave">
        <div className="cave-arch" />
        <span className="ochre ochre-a" />
        <span className="ochre ochre-b" />
        <span className="ochre ochre-c" />
      </div>
    );
  }
  if (id === "ziggurat") {
    return (
      <div className="scene scene-ziggurat">
        <div className="ziggurat" />
      </div>
    );
  }
  if (id === "nile") {
    return (
      <div className="scene scene-nile">
        <div className="pyramid pyramid-a" />
        <div className="pyramid pyramid-b" />
        <div className="dune" />
      </div>
    );
  }
  if (id === "columns") {
    return (
      <div className="scene scene-columns">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="column">
            <span className="capital" />
          </div>
        ))}
      </div>
    );
  }
  if (id === "pattern") {
    return (
      <div className="scene scene-pattern">
        <div className="star-wrap">
          <span className="star-sq" />
          <span className="star-sq tilted" />
          <span className="star-ring" />
        </div>
      </div>
    );
  }
  if (id === "dome") {
    return (
      <div className="scene scene-dome">
        <div className="dome" />
        <div className="roofline" />
      </div>
    );
  }
  if (id === "observatory") {
    return (
      <div className="scene scene-observatory">
        <div className="lens" />
        <div className="tube" />
        <span className="star s1" />
        <span className="star s2" />
        <span className="star s3" />
        <span className="star s4" />
      </div>
    );
  }
  if (id === "gears") {
    return (
      <div className="scene scene-gears">
        <div className="gear gear-lg" />
        <div className="gear gear-sm" />
      </div>
    );
  }
  return (
    <div className="scene scene-orbits">
      <span className="orbit o1" />
      <span className="orbit o2" />
      <span className="orbit o3" />
      <span className="orbit-dot" />
    </div>
  );
}
