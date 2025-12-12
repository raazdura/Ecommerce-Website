import validator from 'validator';

export const createUserValidationSchema = {
    name: {
        in: ['body'],
        trim: true,
        notEmpty: {
            errorMessage: 'Name is required.',
        },
        isLength: {
            options: { min: 2, max: 50 },
            errorMessage: 'Name must be between 2 and 50 characters.',
        },
    },

    email: {
        in: ['body'],
        trim: true,
        notEmpty: {
            errorMessage: 'Email is required.',
        },
        isEmail: {
            errorMessage: 'Please provide a valid email address.',
        },
        //Ensure email is lowercase before processing/storing
        customSanitizer: {
        options: (value) => {
            return validator.normalizeEmail(value);
        },
    },
    },

    password: {
        in: ['body'],
        notEmpty: {
            errorMessage: 'Password is required.',
        },
        isLength: {
            options: { min: 8 },
            errorMessage: "Password must be at least 8 characters long."
        },
        // Enforce complexity: requires a number, uppercase, and lowercase letter
        matches: {
            options: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
            errorMessage: 'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character.',
        },
    },

    conformPassword: {
        in: ['body'],
        notEmpty: { 
            errorMessage: 'Password confirmation is required.'
        },
        custom: {
            options: (value, { req }) => {
                if (value !== req.body.password) {
                    throw new Error('Password confirmation does not match the password.');
                }
                return true; 
            }
        },
    }
}

export const signInUserValidationSchema = {
    email: {
        in: ['body'],
        trim: true,
        notEmpty: {
            errorMessage: 'Email is required.',
        },
        isEmail: {
            errorMessage: 'Please provide a valid email address.',
        },
        // Optional: Ensure email is lowercase before processing/storing
        customSanitizer: {
        options: (value) => {
            // Use the imported validator package to normalize the email
            return validator.normalizeEmail(value);
        },
    },
    },

    password: {
        in: ['body'],
        notEmpty: {
            errorMessage: 'Password is required.',
        },
        isLength: {
            options: { min: 8 }, 
            errorMessage: "Password must be at least 8 characters long."
        }
    }
}

export const productDetailsValidationSchema = {
    productName: {
        in: ['body'],
        trim: true,
        notEmpty: {
            errorMessage: 'Product Name is required.',
        },
        isLength: {
            options: { min: 3, max: 100 },
            errorMessage: 'Product Name must be between 3 and 100 characters.',
        },
    },

    brandName: {
        in: ['body'],
        trim: true,
        notEmpty: {
            errorMessage: 'Brand Name is required.',
        },
        isLength: {
            options: { max: 50 },
            errorMessage: 'Brand Name cannot exceed 50 characters.',
        },
    },

    category: {
        in: ['body'],
        trim: true,
        notEmpty: {
            errorMessage: 'Category is required.',
        },
        // Optional: Check if category is from a predefined list (e.g., 'electronics', 'clothing')
        // isIn: {
        //     options: [['electronics', 'apparel', 'books']],
        //     errorMessage: 'Invalid category selected.',
        // },
    },
    
    productImage: {
        in: ['body'],
        isArray: {
            errorMessage: 'Product Images must be provided as a list.',
        },
        isLength: {
            options: { min: 1, max: 10 },
            errorMessage: 'You must upload between 1 and 10 images.',
        },
        custom: {
            options: (value, { req }) => {
                for (let i = 0; i < value.length; i++) {
                    const imageUrl = value[i];

                    if (!validator.isURL(String(imageUrl).trim())) {
                        throw new Error(`Image entry #${i + 1} ("${String(imageUrl).substring(0, 30)}...") is not a valid URL.`);
                    }
                }
                
                return true;
            },
        },
    },

    description: {
        in: ['body'],
        trim: true,
        notEmpty: {
            errorMessage: 'Description is required.',
        },
        isLength: {
            options: { min: 20, max: 2000 },
            errorMessage: 'Description must be between 20 and 2000 characters.',
        },
    },

    price: {
        in: ['body'],
        notEmpty: {
            errorMessage: 'Price is required.',
        },
        isNumeric: {
            errorMessage: 'Price must be a valid number.',
        },
        custom: {
            options: (value) => {
                if (parseFloat(value) < 0) {
                    throw new Error('Price cannot be negative.');
                }
                return true;
            },
        },
    },

    sellingPrice: {
        in: ['body'],
        notEmpty: {
            errorMessage: 'Selling Price is required.',
        },
        isNumeric: {
            errorMessage: 'Selling Price must be a valid number.',
        },
        custom: {
            options: (value, { req }) => {
                const sellingPrice = parseFloat(value);
                const originalPrice = parseFloat(req.body.price);

                if (sellingPrice < 0) {
                    throw new Error('Selling Price cannot be negative.');
                }
                
                if (originalPrice && sellingPrice > originalPrice) {
                    throw new Error('Selling Price cannot be higher than the Price.');
                }

                return true;
            },
        },
    },
};