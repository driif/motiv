import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useState } from 'react';
import { ThemePair } from '../../../.storybook/ThemePair';
import { withMateria } from '../../../.storybook/withMateria';
import { OtpInput } from './OtpInput';

function Demo() {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  return (
    <OtpInput
      value={code}
      onChange={(next) => {
        setCode(next);
        setStatus('idle');
      }}
      onComplete={(full) => setStatus(full === '123456' ? 'success' : 'error')}
      status={status}
      label="Enter the code we sent (try 123456)"
    />
  );
}

const meta = {
  title: 'Materia/OtpInput',
  component: OtpInput,
  decorators: [withMateria],
  args: { value: '', onChange: () => {}, label: 'Code' },
  render: () => <Demo />,
} satisfies Meta<typeof OtpInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Success: Story = {
  args: { value: '123456', status: 'success' },
  render: (args) => <OtpInput {...args} />,
};

export const Failed: Story = {
  args: { value: '654321', status: 'error' },
  render: (args) => <OtpInput {...args} />,
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => <OtpInput {...args} />,
};

export const Themes: Story = { render: () => <ThemePair>{() => <Demo />}</ThemePair> };

export const States: Story = {
  render: () => (
    <ThemePair>
      {() => (
        <>
          <OtpInput value="12" onChange={() => {}} label="Filling" />
          <OtpInput value="123456" onChange={() => {}} label="Verified" status="success" />
          <OtpInput value="654321" onChange={() => {}} label="Rejected" status="error" />
          <OtpInput value="" onChange={() => {}} label="Disabled" disabled />
        </>
      )}
    </ThemePair>
  ),
};

export const TokenOverride: Story = {
  render: () => (
    <div
      style={
        {
          '--motiv-text-field-bg': '#eff6ff',
          '--motiv-text-field-border-color': '#93c5fd',
          '--motiv-text-field-color': '#1e3a8a',
          '--motiv-text-field-radius': '0.25rem',
          '--motiv-text-field-accent': '#2563eb',
        } as CSSProperties
      }
    >
      <OtpInput value="123" onChange={() => {}} label="Re-themed" />
    </div>
  ),
};
