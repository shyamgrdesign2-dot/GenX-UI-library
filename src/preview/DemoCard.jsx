export function PageHeader({ title, description }) {
  return (
    <div className="px-8 pt-8 pb-2">
      <h1 className="font-mulish text-[24px] font-[600] leading-[32px] tracking-[-0.01em] text-tpSlate900">{title}</h1>
      {description && (
        <p className="font-inter text-[13px] leading-[18px] text-tpSlate600 mt-1.5">{description}</p>
      )}
    </div>
  );
}

export function PageContent({ children }) {
  return (
    <div className="px-8 pb-10 pt-4 grid gap-5">
      {children}
    </div>
  );
}

export function DemoCard({ title, children }) {
  return (
    <div className="bg-white rounded-[12px] border border-tpSlate200 shadow-tpXs overflow-hidden">
      <div className="px-5 py-3 border-b border-tpSlate100 bg-tpSlate50 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
        <h3 className="font-inter text-[11px] font-[700] text-tpSlate600 uppercase tracking-widest">
          {title}
        </h3>
      </div>
      <div className="p-6 font-inter">
        {children}
      </div>
    </div>
  );
}

export function Row({ children }) {
  return (
    <div className="flex items-center gap-4 flex-wrap">
      {children}
    </div>
  );
}

export function Col({ children }) {
  return (
    <div className="flex flex-col gap-3">
      {children}
    </div>
  );
}
