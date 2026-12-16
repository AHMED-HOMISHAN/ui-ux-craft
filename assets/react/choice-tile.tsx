// One option among several, selected the same way everywhere (references/surfaces.md §4). A real radio or checkbox is
// inside, so arrows, Space, forms and screen readers work by themselves, and React Hook Form's register() fits.
//
//   <ChoiceTile name="time" value="am" label="Morning" detail="8 to 12" checked={…} onChange={…} />
import type { ComponentProps, ReactNode } from 'react';

export function ChoiceTile({ label, detail, icon, tile = false, type = 'radio', ...input }: ComponentProps<'input'> & {
  label: ReactNode;
  detail?: ReactNode;
  icon?: ReactNode;
  /** A tile in a grid instead of a row. */
  tile?: boolean;
}) {
  return (
    <label className={`choice press${tile ? '' : ' in-row'}`}>
      <input type={type} {...input} />
      {icon}
      <span className={tile ? undefined : 'grow'}>
        <span className="name">{label}</span>
        {detail && <span className="detail">{detail}</span>}
      </span>
    </label>
  );
}
