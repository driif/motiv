import { MultiSelect } from '@driif/motiv/comic';
import { useState } from 'react';

const options = [
  { value: 'action', label: 'Action', hint: 'Chases, punches, explosions' },
  { value: 'mystery', label: 'Mystery', hint: 'Clues in every panel' },
  { value: 'sci-fi', label: 'Sci-fi' },
  { value: 'comedy', label: 'Comedy' },
  { value: 'horror', label: 'Horror' },
  { value: 'romance', label: 'Romance' },
  { value: 'western', label: 'Western' },
];

export function MultiSelectDemo() {
  const [genres, setGenres] = useState(['action', 'mystery']);
  return (
    <div style={{ width: '100%', maxWidth: '24rem', minHeight: '28rem' }}>
      <MultiSelect
        label="Favourite genres"
        options={options}
        value={genres}
        onChange={setGenres}
        name="genres"
      />
    </div>
  );
}
