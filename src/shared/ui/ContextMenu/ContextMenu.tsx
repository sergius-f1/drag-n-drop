import './ContextMenu.css';

interface ContextMenuProps {
  top: number;
  left: number;
  items: {
    id: string;
    label: string;
    onClick(): void;
  }[];
}

function ContextMenu({ top, left, items }: ContextMenuProps) {
  return (
    <div className="context-menu" style={{ top, left }}>
      <ul className="context-menu__list">
        {items.map(({ id, label, onClick }) => {
          return (
            <li key={id} className="context-menu__list-item">
              <button onClick={onClick} className="context-menu__button">
                {label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export { ContextMenu };
