import { Router } from 'express'
import apiRouter from './modules'

const router = Router()

router.use('/api', apiRouter)
router.get('/', (req, res) => {
  res.json({
    message: 'Welcome to BXD Admin API',
  })
})

export default router
