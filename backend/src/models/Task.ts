import mongoose, { Schema, Document } from 'mongoose';

export enum TaskArea {
  CODING = 'Coding',
  HOUSE_WORK = 'House work',
  BILLS_AND_BUREAUCRACY = 'Bills & Bureaucracy',
}

export interface ITask extends Document {
  title: string;
  description: string;
  area: TaskArea;
  isPinned: boolean;
  status: string;
  position: {
    x: number;
    y: number;
  };
}

const TaskSchema: Schema = new Schema({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  area: {
    type: String,
    enum: Object.values(TaskArea),
    required: true
  },
  isPinned: { type: Boolean, default: false },
  status: { type: String, default: 'TODO' },
  position: {
    x: { type: Number, default: 0 },
    y: { type: Number, default: 0 }
  }
}, { timestamps: true });

export default mongoose.model<ITask>('Task', TaskSchema);
