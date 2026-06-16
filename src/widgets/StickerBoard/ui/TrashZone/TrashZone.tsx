import type { Ref } from 'react';

import './TrashZone.css';

interface TrashZoneProps {
  ref: Ref<HTMLDivElement>;
  active: boolean;
}

function TrashZone({ ref, active }: TrashZoneProps) {
  return (
    <section
      ref={ref}
      className={`trash-zone ${active ? 'trash-zone_active' : ''}`}
    >
      <span className="trash-zone__text">Drag the sticker here to delete.</span>
    </section>
  );
}

export { TrashZone };
