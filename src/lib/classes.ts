export const classes = {
  page: 'font-sans flex justify-center',
  grid: 'ui-container sm:gap-8',

  avatarWrap:
    'ui-card col-span-12 sm:col-span-4 lg:col-span-3 row-span-2 overflow-hidden flex items-center justify-center bg-white',
  intro: 'ui-card col-span-12 lg:col-span-9 p-5 text-2xl',
  interests: 'ui-card col-span-12 lg:col-span-9 flex items-center gap-3 sm:gap-4 p-4 sm:p-5',

  expLeft: 'ui-card col-span-12 lg:col-span-6 p-6 sm:p-10',
  expRight: 'ui-card col-span-12 lg:col-span-6 p-6 sm:p-10',

  toolsDesign: 'ui-card col-span-12 lg:col-span-6 p-6 sm:p-10 flex items-center gap-3 sm:gap-4',
  education: 'ui-card col-span-12 lg:col-span-6 lg:row-span-3 p-6 sm:p-10 flex flex-col gap-6',
  toolsEdit: 'ui-card col-span-12 lg:col-span-6 p-6 sm:p-10 flex items-center gap-3 sm:gap-4',
  langs: 'ui-card col-span-12 lg:col-span-6 p-6 sm:p-10 flex items-center gap-3 sm:gap-4',

  portfolio: 'ui-card col-span-12 p-6 sm:p-10 flex items-center gap-3 sm:gap-4 flex-wrap',
  details:   'ui-card col-span-12 p-6 sm:p-10 flex items-center gap-3 sm:gap-4 flex-wrap',

  pillDark: 'ui-pill',
  period: 'bg-[color:var(--pill-bg)] text-[color:var(--pill-text)] text-sm px-4 py-2 rounded-lg',
  divider: 'border-b border-[color:var(--chip-divider)] pb-6',
  chipTitle:
    'text-[color:var(--text)] text-lg sm:text-xl font-bold border-r border-[color:var(--chip-divider)] pr-4 mr-1 sm:mr-2',
} as const;