import React from 'react';
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}
export declare const Button: React.FC<ButtonProps>;
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}
export declare const Input: React.FC<InputProps>;
export interface CardProps {
    children: React.ReactNode;
    className?: string;
}
export declare const Card: React.FC<CardProps>;
export declare const CardHeader: React.FC<CardProps>;
export declare const CardContent: React.FC<CardProps>;
export declare const CardFooter: React.FC<CardProps>;
export declare const LoadingSpinner: React.FC<{
    size?: 'sm' | 'md' | 'lg';
}>;
export interface BadgeProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
    className?: string;
}
export declare const Badge: React.FC<BadgeProps>;
//# sourceMappingURL=index.d.ts.map