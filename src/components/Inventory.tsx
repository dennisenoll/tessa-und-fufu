import { ITEMS } from '../gameData';
import { ItemIcon } from '../sprite/ItemIcon';
import { useAssetStatus, getAssetUrl } from '../scene/AssetManifest';
import { parkplatzAssets } from '../levels/parkplatz/assets';

interface Props {
  inventory: string[];
  onItemClick: (id: string) => void;
  onItemHover: (id: string | null) => void;
  selected: string | null;
  pendingPrimary: string | null;
}

export function Inventory({
  inventory,
  onItemClick,
  onItemHover,
  selected,
  pendingPrimary,
}: Props) {
  const status = useAssetStatus(parkplatzAssets);
  const slots = 8;
  const filler: (string | null)[] = new Array(Math.max(0, slots - inventory.length)).fill(null);
  const display: (string | null)[] = [...inventory, ...filler].slice(0, slots);

  return (
    <div className="inventory">
      {display.map((id, idx) => {
        if (!id) {
          return <div key={`empty-${idx}`} className="inv-slot empty" />;
        }
        const item = ITEMS[id];
        if (!item) return <div key={id} className="inv-slot empty" />;
        const isSelected = selected === id || pendingPrimary === id;
        const iconUrl = getAssetUrl(status, `item-${id}`);
        return (
          <button
            key={id}
            className={`inv-slot ${isSelected ? 'selected' : ''}`}
            onMouseEnter={() => onItemHover(id)}
            onMouseLeave={() => onItemHover(null)}
            onClick={() => onItemClick(id)}
            style={{ borderColor: item.color }}
            title={item.description}
          >
            <span className="inv-icon-wrap">
              <ItemIcon
                itemId={id}
                url={iconUrl}
                glyph={item.glyph}
                color={item.color}
                size={48}
              />
            </span>
            <span className="inv-name">{item.name}</span>
          </button>
        );
      })}
    </div>
  );
}
