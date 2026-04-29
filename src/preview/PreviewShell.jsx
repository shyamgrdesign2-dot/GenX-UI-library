import { Outlet, NavLink } from 'react-router-dom';

const NAV = [
  {
    group: 'Foundation',
    items: [
      { to: '/foundation', label: 'Typography · Colours · Icons · Constraints' },
    ],
  },
  {
    group: 'Form',
    items: [
      { to: '/buttons', label: 'Button · IconButton' },
      { to: '/inputs', label: 'Text Inputs' },
      { to: '/datetime', label: 'Date & Time' },
      { to: '/selectors', label: 'Selectors' },
      { to: '/form-controls', label: 'Form Controls' },
    ],
  },
  {
    group: 'Primitives',
    items: [
      { to: '/primitives', label: 'Switch · Tag · Alert · TextArea' },
    ],
  },
  {
    group: 'Layout',
    items: [
      { to: '/layout', label: 'Tab · Accordion · Dialog · Pagination' },
    ],
  },
  {
    group: 'Data',
    items: [
      { to: '/tables', label: 'Table · SelectableTable' },
    ],
  },
  {
    group: 'Feedback',
    items: [
      { to: '/feedback', label: 'Spinner · Skeleton' },
    ],
  },
];

export default function PreviewShell() {
  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: 'var(--font-inter)' }}>
      <aside
        className="w-60 flex-shrink-0 flex flex-col overflow-y-auto"
        style={{ background: '#171725' }}
      >
        <div className="px-5 py-5 border-b border-white/10">
          <div className="text-white font-mulish font-[700] text-[15px] tracking-tight">GenX × TP UI Library</div>
          <div className="text-white/40 text-[10px] mt-1 font-[600] uppercase tracking-widest">Component Preview</div>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-6">
          {NAV.map(({ group, items }) => (
            <div key={group}>
              <div className="text-white/35 text-[10px] font-[700] uppercase tracking-widest px-2 mb-2">
                {group}
              </div>
              <div className="space-y-0.5">
                {items.map(({ to, label }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      `block px-3 py-2 rounded-[8px] text-[12px] font-[500] transition-all duration-150 leading-snug ${
                        isActive
                          ? 'text-white shadow-[0_0_0_1px_rgba(255,255,255,0.12)]'
                          : 'text-white/60 hover:text-white hover:bg-white/8'
                      }`
                    }
                    style={({ isActive }) =>
                      isActive
                        ? { background: 'linear-gradient(91deg, #4B4AD5 0%, #6C6BDE 100%)' }
                        : {}
                    }
                  >
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="px-5 py-4 border-t border-white/10">
          <div className="text-white/30 text-[10px] font-[500]">v0.1.0 · TP Design System</div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto" style={{ background: '#FAFAFB' }}>
        <Outlet />
      </main>
    </div>
  );
}
