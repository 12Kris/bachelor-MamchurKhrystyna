function Card({ as, className = '', children, ...props }) {
  const Comp = as || 'div';
  return (
    <Comp className={`bg-white border border-rose-100 rounded-3xl ${className}`} {...props}>
      {children}
    </Comp>
  );
}

export default Card;
