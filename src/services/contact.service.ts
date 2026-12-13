export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
export interface ContactService {
  send(message: ContactMessage): Promise<void>;
}
// Reemplaza este adaptador al conectar un proveedor. La demo solo espera en memoria.
export const contactService: ContactService = {
  async send() {
    await new Promise<void>((resolve) => window.setTimeout(resolve, 650));
  },
};
