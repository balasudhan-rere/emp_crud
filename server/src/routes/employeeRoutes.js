import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import {
getEmployees,
createEmployee,
updateEmployee,
deleteEmployee,
getEmployeeById
} from '../controllers/employeeController.js';


const router = Router();


router.use(protect);


router.get('/', getEmployees);
router.post('/', createEmployee);
router.get('/:id', getEmployeeById);
router.put('/:id', updateEmployee);
router.delete('/:id', deleteEmployee);


export default router;