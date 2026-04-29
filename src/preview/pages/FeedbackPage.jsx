import LoadingSpinner from '../../customComponent/LoadingSpinner';
import SkeletonLoader from '../../customComponent/SkeletonLoader';
import { PageHeader, PageContent, DemoCard, Row, Col } from '../DemoCard';

export default function FeedbackPage() {
  return (
    <>
      <PageHeader
        title="Feedback"
        description="LoadingSpinner and SkeletonLoader for communicating async states."
      />
      <PageContent>
        <DemoCard title="LoadingSpinner — Sizes">
          <Row>
            {['xs', 'sm', 'md', 'lg', 'xl'].map(size => (
              <div key={size} className="flex flex-col items-center gap-2">
                <LoadingSpinner size={size} />
                <span className="text-[10px] text-[#627d98]">{size}</span>
              </div>
            ))}
          </Row>
        </DemoCard>

        <DemoCard title="LoadingSpinner — Colors">
          <Row>
            {['primary', 'red', 'green', 'gray', 'purple', 'yellow'].map(color => (
              <div key={color} className="flex flex-col items-center gap-2">
                <LoadingSpinner color={color} />
                <span className="text-[10px] text-[#627d98]">{color}</span>
              </div>
            ))}
          </Row>
        </DemoCard>

        <DemoCard title="LoadingSpinner — Thickness & Speed">
          <Row>
            <div className="flex flex-col items-center gap-2">
              <LoadingSpinner thickness="1" />
              <span className="text-[10px] text-[#627d98]">Thin (1px)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <LoadingSpinner thickness="3" />
              <span className="text-[10px] text-[#627d98]">Default (3px)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <LoadingSpinner thickness="6" />
              <span className="text-[10px] text-[#627d98]">Thick (6px)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <LoadingSpinner speed="2s" />
              <span className="text-[10px] text-[#627d98]">Slow (2s)</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <LoadingSpinner speed="0.4s" />
              <span className="text-[10px] text-[#627d98]">Fast (0.4s)</span>
            </div>
          </Row>
        </DemoCard>

        <DemoCard title="SkeletonLoader — Form (2 rows, 3 cols)">
          <SkeletonLoader rows={2} columns={3} />
        </DemoCard>

        <DemoCard title="SkeletonLoader — Grid (4 rows, 4 cols)">
          <SkeletonLoader rows={4} columns={4} />
        </DemoCard>

        <DemoCard title="SkeletonLoader — Single column list">
          <SkeletonLoader rows={5} columns={1} />
        </DemoCard>
      </PageContent>
    </>
  );
}
