import {Request, Response }from 'express'
import { CreateReceiveService } from '../../services/receive/CreateReceiveService'

class CreateReceiveController{
  async handle(request: Request, response:Response){
    console.log('🔔 [CreateReceiveController] POST /receive recebido');
    console.log('📦 Request body:', request.body);
    console.log('👤 User ID do middleware:', request.user_id);
    
    const { 
      description, 
      value,
      type,
      date
     } = request.body;

     const user_id = request.user_id;

    const createReceiveService = new CreateReceiveService();

    const user = await createReceiveService.execute({
      description, 
      value,
      type,
      date,
      user_id,
    })

    console.log('📤 Respondendo com sucesso');
    return response.json(user);

  }
}

export { CreateReceiveController }