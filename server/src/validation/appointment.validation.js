import joi from "joi";

const appointmenntByDateValidation = (reqQuery) => {
  const appointmentByDateSchema = joi.object({
    date: joi.date().required(),
  });

  return appointmentByDateSchema.validate(reqQuery);
};

const createAppointmentValidation = (reqBody) => {
  const createAppointmentSchema = joi.object({
    date: joi.date().required(),
    timeSlot: joi.string().required(),
    clientName: joi.string().required(),
    clientEmail: joi.string().required(),
  });

  return createAppointmentSchema.validate(reqBody);
}

export {appointmenntByDateValidation, createAppointmentValidation}