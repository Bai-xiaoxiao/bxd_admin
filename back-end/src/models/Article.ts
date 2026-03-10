import { Schema, model, Document, connection } from 'mongoose'
import sequence from 'mongoose-sequence'

export interface IArticle extends Document {
  id: number
  title: string
  content: string
  publishedAt: Date
  createdAt: Date
  updatedAt: Date
}

const articleSchema = new Schema<IArticle>(
  {
    id: {
      type: Number,
      unique: true,
    },
    title: {
      type: String,
      required: [true, '标题不能为空'],
      trim: true,
      maxlength: [100, '标题不能超过100个字符'],
    },
    content: {
      type: String,
      required: [true, '内容不能为空'],
      trim: true,
      maxlength: [10000, '内容不能超过10000个字符'],
    },
    publishedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
)

articleSchema.plugin(sequence(connection), { inc_field: 'id', auto_increment: false })

const Article = model<IArticle>('articles', articleSchema)

export default Article
