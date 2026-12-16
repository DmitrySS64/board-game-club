import type { FilterGroup } from '../model/filters'

export function FilterCheckboxes({ group }: { group: FilterGroup }) {
  const { key, title, values, compact, selected, toggle } = group
  return (
    <fieldset key={key} className="space-y-2.5">
      <legend className="mb-2.5 text-[15px] font-semibold">{title}</legend>
      <div
        className={compact ? 'grid max-h-40 grid-cols-3 gap-y-2.5 overflow-auto p-0.5' : 'space-y-2.5'}
      >
        {values.map(({ id, label }) => (
          <label
            key={id}
            className="flex cursor-pointer items-center gap-2 hover:text-blue-700 has-checked:font-semibold has-checked:text-blue-700"
          >
            <input
              type="checkbox"
              name={key}
              value={id}
              checked={selected.includes(id)}
              onChange={() => toggle(id)}
            />
            <span className="break-all">{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
