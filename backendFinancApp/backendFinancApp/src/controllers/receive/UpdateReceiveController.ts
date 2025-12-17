import { Request, Response } from "express";
import { UpdateReceiveService } from "../../services/receive/UpdateReceiveService";

class UpdateReceiveController {
  async handle(request: Request, response: Response) {
    const { id } = request.params;
    const { description, value, type, date } = request.body;
    const user_id = request.user_id;

    const updateReceiveService = new UpdateReceiveService();

    const receive = await updateReceiveService.execute({
      id,
      description,
      value,
      type,
      date,
      user_id,
    });

    return response.json(receive);
  }
}

export { UpdateReceiveController };
