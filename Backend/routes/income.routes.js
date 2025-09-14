import { Router} from 'express'
import { addIncome, deleteIncome, getAllIncome } from '../controllers/income.controller.js'

const incomeRoutes = Router()

incomeRoutes.post('/add',addIncome)
incomeRoutes.get('/get',getAllIncome)
incomeRoutes.delete('/:id',deleteIncome)



export default incomeRoutes