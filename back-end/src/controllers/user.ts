import { Request, Response, NextFunction } from 'express'
import User from '../models/User'
import { AppError } from '../middleware/errorHandler'
import logger from '../utils/logger'
import { successResponse } from '../utils/response'

// 获取用户列表
export const getUsers = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const users = await User.find().select('-password')

    successResponse(res, users)
  } catch (error) {
    logger.error('获取用户列表失败:', error)
    next(error)
  }
}

// 获取单个用户
export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params

    const user = await User.findById(id).select('-password')

    if (!user) {
      next(new AppError('用户不存在', 404))
      return
    }

    successResponse(res, user)
  } catch (error) {
    logger.error('获取用户失败:', error)
    next(error)
  }
}

// 创建用户
export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { username, email, password, role } = req.body

    // 检查用户是否已存在
    const existingUser = await User.findOne({
      $or: [{ username }, { email }],
    })

    if (existingUser) {
      next(new AppError('用户名或邮箱已存在', 400))
      return
    }

    const user = await User.create({
      username,
      email,
      password,
      role: role || 'user',
    })

    successResponse(res, user.toObject(), '用户创建成功', 201)
  } catch (error) {
    logger.error('创建用户失败:', error)
    next(error)
  }
}

// 更新用户
export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params
    const { username, email, role } = req.body

    const user = await User.findById(id)

    if (!user) {
      next(new AppError('用户不存在', 404))
      return
    }

    // 检查用户名或邮箱是否被其他用户使用
    const existingUser = await User.findOne({
      $or: [{ username }, { email }],
      _id: { $ne: id },
    })

    if (existingUser) {
      next(new AppError('用户名或邮箱已存在', 400))
      return
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      {
        username,
        email,
        role,
      },
      { new: true, runValidators: true }
    ).select('-password')

    successResponse(res, updatedUser!.toObject(), '用户更新成功')
  } catch (error) {
    logger.error('更新用户失败:', error)
    next(error)
  }
}

// 删除用户
export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params

    const user = await User.findById(id)

    if (!user) {
      next(new AppError('用户不存在', 404))
      return
    }

    await User.findByIdAndDelete(id)

    successResponse(res, null, '用户删除成功')
  } catch (error) {
    logger.error('删除用户失败:', error)
    next(error)
  }
}
