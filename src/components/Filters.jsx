import { SlidersHorizontal, X } from 'lucide-react';

function SelectField({ id, label, value, onChange, options }) {
  return <label className="filter-field" htmlFor={id}><span>{label}</span><select id={id} value={value} onChange={(event) => onChange(event.target.value)}><option value="">Any {label.toLowerCase()}</option>{options.map((option) => {
    const optionValue = typeof option === 'string' ? option : option.value;
    return <option key={optionValue} value={optionValue}>{typeof option === 'string' ? option : option.label}</option>;
  })}</select></label>;
}

export default function Filters({ filters, setFilter, reset, activeCount, mobileOpen, onClose, items }) {
  const categories = [...new Set(items.flatMap((item) => item.category.split(', ')).filter((s) => s !== 'Not specified'))].sort();
  const currencies = [...new Set(items.map((item) => item.compensationCurrency).filter(Boolean))].sort();
  const periods = [...new Set(items.map((item) => item.compensationPeriod).filter(Boolean))].sort();
  const types = [...new Set(items.flatMap((item) => item.type.split(', ')).filter((s) => s !== 'Not specified'))].sort();
  return <aside className={`filters ${mobileOpen ? 'is-open' : ''}`} aria-label="Opportunity filters">
    <div className="filter-header"><div><SlidersHorizontal size={18} /><h2>Filters</h2>{activeCount > 0 && <span className="filter-count">{activeCount}</span>}</div><button type="button" className="text-button" onClick={reset}>Reset all</button><button type="button" className="icon-button close-filters" onClick={onClose} aria-label="Close filters"><X size={20} /></button></div>
    <div className="filter-section"><h3>Work mode</h3><div className="check-list">{['Remote', 'Hybrid', 'On-site'].map((mode) => <label key={mode}><input type="radio" name="mode" checked={filters.workMode === mode} onChange={() => setFilter('workMode', mode)} /><span>{mode}</span></label>)}<label><input type="radio" name="mode" checked={!filters.workMode} onChange={() => setFilter('workMode', '')} /><span>Any work mode</span></label></div></div>
    <div className="filter-section"><SelectField id="category" label="Category" value={filters.category} onChange={(value) => setFilter('category', value)} options={categories} /><label className="filter-field" htmlFor="location"><span>Eligibility location</span><input id="location" value={filters.location} onChange={(event) => setFilter('location', event.target.value)} placeholder="e.g. India or Anywhere" /></label><SelectField id="employment-type" label="Employment type" value={filters.type} onChange={(value) => setFilter('type', value)} options={types} /></div>
    <div className="filter-section"><SelectField id="availability" label="Availability" value={filters.status} onChange={(value) => setFilter('status', value)} options={[{ value: 'open', label: 'Open' }, { value: 'expired', label: 'Expired' }]} /></div>
    <div className="filter-section"><h3>Compensation</h3><p className="filter-hint">Select a currency and pay period before entering a range. Undisclosed amounts are excluded.</p><SelectField id="currency" label="Currency" value={filters.currency} onChange={(value) => setFilter('currency', value)} options={currencies} /><SelectField id="period" label="Pay period" value={filters.period} onChange={(value) => setFilter('period', value)} options={periods} /><div className="range-inputs"><label><span>Minimum</span><input type="number" min="0" disabled={!filters.currency || !filters.period} value={filters.minimumCompensation} onChange={(event) => setFilter('minimumCompensation', event.target.value)} placeholder="No minimum" /></label><label><span>Maximum</span><input type="number" min="0" disabled={!filters.currency || !filters.period} value={filters.maximumCompensation} onChange={(event) => setFilter('maximumCompensation', event.target.value)} placeholder="No maximum" /></label></div>{filters.minimumCompensation !== '' && filters.maximumCompensation !== '' && Number(filters.minimumCompensation) > Number(filters.maximumCompensation) && <p role="alert">Minimum compensation must not exceed maximum.</p>}<label className="checkbox-row"><input type="checkbox" checked={filters.paidOnly} onChange={(event) => setFilter('paidOnly', event.target.checked)} /><span>Only show disclosed paid opportunities</span></label></div>
  </aside>;
}
