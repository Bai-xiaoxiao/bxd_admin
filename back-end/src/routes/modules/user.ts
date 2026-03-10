import { Router } from 'express'
import * as userController from '../../controllers/user'

const router = Router()

// 获取用户列表
router.get('/', userController.getUsers)

// 获取单个用户
router.get('/:id', userController.getUserById)

// 创建用户
router.post('/', userController.createUser)

// 更新用户
router.put('/:id', userController.updateUser)

// 删除用户
router.delete('/:id', userController.deleteUser)

export default router
