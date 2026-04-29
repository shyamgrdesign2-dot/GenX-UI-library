import { useState } from 'react';
import DateInput from '../../customComponent/DateInput';
import TimePicker from '../../customComponent/Time';
import { PageHeader, PageContent, DemoCard } from '../DemoCard';

export default function DateTimePage() {
  const [singleDate, setSingleDate] = useState('');
  const [rangeDate, setRangeDate] = useState('');
  const [time, setTime] = useState('');

  return (
    <>
      <PageHeader
        title="Date & Time"
        description="DateInput with single/range modes, optional time picker, and standalone TimePicker."
      />
      <PageContent>
        <DemoCard title="DateInput — Single Mode">
          <div className="max-w-xs">
            <DateInput
              placeholder="Select a date"
              mode="single"
              onDateChange={val => setSingleDate(val)}
            />
            {singleDate && (
              <p className="text-[10px] text-[#627d98] mt-2">Selected: <strong>{singleDate}</strong></p>
            )}
          </div>
        </DemoCard>

        <DemoCard title="DateInput — Range Mode">
          <div className="max-w-xs">
            <DateInput
              placeholder="Select date range"
              mode="range"
              onDateChange={val => setRangeDate(JSON.stringify(val))}
            />
            {rangeDate && (
              <p className="text-[10px] text-[#627d98] mt-2">Range: <strong>{rangeDate}</strong></p>
            )}
          </div>
        </DemoCard>

        <DemoCard title="Time Picker">
          <div className="max-w-xs">
            <TimePicker onTimeChange={val => setTime(val)} />
            {time && (
              <p className="text-[10px] text-[#627d98] mt-2">Time: <strong>{time}</strong></p>
            )}
          </div>
        </DemoCard>
      </PageContent>
    </>
  );
}
