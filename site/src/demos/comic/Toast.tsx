import { Button, Toaster, toast } from '@driif/motiv/comic';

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
      <Button onClick={() => toast({ tone: 'success', title: 'Changes saved' })}>Success</Button>
      <Button variant="outline" onClick={() => toast({ title: 'New issue out Friday' })}>
        Info
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast({ tone: 'error', title: 'Could not save', description: 'Stays until dismissed.' })
        }
      >
        Persistent error
      </Button>
      <Button
        variant="ghost"
        onClick={() =>
          toast({
            title: 'Panel removed',
            action: {
              label: 'Undo',
              onClick: () => {
                toast({ tone: 'success', title: 'Panel restored' });
              },
            },
          })
        }
      >
        Remove panel
      </Button>
      <Toaster />
    </div>
  );
}
