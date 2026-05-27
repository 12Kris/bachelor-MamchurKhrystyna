function GradientPage({ className = '', children }) {
  return (
    <div className={`min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50 ${className}`}>
      {children}
    </div>
  );
}

export default GradientPage;
