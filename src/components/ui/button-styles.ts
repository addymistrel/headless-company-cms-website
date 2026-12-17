const BUTTON_BASE_CLASS =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

export const PRIMARY_BUTTON_CLASS = `${BUTTON_BASE_CLASS} bg-primary text-primary-foreground hover:opacity-90`;

export const SECONDARY_BUTTON_CLASS = `${BUTTON_BASE_CLASS} border border-border bg-background text-foreground hover:bg-muted`;
