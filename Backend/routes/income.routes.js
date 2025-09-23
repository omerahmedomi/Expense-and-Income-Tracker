import { Router} from 'express'
import { addIncome, deleteIncome, downloadIncomeExcel, getAllIncome } from '../controllers/income.controller.js'
import protect from './../middlewares/auth.middleware.js';

const incomeRoutes = Router()

incomeRoutes.post('/add',protect,addIncome)
incomeRoutes.get('/get',protect,getAllIncome)
incomeRoutes.delete('/:id',protect,deleteIncome)
incomeRoutes.get('/downloadExcel',protect,downloadIncomeExcel)


export default incomeRoutes