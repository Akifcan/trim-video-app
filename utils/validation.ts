import * as Yup from 'yup';

export const videoMetadataSchema = Yup.object().shape({
  name: Yup.string()
    .trim()
    .required('Video name is required')
    .min(3, 'Name must be at least 3 characters')
    .max(50, 'Name must not exceed 50 characters')
    .matches(
      /^[a-zA-Z0-9\s\-_.,!?]+$/,
      'Name can only contain letters, numbers, and basic punctuation'
    ),
  description: Yup.string()
    .trim()
    .max(200, 'Description must not exceed 200 characters')
    .optional(),
});

export type VideoMetadata = Yup.InferType<typeof videoMetadataSchema>;

export interface ValidationError {
  field: 'name' | 'description';
  message: string;
}

export const validateField = async (
  field: 'name' | 'description',
  value: string
): Promise<string | null> => {
  try {
    await videoMetadataSchema.validateAt(field, { [field]: value });
    return null;
  } catch (error) {
    if (error instanceof Yup.ValidationError) {
      return error.message;
    }
    return 'Validation error';
  }
};

export const validateMetadata = async (
  name: string,
  description: string
): Promise<ValidationError[]> => {
  const errors: ValidationError[] = [];

  try {
    await videoMetadataSchema.validate({ name, description }, { abortEarly: false });
  } catch (error) {
    if (error instanceof Yup.ValidationError) {
      error.inner.forEach((err) => {
        if (err.path === 'name' || err.path === 'description') {
          errors.push({
            field: err.path,
            message: err.message,
          });
        }
      });
    }
  }

  return errors;
};
