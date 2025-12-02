import React from 'react';
import { ProductItemProps } from '../types';

const products: ProductItemProps[] = [
  {
    title: 'Digital Strategy Package',
    description: 'A complete roadmap to online success.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
    buttonText: 'Learn More'
  },
  {
    title: 'Social Media Kit',
    description: 'Everything you need for a stunning profile.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQbYnnnVC4PvEBNzL_ZuXQU59iBL62lyf7lRhRTiByAgYmBB1CI4hH7NyCx5oZo9TF49iADY4hRS05M0kfvVEMDp6DBCJ2vt52rMO7qwhVLOqWpGQ1vhP5g8rDCF4RwyntbVYD0eD8l-F6PYHlJZ86jt5SoKUSiORPYFNqCZdyvT40bgNYlv4AGQGJrEM_aCFEwD0I7ApyaDF5B4ENaI-CKNYHKWVhpZ1vboHwlRxXcE5gd0r3cgBCtWs6WdoqyGqPR1NA3nUxfjLZ',
    buttonText: 'View Details'
  }
];

const Products: React.FC = () => {
  return (
    <div className="mx-auto w-full max-w-[480px] px-4 py-3">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-[32px] font-bold leading-tight tracking-tight text-zinc-900 dark:text-white">
            Our Products
          </h2>
          <p className="text-sm font-normal leading-normal text-zinc-500 dark:text-[#90a3bc]">
            Explore what we have to offer
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {products.map((product, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-3 rounded-xl bg-zinc-100 p-4 text-center shadow-sm dark:bg-card-dark"
            >
              <div
                className="aspect-square w-full max-w-[150px] rounded-lg bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url('${product.imageUrl}')` }}
              ></div>
              <div className="flex flex-col gap-1">
                <p className="font-bold text-zinc-900 dark:text-white">
                  {product.title}
                </p>
                <p className="text-sm text-zinc-600 dark:text-[#90a3bc]">
                  {product.description}
                </p>
              </div>
              <button className="h-10 w-full rounded-full bg-primary px-4 text-sm font-bold text-white transition-opacity hover:opacity-90">
                {product.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;