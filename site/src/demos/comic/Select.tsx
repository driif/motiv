import { Select } from '@driif/motiv/comic';
import { useState } from 'react';

const deliveries = [
  { value: 'weekly', label: 'Weekly issue', code: 'WK', hint: 'A fresh issue every Friday.' },
  { value: 'monthly', label: 'Monthly digest', hint: 'The best panels, once a month.' },
  { value: 'special', label: 'Special editions only', hint: 'Only the big crossovers.' },
];

export function SelectDemo() {
  const [delivery, setDelivery] = useState('weekly');
  return (
    <div style={{ display: 'grid', alignContent: 'start', width: '20rem', minHeight: '16rem' }}>
      <Select
        label="Delivery"
        options={deliveries}
        value={delivery}
        onChange={setDelivery}
        clearable
      />
    </div>
  );
}
