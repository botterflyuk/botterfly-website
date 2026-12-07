export const icons = {
  serve:
    '<rect x="6" y="3" width="12" height="14" rx="2"/><path d="M6 9h12M6 13h12"/><circle cx="8.5" cy="20" r="1.5"/><circle cx="15.5" cy="20" r="1.5"/>',
  dog: '<rect x="3" y="8" width="14" height="6" rx="2"/><path d="M17 10h3l1 2M5 14v6M9 14v6M13 14v6M16 14v6"/>',
  cam: '<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 10.5l5-2.5v8l-5-2.5"/>',
  wh: '<path d="M3 21V9l9-5 9 5v12"/><path d="M8 21v-8h8v8M8 17h8"/>',
  plat: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 12l3-3 3 2 4-4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  office:
    '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
  hosp: '<path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 8V6M10 6h4"/>',
  retail: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  assess: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
  pilot: '<path d="M6 4l13 8-13 8z"/>',
  deploy: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  monitor: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
} as const;

export type IconName = keyof typeof icons;
