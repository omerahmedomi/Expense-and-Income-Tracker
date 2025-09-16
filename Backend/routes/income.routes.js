import { Router} from 'express'
import { addIncome, deleteIncome, getAllIncome } from '../controllers/income.controller.js'
import protect from './../middlewares/auth.middleware.js';

const incomeRoutes = Router()

incomeRoutes.post('/add',protect,addIncome)
incomeRoutes.get('/get',protect,getAllIncome)
incomeRoutes.delete('/:id',deleteIncome)



export default incomeRoutes