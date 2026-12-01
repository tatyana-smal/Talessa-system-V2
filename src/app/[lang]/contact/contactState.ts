export interface ContactValues {
  name: string;
  email: string;
  topic: string;
  message: string;
  consent: boolean;
}

export interface ContactState {
  status: "idle" | "error" | "failed" | "success";
  /** Введене користувачем: повертається назад, щоб React не стер поля після action. */
  values: ContactValues;
  errors: { email?: string; message?: string; consent?: string };
}

export const initialContactState: ContactState = {
  status: "idle",
  values: { name: "", email: "", topic: "", message: "", consent: false },
  errors: {},
};
