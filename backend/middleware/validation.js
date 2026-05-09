import validator from 'validator';

// Validation error formatter
const formatErrors = (errors) => {
  return errors.map(err => ({
    field: err.field,
    message: err.message
  }));
};

// Generic validation middleware
const validate = (validations) => {
  return (req, res, next) => {
    const errors = [];
    
    for (const validation of validations) {
      const { field, check, message, required = true } = validation;
      const value = req.body[field];
      
      // Check if required field is missing
      if (required && (value === undefined || value === null || value === '')) {
        errors.push({ field, message: message || `${field} is required` });
        continue;
      }
      
      // Skip validation if field is not required and not provided
      if (!required && (value === undefined || value === null || value === '')) {
        continue;
      }
      
      // Run the validation check
      if (check && !check(value)) {
        errors.push({ field, message });
      }
    }
    
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: formatErrors(errors)
      });
    }
    
    next();
  };
};

// User registration validation
export const validateRegister = validate([
  {
    field: 'name',
    check: (v) => v.length >= 2 && v.length <= 50,
    message: 'Name must be between 2 and 50 characters'
  },
  {
    field: 'email',
    check: (v) => validator.isEmail(v),
    message: 'Please enter a valid email address'
  },
  {
    field: 'password',
    check: (v) => validator.isStrongPassword(v, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1
    }),
    message: 'Password must be at least 8 characters with 1 uppercase, 1 lowercase, 1 number, and 1 special character'
  }
]);

// User login validation
export const validateLogin = validate([
  {
    field: 'email',
    check: (v) => validator.isEmail(v),
    message: 'Please enter a valid email address'
  },
  {
    field: 'password',
    check: (v) => v.length >= 1,
    message: 'Password is required'
  }
]);

// Password reset validation
export const validateForgotPassword = validate([
  {
    field: 'email',
    check: (v) => validator.isEmail(v),
    message: 'Please enter a valid email address'
  }
]);

export const validateResetPassword = validate([
  {
    field: 'token',
    check: (v) => v.length >= 10,
    message: 'Valid reset token is required'
  },
  {
    field: 'newPassword',
    check: (v) => validator.isStrongPassword(v, {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1
    }),
    message: 'Password must be at least 8 characters with 1 uppercase, 1 lowercase, 1 number, and 1 special character'
  }
]);

// Order creation validation
export const validateCreateOrder = validate([
  {
    field: 'items',
    check: (v) => Array.isArray(v) && v.length > 0,
    message: 'At least one item is required'
  },
  {
    field: 'address',
    check: (v) => v && typeof v === 'object',
    message: 'Valid address is required'
  },
  {
    field: 'paymentMethod',
    check: (v) => ['cod', 'online', 'razorpay'].includes(v),
    message: 'Valid payment method is required (cod, online, razorpay)'
  }
]);

// Address validation
export const validateAddress = validate([
  {
    field: 'name',
    check: (v) => v.length >= 2 && v.length <= 50,
    message: 'Name must be between 2 and 50 characters'
  },
  {
    field: 'phone',
    check: (v) => validator.isMobilePhone(v, 'any', { strictMode: false }),
    message: 'Please enter a valid phone number'
  },
  {
    field: 'addressLine1',
    check: (v) => v.length >= 5 && v.length <= 200,
    message: 'Address line 1 must be between 5 and 200 characters'
  },
  {
    field: 'city',
    check: (v) => v.length >= 2 && v.length <= 50,
    message: 'City must be between 2 and 50 characters'
  },
  {
    field: 'pincode',
    check: (v) => /^\d{5,6}$/.test(v),
    message: 'Pincode must be 5-6 digits'
  }
]);

// Product review validation
export const validateReview = validate([
  {
    field: 'productId',
    check: (v) => validator.isMongoId(v),
    message: 'Valid product ID is required'
  },
  {
    field: 'rating',
    check: (v) => Number.isInteger(v) && v >= 1 && v <= 5,
    message: 'Rating must be between 1 and 5'
  },
  {
    field: 'review',
    check: (v) => !v || v.length <= 500,
    message: 'Review must be less than 500 characters',
    required: false
  }
]);

// Profile update validation
export const validateProfileUpdate = validate([
  {
    field: 'name',
    check: (v) => !v || (v.length >= 2 && v.length <= 50),
    message: 'Name must be between 2 and 50 characters',
    required: false
  },
  {
    field: 'phone',
    check: (v) => !v || validator.isMobilePhone(v, 'any', { strictMode: false }),
    message: 'Please enter a valid phone number',
    required: false
  },
  {
    field: 'dob',
    check: (v) => !v || validator.isDate(v),
    message: 'Please enter a valid date',
    required: false
  }
]);

// Admin order status update validation
export const validateOrderStatus = validate([
  {
    field: 'status',
    check: (v) => ['placed', 'confirmed', 'baking', 'out_for_delivery', 'delivered', 'cancelled'].includes(v),
    message: 'Valid status is required'
  }
]);

export default validate;
