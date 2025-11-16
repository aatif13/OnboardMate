
export enum Sender {
  User = 'user',
  Bot = 'bot',
}

export interface Message {
  text: string;
  sender: Sender;
}
