import clsx from 'clsx';

export interface AssetIconProps {
  name: string;
  size?: number | string;
  className?: string;
  tone?: 'blue' | 'orange' | 'navy' | 'cream';
}

/** Game-style pictogram from the supplied GUI asset pack, on a branded token. */
export function AssetIcon({
  name,
  size = 24,
  className,
  tone = 'blue',
}: AssetIconProps) {
  return (
    <span
      className={clsx('asset-icon', `asset-icon--${tone}`, className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img
        src={`/gui/icons/${name}.png`}
        alt=""
        width={typeof size === 'number' ? size : 32}
        height={typeof size === 'number' ? size : 32}
        draggable={false}
      />
    </span>
  );
}
