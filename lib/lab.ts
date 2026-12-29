export interface LabSeal {
  id: string;
  generatedAt: string;
}

export interface LabActionState {
  ok: boolean;
  message: string;
}

export const INITIAL_LAB_ACTION_STATE: LabActionState = {
  ok: false,
  message: "",
};

const timestampFormatter = new Intl.DateTimeFormat("es-ES", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZone: "UTC",
});

export function formatLabTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return `${timestampFormatter.format(date)} UTC`;
}
