import { Button, Toaster, toast } from '@driif/motiv/materia';

export function ToastDemo() {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignContent: 'flex-start',
        gap: '1rem',
        minHeight: '28rem',
      }}
    >
      <Button onClick={() => toast({ tone: 'success', title: 'Specimen logged' })}>Success</Button>
      <Button variant="outline" onClick={() => toast({ title: 'Survey sync started' })}>
        Info
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast({
            tone: 'error',
            title: 'Could not reach the station',
            description: 'Stays until dismissed.',
          })
        }
      >
        Persistent error
      </Button>
      <Button
        variant="ghost"
        onClick={() =>
          toast({
            title: 'Plate archived',
            action: {
              label: 'Undo',
              onClick: () => {
                toast({ tone: 'success', title: 'Plate restored' });
              },
            },
          })
        }
      >
        Archive plate
      </Button>
      <Toaster />
    </div>
  );
}
