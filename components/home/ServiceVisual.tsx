import { Check, CodeXml, Container, FlaskConical, Rocket } from 'lucide-react';

const STEPS = [
  { icon: CodeXml, name: 'build' },
  { icon: FlaskConical, name: 'test' },
  { icon: Container, name: 'image' },
  { icon: Rocket, name: 'deploy' },
];
const CALLS = [['POST', '/auth/login'], ['GET', '/projects'], ['GET', '/users/me'], ['PATCH', '/orders/:id'], ['POST', '/webhooks']];
const NODES = [['Question', 34, 90], ['Documents', 160, 34], ['Vectors', 160, 146], ['Agent', 286, 90]] as const;
const LINKS = ['M62 90 C 100 90, 92 34, 118 34', 'M62 90 C 100 90, 92 146, 124 146', 'M202 34 C 240 34, 226 90, 256 90', 'M196 146 C 236 146, 226 90, 256 90'];

/** A small drawn scene for each service. They are decoration, so screen readers skip them. */
export function ServiceVisual({ index }: { index: number }) {
  return (
    <div className={`vz vz-${index + 1}`} aria-hidden="true">
      {index === 0 && (
        <div className="vz-window">
          <div className="vz-bar"><i /><i /><i /></div>
          <div className="vz-page"><b /><em /><em /><span /><u /><u /><u /></div>
        </div>
      )}
      {index === 1 && (
        <div className="vz-pipe">
          {STEPS.map(({ icon: Icon, name }, i) => (
            <div key={name} className="vz-step" style={{ '--i': i } as React.CSSProperties}>
              <span><Icon size={22} /><Check size={22} strokeWidth={3} /></span>
              <small>{name}</small>
            </div>
          ))}
          <i className="vz-run" />
        </div>
      )}
      {index === 2 && (
        <div className="vz-log">
          <div>
            {[...CALLS, ...CALLS].map(([verb, path], i) => (
              <p key={i}><b>{verb}</b> {path} <span>200 OK</span></p>
            ))}
          </div>
        </div>
      )}
      {index === 3 && (
        <div className="vz-db">
          {[0, 1, 2].map((disk) => <span key={disk} className="vz-disk" style={{ '--i': disk } as React.CSSProperties} />)}
          <div className="vz-rows">{[92, 70, 84, 58].map((width, i) => <i key={width} style={{ width: `${width}%`, '--i': i } as React.CSSProperties} />)}</div>
        </div>
      )}
      {index === 4 && (
        <svg className="vz-graph" viewBox="0 0 320 180">
          {LINKS.map((path) => <path key={path} d={path} />)}
          {LINKS.map((path, i) => <path key={`${path}-live`} className="is-live" d={path} pathLength={1} style={{ '--i': i } as React.CSSProperties} />)}
          {NODES.map(([name, x, y], i) => (
            <g key={name} style={{ '--i': i } as React.CSSProperties}>
              <rect x={x - 42} y={y - 17} width="84" height="34" rx="17" />
              <text x={x} y={y + 4}>{name}</text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
