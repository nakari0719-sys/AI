export type Conversation = {
  id: string;
  userId: string;
  title: string;
  question: string;
  answer: string;
  createdAt: Date;
  updatedAt: Date;
};

export type NewConversationInput = {
  question: string;
  answer: string;
};
