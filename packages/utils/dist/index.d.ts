export declare const formatPrice: (price: number) => string;
export declare const formatDate: (date: Date) => string;
export declare const generateSlug: (text: string) => string;
export declare const validateEmail: (email: string) => boolean;
export declare const validatePhone: (phone: string) => boolean;
export declare const truncateText: (text: string, maxLength: number) => string;
export declare const calculateDiscount: (price: number, discountPercent: number) => number;
export declare const calculateTax: (price: number, taxRate: number) => number;
export declare const calculateTotal: (items: Array<{
    price: number;
    quantity: number;
}>) => number;
export declare const debounce: <T extends (...args: any[]) => any>(func: T, wait: number) => ((...args: Parameters<T>) => void);
export declare const throttle: <T extends (...args: any[]) => any>(func: T, limit: number) => ((...args: Parameters<T>) => void);
export declare const randomString: (length: number) => string;
//# sourceMappingURL=index.d.ts.map