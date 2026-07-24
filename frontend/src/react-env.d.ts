declare module 'react/jsx-runtime';
declare module 'react-router-dom';
declare module 'lucide-react';
declare module 'framer-motion';
declare module 'axios';
declare module '*';

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

declare namespace React {
  interface FormEvent<T> {
    preventDefault(): void;
    currentTarget: any;
  }
  interface HTMLAttributes<T> {}
  interface ButtonHTMLAttributes<T> {}
  interface InputHTMLAttributes<T> {}
}

