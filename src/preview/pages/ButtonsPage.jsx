import Button from '../../customComponent/Button';
import IconButton from '../../customComponent/IconButton';
import Icon from '../../customComponent/Icon';
import { PageHeader, PageContent, DemoCard, Row } from '../DemoCard';

export default function ButtonsPage() {
  return (
    <>
      <PageHeader
        title="Button"
        description="Six variants (primary · secondary · tertiary · destructive · ghost · link), three sizes, plus the dedicated IconButton for square 42×42 icon-only CTAs."
      />
      <PageContent>
        <DemoCard title="Variants">
          <Row>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="tertiary">Tertiary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </Row>
        </DemoCard>

        <DemoCard title="Disabled States">
          <Row>
            <Button variant="primary" disabled>Primary</Button>
            <Button variant="secondary" disabled>Secondary</Button>
            <Button variant="tertiary" disabled>Tertiary</Button>
            <Button variant="destructive" disabled>Destructive</Button>
            <Button variant="ghost" disabled>Ghost</Button>
            <Button variant="link" disabled>Link</Button>
          </Row>
        </DemoCard>

        <DemoCard title="Sizes — TP CTA spec (sm 36 · md 42 · lg 48)">
          <Row>
            <Button size="sm">Small</Button>
            <Button size="md">Medium (default)</Button>
            <Button size="lg">Large</Button>
          </Row>
          <div className="h-3" />
          <Row>
            <Button size="sm" variant="secondary">Small</Button>
            <Button size="md" variant="secondary">Medium</Button>
            <Button size="lg" variant="secondary">Large</Button>
          </Row>
        </DemoCard>

        <DemoCard title="With icons (left / right)">
          <Row>
            <Button iconLeft={<Icon name="plus" size={16} color="currentColor" />}>
              Add Patient
            </Button>
            <Button variant="secondary" iconRight={<Icon name="chevron-right" size={14} color="currentColor" />}>
              Continue
            </Button>
            <Button variant="destructive" iconLeft={<Icon name="trash" size={16} color="currentColor" />}>
              Delete
            </Button>
            <Button variant="ghost" iconLeft={<Icon name="edit" size={16} color="currentColor" />}>
              Edit
            </Button>
          </Row>
        </DemoCard>

        <DemoCard title="IconButton — 42×42 toolbar shell (gray neutral background)">
          <Row>
            <IconButton icon="bell" badge={3} />
            <IconButton icon="settings" />
            <IconButton icon="search" />
            <IconButton icon="plus" variant="primary" />
            <IconButton icon="trash" variant="outline" />
            <IconButton icon="edit" variant="ghost" />
            <IconButton icon="settings" disabled />
          </Row>
        </DemoCard>

        <DemoCard title="Side by Side — All States">
          <div className="grid grid-cols-2 gap-4 max-w-sm">
            <Button>Save</Button>
            <Button variant="secondary">Cancel</Button>
            <Button disabled>Save</Button>
            <Button variant="secondary" disabled>Cancel</Button>
          </div>
        </DemoCard>
      </PageContent>
    </>
  );
}
