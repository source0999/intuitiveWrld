import type { BirthData } from '../../lib/archetype/birthData'
import AccuracyDisclaimer from './AccuracyDisclaimer'
import BirthDateInput from './BirthDateInput'
import BirthPlaceInput from './BirthPlaceInput'

type BirthDataFormProps = {
  birthData: BirthData
  onChange: (birthData: BirthData) => void
}

function BirthDataForm({ birthData, onChange }: BirthDataFormProps) {
  const updateField = (field: keyof BirthData, value: string) => {
    onChange({ ...birthData, [field]: value })
  }

  return (
    <form className="birth-form" aria-label="Birth data">
      <div className="section-heading">
        <p className="eyebrow">Shared Input</p>
        <h2>Birth Data</h2>
      </div>
      <AccuracyDisclaimer system="shared-input" hasBirthTime={Boolean(birthData.time)} />
      <label>
        Name
        <input
          value={birthData.name}
          onChange={(event) => updateField('name', event.target.value)}
          onInput={(event) => updateField('name', event.currentTarget.value)}
          placeholder="Your name"
        />
      </label>
      <label>
        Birth date
        <BirthDateInput
          value={birthData.date}
          onChange={(value) => updateField('date', value)}
        />
      </label>
      <label>
        Birth time
        <input
          type="time"
          value={birthData.time}
          onChange={(event) => updateField('time', event.target.value)}
          onInput={(event) => updateField('time', event.currentTarget.value)}
        />
      </label>
      <label>
        Birth place
        <BirthPlaceInput
          value={birthData.place}
          placeDetails={birthData.placeDetails}
          onChange={(value, placeDetails) => onChange({ ...birthData, place: value, placeDetails })}
        />
      </label>
    </form>
  )
}

export default BirthDataForm
