import Link from 'next/link';

const Button = ({ children, href, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-2 text-sm font-medium transition-colors duration-200 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-blue";
  
  const variants = {
    primary: "bg-sky-blue text-white hover:bg-sky-blue-dark",
    outline: "bg-white text-sky-blue border border-sky-blue hover:bg-sky-blue-light",
    ghost: "bg-transparent text-gray-600 hover:text-sky-blue hover:bg-sky-blue-light/50"
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};

export default Button;
