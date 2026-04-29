import { useState } from 'react';
import Tab from '../../customComponent/Tab';
import AccordionOpen from '../../customComponent/AccordionOpen';
import Dialog, {
  CustomDialogTitle,
  CustomDialogContent,
  CustomDialogActions,
} from '../../customComponent/Dialog';
import Pagination from '../../customComponent/Pagination';
import Button from '../../customComponent/Button';
import { PageHeader, PageContent, DemoCard, Col } from '../DemoCard';

const TABS = ['Overview', 'Lab Results', 'Prescriptions', 'Notes'];

export default function LayoutPage() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [page, setPage] = useState(1);

  return (
    <>
      <PageHeader
        title="Layout"
        description="Tab navigation, collapsible Accordion, Dialog modal, and Pagination."
      />
      <PageContent>
        <DemoCard title="Tab — Navigation">
          <Col>
            <Tab tabs={TABS} activeTab={activeTab} onChange={setActiveTab} />
            <div className="p-4 bg-[#F9FAFB] rounded-lg border border-gray-100 text-[12px] text-[#627d98]">
              Active tab content: <strong>{activeTab}</strong>
            </div>
          </Col>
        </DemoCard>

        <DemoCard title="Accordion — Collapsible">
          <Col>
            <AccordionOpen title="Patient History" defaultOpen>
              <div className="p-2 text-[12px] text-[#627d98] space-y-1">
                <p>• Hypertension diagnosed 2019</p>
                <p>• No known drug allergies</p>
                <p>• Previous surgery: Appendectomy (2015)</p>
              </div>
            </AccordionOpen>
            <AccordionOpen title="Vitals" defaultOpen={false}>
              <div className="p-2 text-[12px] text-[#627d98] space-y-1">
                <p>• BP: 120/80 mmHg</p>
                <p>• Pulse: 72 bpm</p>
                <p>• Temperature: 98.6°F</p>
              </div>
            </AccordionOpen>
          </Col>
        </DemoCard>

        <DemoCard title="Dialog — Modal">
          <div className="flex gap-3 flex-wrap">
            <Button onClick={() => setDialogOpen(true)}>Open Info Dialog</Button>
            <Button variant="secondary" onClick={() => setConfirmOpen(true)}>Open Confirm Dialog</Button>
          </div>

          <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="max-w-md">
            <CustomDialogTitle>Patient Information</CustomDialogTitle>
            <CustomDialogContent>
              This is a standard dialog. It closes on Escape key or clicking the backdrop.
              Width and max-width are customizable via props.
            </CustomDialogContent>
            <CustomDialogActions>
              <Button onClick={() => setDialogOpen(false)}>Close</Button>
            </CustomDialogActions>
          </Dialog>

          <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)} maxWidth="max-w-sm" closeOnOutsideClick={false}>
            <CustomDialogTitle>Confirm Action</CustomDialogTitle>
            <CustomDialogContent>
              Are you sure you want to proceed? This action cannot be undone.
            </CustomDialogContent>
            <CustomDialogActions>
              <Button variant="secondary" onClick={() => setConfirmOpen(false)}>Cancel</Button>
              <Button onClick={() => setConfirmOpen(false)}>Confirm</Button>
            </CustomDialogActions>
          </Dialog>
        </DemoCard>

        <DemoCard title="Pagination">
          <Col>
            <Pagination
              totalItems={100}
              itemsPerPage={10}
              currentPage={page}
              onPageChange={setPage}
            />
            <p className="text-[10px] text-[#627d98]">Current page: <strong>{page}</strong> of 10</p>
            <div className="mt-1">
              <p className="text-[10px] text-[#627d98] mb-1">Large dataset (250 items, 25/page):</p>
              <Pagination
                totalItems={250}
                itemsPerPage={25}
                currentPage={1}
                onPageChange={() => {}}
              />
            </div>
          </Col>
        </DemoCard>
      </PageContent>
    </>
  );
}
