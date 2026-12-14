import { RadioGroup } from '@driif/motiv/materia';
import { useState } from 'react';

const options = [
  { value: 'visual', label: 'Visual' },
  { value: 'photographic', label: 'Photographic' },
  { value: 'spectral', label: 'Spectral' },
];

export function RadioDemo() {
  const [survey, setSurvey] = useState('photographic');
  return (
    <RadioGroup
      name="survey"
      legend="Survey method"
      options={options}
      value={survey}
      onChange={setSurvey}
    />
  );
}
